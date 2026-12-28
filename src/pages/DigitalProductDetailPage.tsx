import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { formatINR, getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import { DIGITAL_PRODUCTS, type DigitalProduct } from '../data/siteData';
import { normalizeIndianPhone } from '../utils/enquiry';
import {
  BrandImage,
  makeNavHandler,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface DigitalProductDetailPageProps {
  product: DigitalProduct;
  onNavigate: NavigateFn;
}

interface OrderResultState {
  orderId: string;
  mode: 'delivered' | 'recorded_local';
  customerEmail: string;
  message: string;
  checkoutUrl?: string;
  downloadUrl?: string;
}

function isSafeHttpsUrl(raw?: string): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const DigitalProductDetailPage: React.FC<DigitalProductDetailPageProps> = ({
  product,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderResultState | null>(null);

  const configuredGatewayRaw = SITE_CONFIG.integrations.paymentGatewayUrls[product.slug]?.trim() || '';
  const directShopifyUrl = isSafeHttpsUrl(configuredGatewayRaw) ? configuredGatewayRaw : '';
  const whatsappUrl = getWhatsAppEnquiryUrl(`Digital Guide: ${product.title}`);

  const relatedProducts = DIGITAL_PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 3);

  const handleExpressOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address for instant delivery.';
    }
    const cleanPhone = phone.trim() ? normalizeIndianPhone(phone) : '';
    if (cleanPhone && !/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number or leave blank.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/digital-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: product.slug,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: cleanPhone,
          botcheck,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        mode?: 'delivered' | 'recorded_local';
        orderId?: string;
        customerEmail?: string;
        message?: string;
        checkoutUrl?: string;
        downloadUrl?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error || 'Could not process your order right now. Please try again.',
        );
        return;
      }

      const safeCheckout = isSafeHttpsUrl(data.checkoutUrl) ? data.checkoutUrl : undefined;
      const safeDownload = isSafeHttpsUrl(data.downloadUrl) ? data.downloadUrl : undefined;

      setOrderResult({
        orderId: data.orderId || 'DSO-ORDER',
        mode: data.mode === 'delivered' ? 'delivered' : 'recorded_local',
        customerEmail: data.customerEmail || email.trim(),
        message:
          data.message ||
          'Your order has been received. Please check your email for delivery details.',
        checkoutUrl: safeCheckout,
        downloadUrl: safeDownload,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setErrors({});
    } catch {
      setSubmitError(
        'Network error while placing your order. Please check your connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ds-page">
      <section className="section-pad ds-pdp-section" aria-labelledby="ds-pdp-title">
        <div className="container">
          <nav className="ds-pdp-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={makeNavHandler(onNavigate, '/')}>
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/digital-products" onClick={makeNavHandler(onNavigate, '/digital-products')}>
              Digital Products
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.title}</span>
          </nav>

          <div className="ds-pdp-layout">
            {/* Left Column: Full Uncropped Product Cover + Trust Highlights */}
            <div className="ds-pdp-media-col">
              <div className="ds-pdp-image-frame">
                <BrandImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="ds-pdp-image"
                  fallbackTitle={product.title}
                />
              </div>

              <div className="ds-pdp-trust-row">
                <div className="ds-pdp-trust-item">
                  <Zap size={16} aria-hidden="true" />
                  <span>Instant Delivery</span>
                </div>
                <div className="ds-pdp-trust-item">
                  <Mail size={16} aria-hidden="true" />
                  <span>Email PDF Access</span>
                </div>
                <div className="ds-pdp-trust-item">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>One-Time Payment</span>
                </div>
              </div>
            </div>

            {/* Right Column: Product Details + Quick 1-Step Express Checkout */}
            <div className="ds-pdp-info-col">
              <div className="ds-meta-line">
                <span>{product.category}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{product.formatLabel}</span>
              </div>

              <h1 className="ds-pdp-title" id="ds-pdp-title">
                {product.title}
              </h1>
              <p className="ds-pdp-subtitle">{product.question}</p>

              <div className="ds-pdp-price-bar">
                <span className="ds-pdp-price tabular-nums">{formatINR(product.price)}</span>
                <span className="ds-pdp-price-note">One-time &middot; Instant PDF delivery</span>
              </div>

              <p className="ds-prose ds-pdp-summary">{product.summary}</p>

              {/* Express Order Box */}
              <div className="ds-pdp-checkout-card">
                <div className="ds-pdp-checkout-head">
                  <h2 className="ds-pdp-checkout-title">Quick Express Order</h2>
                  <p className="ds-pdp-checkout-sub">
                    Enter just your name and email for instant digital delivery.
                  </p>
                </div>

                {orderResult ? (
                  <div className="ds-pdp-order-success" role="status">
                    <div className="ds-pdp-success-head">
                      <CheckCircle2 size={20} aria-hidden="true" />
                      <strong>Order Ready &middot; {orderResult.orderId}</strong>
                    </div>
                    <p className="ds-pdp-success-text">{orderResult.message}</p>
                    <p className="ds-pdp-success-meta">
                      Delivery email: <strong>{orderResult.customerEmail}</strong>
                    </p>

                    <div className="ds-pdp-success-actions">
                      {orderResult.checkoutUrl && (
                        <a
                          href={orderResult.checkoutUrl}
                          target="_top"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-block"
                        >
                          <span>Proceed to Secure Checkout ({formatINR(product.price)})</span>
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                      {orderResult.downloadUrl && (
                        <a
                          href={orderResult.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-block"
                        >
                          <Download size={15} aria-hidden="true" />
                          <span>Download Your PDF Guide</span>
                        </a>
                      )}
                      {!orderResult.checkoutUrl && !orderResult.downloadUrl && directShopifyUrl && (
                        <a
                          href={directShopifyUrl}
                          target="_top"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-block"
                        >
                          <span>Complete Payment ({formatINR(product.price)})</span>
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline-dark btn-block"
                        >
                          <span>Need Help? WhatsApp Support</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        className="ds-pdp-reset-link"
                        onClick={() => setOrderResult(null)}
                      >
                        Order another copy
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleExpressOrder} noValidate className="ds-pdp-form">
                    <input
                      type="checkbox"
                      name="botcheck"
                      className="hp-field"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      checked={botcheck}
                      onChange={(e) => setBotcheck(e.target.checked)}
                    />

                    <div className="form-field">
                      <label htmlFor="pdp-name" className="ds-label">
                        Full Name *
                      </label>
                      <input
                        id="pdp-name"
                        type="text"
                        autoComplete="name"
                        className={`form-input${errors.fullName ? ' is-invalid' : ''}`}
                        placeholder="Enter your name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                        }}
                      />
                      {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="pdp-email" className="ds-label">
                        Email Address (Instant PDF Delivery) *
                      </label>
                      <input
                        id="pdp-email"
                        type="email"
                        autoComplete="email"
                        className={`form-input${errors.email ? ' is-invalid' : ''}`}
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="pdp-phone" className="ds-label">
                        WhatsApp Number (Optional)
                      </label>
                      <input
                        id="pdp-phone"
                        type="tel"
                        autoComplete="tel"
                        className={`form-input${errors.phone ? ' is-invalid' : ''}`}
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>

                    {submitError && (
                      <div className="form-alert form-alert-error" role="alert">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary btn-block tabular-nums"
                      disabled={submitting}
                    >
                      <span>
                        {submitting
                          ? 'Preparing Instant Order...'
                          : `Order Now – ${formatINR(product.price)}`}
                      </span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>

                    {directShopifyUrl && (
                      <a
                        href={directShopifyUrl}
                        target="_top"
                        rel="noopener noreferrer"
                        className="btn btn-outline-dark btn-block tabular-nums"
                      >
                        <span>Direct Store Checkout – {formatINR(product.price)}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </form>
                )}
              </div>

              {/* What's Inside */}
              <div className="ds-pdp-highlights-box">
                <h2 className="ds-pdp-section-h">What&apos;s Inside This Guide</h2>
                <ul className="ds-dp-modal-list">
                  {product.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="ds-pdp-back-row">
            <a
              href="/digital-products"
              onClick={makeNavHandler(onNavigate, '/digital-products')}
              className="btn btn-outline-dark btn-sm"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to All Digital Products</span>
            </a>
          </div>
        </div>
      </section>

      {/* Instant Delivery Steps */}
      <section className="section-pad ds-section-alt" aria-labelledby="pdp-delivery-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <h2 className="section-title" id="pdp-delivery-heading">
              How Instant Delivery Works
            </h2>
            <p className="section-lead">
              A smooth three-step checkout from order to digital PDF access.
            </p>
          </Reveal>

          <div className="ds-three-col-grid">
            <article className="ds-info-card">
              <div className="ds-pdp-step-num">01</div>
              <h3 className="ds-card-title">Enter Your Details</h3>
              <p className="ds-card-desc">
                Share only your name and email address (plus optional WhatsApp number for backup delivery).
              </p>
            </article>
            <article className="ds-info-card">
              <div className="ds-pdp-step-num">02</div>
              <h3 className="ds-card-title">Fast Checkout</h3>
              <p className="ds-card-desc">
                Your order triggers our automated checkout workflow for quick {formatINR(product.price)} confirmation.
              </p>
            </article>
            <article className="ds-info-card">
              <div className="ds-pdp-step-num">03</div>
              <h3 className="ds-card-title">Instant PDF Access</h3>
              <p className="ds-card-desc">
                Receive your digital guide automatically in your inbox—ready to read on phone, tablet, or laptop.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Related Digital Guides */}
      <section className="section-pad" aria-labelledby="pdp-related-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <h2 className="section-title" id="pdp-related-heading">
              More Digital Guides
            </h2>
            <p className="section-lead">
              Explore other practical remedy PDFs available for instant delivery.
            </p>
          </Reveal>

          <div className="ds-dp-grid">
            {relatedProducts.map((item) => (
              <article key={item.slug} className="ds-dp-card">
                <a
                  href={`/digital-products/${item.slug}`}
                  onClick={makeNavHandler(onNavigate, `/digital-products/${item.slug}`)}
                  className="ds-dp-card-btn"
                  aria-label={`View and order ${item.title}, ${formatINR(item.price)}`}
                >
                  <div className="ds-dp-cover-wrap">
                    <BrandImage
                      src={item.image}
                      alt={item.imageAlt}
                      className={`ds-dp-cover-img${item.cropInset ? ' is-crop-inset' : ''}`}
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="ds-dp-card-body">
                    <h3 className="ds-dp-question">{item.question}</h3>
                    <p className="ds-dp-price tabular-nums">{formatINR(item.price)}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
