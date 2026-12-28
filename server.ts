import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');
const isProd = process.env.NODE_ENV === 'production' || fs.existsSync(path.join(distDir, 'index.html'));
const port = Number(process.env.PORT) || 3000;

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLen);
}

function getSafeBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const proto = forwardedProto === 'https' || forwardedProto === 'http' ? forwardedProto : req.protocol;
  const host = req.get('x-forwarded-host')?.split(',')[0]?.trim() || req.get('host') || 'localhost:3000';
  return `${proto}://${host}`.replace(/\/+$/, '');
}

const SITEMAP_PATHS = [
  '/',
  '/about',
  '/offerings',
  '/programs',
  '/programs/angel-nitika-activation',
  '/programs/angel-reiki-healing',
  '/programs/money-reiki',
  '/programs/swar-vigyan',
  '/programs/pendulum-dowsing',
  '/courses',
  '/digital-products',
  '/digital-products/cumin-seeds-remedies',
  '/digital-products/new-year-remedies',
  '/digital-products/magical-switch-words-codes-for-success',
  '/digital-products/camphor-remedies',
  '/digital-products/coriander-remedies',
  '/digital-products/cinnamon-wonders-remedies',
  '/modalities',
  '/live-workshops',
  '/blog',
  '/testimonials',
  '/refer-a-friend',
  '/community-rules',
  '/grievances',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
];

interface CatalogProduct {
  slug: string;
  title: string;
  category: string;
  price: number;
  currency: 'INR';
  format: string;
}

const DIGITAL_PRODUCT_CATALOG: Record<string, CatalogProduct> = {
  'cumin-seeds-remedies': {
    slug: 'cumin-seeds-remedies',
    title: 'Cumin Seeds Remedies',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Remedy Guide',
  },
  'new-year-remedies': {
    slug: 'new-year-remedies',
    title: 'New Year Remedies',
    category: 'Energy & Ritual Remedies',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Remedy Guide',
  },
  'magical-switch-words-codes-for-success': {
    slug: 'magical-switch-words-codes-for-success',
    title: 'Magical Switch Words & Codes for Success',
    category: 'Switch Words & Codes',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Guide',
  },
  'camphor-remedies': {
    slug: 'camphor-remedies',
    title: 'Camphor Remedies',
    category: 'Energy & Ritual Remedies',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Remedy Guide',
  },
  'coriander-remedies': {
    slug: 'coriander-remedies',
    title: 'Coriander Remedies',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Remedy Guide',
  },
  'cinnamon-wonders-remedies': {
    slug: 'cinnamon-wonders-remedies',
    title: 'Cinnamon Wonders Remedies',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    currency: 'INR',
    format: 'Digital PDF Remedy Guide',
  },
};

function isSafeExternalHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (!host) return false;
    if (
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveSafeStaticPath(baseDir: string, requestPath: string): string | null {
  const decoded = decodeURIComponent(requestPath.split('?')[0] || '/');
  const candidate = path.resolve(baseDir, `.${decoded}`);
  if (!candidate.startsWith(baseDir + path.sep)) return null;
  return candidate;
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'divyashakti-occult-sciences' });
  });

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a few minutes before trying again.' });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    if (body.botcheck === true || body.botcheck === 'true') {
      res.json({ ok: true });
      return;
    }

    const submissionType = body.submissionType === 'callback' ? 'callback' : body.submissionType === 'enrollment' ? 'enrollment' : 'contact';
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const rawPhone = sanitizeText(body.phone, 24).replace(/\D+/g, '');
    const normalizedPhone =
      rawPhone.length === 12 && rawPhone.startsWith('91')
        ? rawPhone.slice(2)
        : rawPhone.length === 11 && rawPhone.startsWith('0')
          ? rawPhone.slice(1)
          : rawPhone;
    const program = sanitizeText(body.program, 160) || 'General Enquiry';
    const city = sanitizeText(body.city, 100);
    const background = sanitizeText(body.background, 200);
    const message = sanitizeText(body.message, 2000);
    const source = sanitizeText(body.source, 80) || 'website';

    if (fullName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit Indian mobile number.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (submissionType === 'contact' && !email) {
      res.status(400).json({ ok: false, error: 'Please enter your email address.' });
      return;
    }

    const web3FormsKey = (process.env.WEB3FORMS_ACCESS_KEY || '').trim();
    const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();

    let delivered = false;
    let deliveryError = '';

    const summaryLines = [
      `Submission Type: ${submissionType}`,
      `Program of Interest: ${program}`,
      `Full Name: ${fullName}`,
      `Mobile / WhatsApp: +91 ${normalizedPhone}`,
      email ? `Email: ${email}` : '',
      city ? `City: ${city}` : '',
      background ? `Background: ${background}` : '',
      message ? `Message: ${message}` : '',
      `Source: ${source}`,
      `Submitted At: ${new Date().toISOString()}`,
    ].filter(Boolean);

    if (web3FormsKey) {
      try {
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `DivyaShakti ${submissionType === 'contact' ? 'Contact Enquiry' : submissionType === 'callback' ? 'Callback Request' : 'Program Enquiry'} - ${fullName}`,
            from_name: 'DivyaShakti Occult Sciences',
            name: fullName,
            phone: `+91 ${normalizedPhone}`,
            email: email || undefined,
            program,
            city: city || undefined,
            background: background || undefined,
            message: summaryLines.join('\n'),
            source,
          }),
        });
        const w3Data = (await w3Res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
        if (w3Res.ok && w3Data?.success) {
          delivered = true;
        } else {
          deliveryError = w3Data?.message || 'Unable to forward enquiry.';
        }
      } catch {
        deliveryError = 'Network error while forwarding enquiry.';
      }
    }

    if (webhookUrl && /^https:\/\/script\.google\.com\//i.test(webhookUrl)) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            submittedAt: new Date().toISOString(),
            formType: submissionType,
            name: fullName,
            phone: `+91 ${normalizedPhone}`,
            email,
            city,
            background,
            program,
            message,
            source,
          }),
        });
        delivered = true;
      } catch {
        // Non-blocking secondary delivery
      }
    }

    if (!web3FormsKey && !webhookUrl) {
      res.json({
        ok: true,
        mode: 'recorded_local',
        message: 'Thank you. Your enquiry has been recorded locally for this preview.',
      });
      return;
    }

    if (!delivered) {
      res.status(502).json({
        ok: false,
        error: deliveryError || 'Unable to deliver your enquiry right now. Please try again later.',
      });
      return;
    }

    res.json({ ok: true, mode: 'delivered' });
  });

  app.post('/api/digital-order', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`digital-order:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Too many order requests. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    if (body.botcheck === true || body.botcheck === 'true') {
      res.json({ ok: true });
      return;
    }

    const productSlug = sanitizeText(body.productSlug, 100);
    const product = DIGITAL_PRODUCT_CATALOG[productSlug];
    if (!product) {
      res.status(400).json({ ok: false, error: 'Selected digital product could not be found.' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const rawPhone = sanitizeText(body.phone, 24).replace(/\D+/g, '');
    const normalizedPhone =
      rawPhone.length === 12 && rawPhone.startsWith('91')
        ? rawPhone.slice(2)
        : rawPhone.length === 11 && rawPhone.startsWith('0')
          ? rawPhone.slice(1)
          : rawPhone;

    if (fullName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address for instant delivery.' });
      return;
    }
    if (normalizedPhone && !/^[6-9]\d{9}$/.test(normalizedPhone)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid 10-digit Indian mobile number, or leave it blank.',
      });
      return;
    }

    const orderId = `DSO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const createdAt = new Date().toISOString();
    const orderPayload = {
      event: 'digital_order.created',
      orderId,
      createdAt,
      customer: {
        fullName,
        email,
        phone: normalizedPhone ? `+91 ${normalizedPhone}` : '',
      },
      product: {
        slug: product.slug,
        title: product.title,
        category: product.category,
        price: product.price,
        currency: product.currency,
        format: product.format,
      },
      source: 'divyashakti_website',
    };

    const n8nWebhookUrl = (process.env.N8N_DIGITAL_ORDER_WEBHOOK_URL || '').trim();
    const n8nSecret = (process.env.N8N_WEBHOOK_SECRET || '').trim();

    if (!n8nWebhookUrl) {
      res.json({
        ok: true,
        mode: 'recorded_local',
        orderId,
        product,
        customerEmail: email,
        message:
          'Your order request has been recorded. Connect your n8n webhook URL in server environment settings to enable automated Shopify checkout and instant PDF delivery.',
      });
      return;
    }

    if (!isSafeExternalHttpsUrl(n8nWebhookUrl)) {
      console.error('[DivyaShakti Digital Order]: Rejected unsafe N8N_DIGITAL_ORDER_WEBHOOK_URL.');
      res.status(500).json({
        ok: false,
        error: 'Order automation endpoint is misconfigured. Please contact support.',
      });
      return;
    }

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      if (n8nSecret) {
        headers['X-Webhook-Secret'] = n8nSecret;
      }

      const webhookRes = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(orderPayload),
        signal: AbortSignal.timeout(10000),
      });

      if (!webhookRes.ok) {
        res.status(502).json({
          ok: false,
          error: 'Could not initiate your order right now. Please try again in a moment.',
        });
        return;
      }

      const data = (await webhookRes.json().catch(() => null)) as {
        checkoutUrl?: unknown;
        downloadUrl?: unknown;
        message?: unknown;
      } | null;

      const checkoutUrl =
        typeof data?.checkoutUrl === 'string' && isSafeExternalHttpsUrl(data.checkoutUrl.trim())
          ? data.checkoutUrl.trim()
          : undefined;
      const downloadUrl =
        typeof data?.downloadUrl === 'string' && isSafeExternalHttpsUrl(data.downloadUrl.trim())
          ? data.downloadUrl.trim()
          : undefined;

      res.json({
        ok: true,
        mode: 'delivered',
        orderId,
        product,
        customerEmail: email,
        checkoutUrl,
        downloadUrl,
        message:
          typeof data?.message === 'string' && data.message.trim()
            ? sanitizeText(data.message, 300)
            : checkoutUrl
              ? 'Redirecting you to secure checkout for instant PDF delivery.'
              : 'Your order has been sent for instant processing. Please check your email shortly.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Network issue while processing your order. Please try again or contact us on WhatsApp.',
      });
    }
  });

  const DIVYASHAKTI_CHAT_SYSTEM_INSTRUCTION = [
    'You are the concise, welcoming quick-help assistant on the official website of DivyaShakti Occult Sciences (Delhi, India).',
    'Tagline: "Discover the Divine Power." Philosophy: "Ancient Wisdom. Rare Modalities. Modern Learning."',
    'Institutional credentials: MSME Registered, ISO 9001:2015 Certified, based in Delhi, India. Do not invent registration numbers.',
    'Programs you may discuss accurately:',
    '1. Angel Nitika Activation Masterclass: One-day live online masterclass exploring Angel Nitika and traditional spiritual practices associated with angelic abundance, intention-setting and activation. Current listed program price: ₹888. Batch dates vary and are shared upon enquiry.',
    '2. Angel Reiki Healing Program: Three-day live online group learning program covering 8 modules (Introduction to Angel Reiki, Angel Prayers & Invocations, Sacred Angel Reiki Symbols, Complete Angel Reiki Healing Process covering self, distance and in-person fundamentals, Angel Reiki Attunement, 15 Archangels, Guardian Angels, and Angel Numbers 111-555/Switchwords/Mantras) plus Archangel Michael Cord-Cutting Meditation bonus. Fee and upcoming dates are shared upon enquiry.',
    '3. Money Reiki: A specialised spiritual learning modality within DivyaShakti. Curriculum, duration, benefits and pricing are pending official confirmation - advise visitors to register interest via the Money Reiki page or Contact page.',
    'Learning tiers: Short-Term (1-Day Masterclasses), Mid-Term (3–7 Day Specialised Workshops), Long-Term (14+ Day Advanced Learning Programs).',
    'Digital Products & Remedy Guides (₹99 each): Cumin Seeds Remedies, New Year Remedies, Magical Switch Words & Codes for Success, Camphor Remedies, Coriander Remedies, and Cinnamon Wonders Remedies - practical digital PDF guides available via the Digital Products page. Do not offer or mention astrology, numerology, or Vaastu reports.',
    'Live batch availability (morning, afternoon, evening) depends on the individual program.',
    'Rules: Do NOT mention or spotlight any individual mentor name because DivyaShakti spans multiple platforms and educators. Do NOT invent dates, schedules, discounts, student counts, testimonials, phone numbers, email addresses, or unconfirmed pricing. Frame spiritual practices educationally without medical, financial or legal guarantees. Keep replies short (2–4 clear sentences), warm, and direct visitors to Explore Programs, Live Workshops, or Contact Us when helpful.',
  ].join('\n');

  const chatRateBuckets = new Map<string, RateEntry>();
  function checkChatRateLimit(key: string): boolean {
    const now = Date.now();
    const entry = chatRateBuckets.get(key);
    if (!entry || entry.resetAt <= now) {
      chatRateBuckets.set(key, { count: 1, resetAt: now + 60 * 1000 });
      return true;
    }
    if (entry.count >= 20) return false;
    entry.count += 1;
    return true;
  }

  app.post('/api/chat', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkChatRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many messages. Please wait a moment and try again.' });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const message = sanitizeText(body.message, 600);
    if (!message) {
      res.status(400).json({ ok: false, error: 'Please enter a message.' });
      return;
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'The quick chat assistant is temporarily unavailable. Please use our Contact page or WhatsApp enquiry for immediate assistance.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const rawHistory = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const historyText = rawHistory
        .filter((item): item is { role: unknown; text: unknown } => Boolean(item && typeof item === 'object'))
        .map((item) => {
          const roleLabel = item.role === 'assistant' ? 'Assistant' : 'Visitor';
          const text = sanitizeText(item.text, 500);
          return text ? `${roleLabel}: ${text}` : '';
        })
        .filter(Boolean)
        .join('\n');

      const promptInput = historyText
        ? `Previous conversation:\n${historyText}\n\nVisitor: ${message}`
        : message;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: DIVYASHAKTI_CHAT_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          ok: false,
          error: 'Could not generate a response right now. Please try again or reach us through the Contact page.',
        });
        return;
      }

      res.json({ ok: true, reply });
    } catch (err) {
      console.error('[DivyaShakti Chat Error]:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        error: 'Unable to reach the assistant right now. Please try again shortly or use our Contact page.',
      });
    }
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getSafeBaseUrl(req);
    const content = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /thank-you',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(content);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getSafeBaseUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const urls = SITEMAP_PATHS.map((routePath) => {
      const loc = escapeXml(`${baseUrl}${routePath}`);
      const priority = routePath === '/' ? '1.0' : routePath.startsWith('/programs') ? '0.9' : '0.8';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    }).join('\n');

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      urls,
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: false, maxAge: '7d' }));

    app.get(/^(?!\/api(?:\/|$)).*/, (req: Request, res: Response) => {
      const safeAsset = resolveSafeStaticPath(distDir, req.path);
      if (safeAsset && path.extname(safeAsset) && fs.existsSync(safeAsset) && fs.statSync(safeAsset).isFile()) {
        res.sendFile(safeAsset);
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
        return;
      }
      res.status(404).send('Build output not found. Run npm run build first.');
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[DivyaShakti Server Error]:', err.message);
    res.status(500).json({ ok: false, error: 'An unexpected server error occurred.' });
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`DivyaShakti Occult Sciences server listening on port ${port} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
