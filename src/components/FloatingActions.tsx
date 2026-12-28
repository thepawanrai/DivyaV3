import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Moon,
  Phone,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import { makeNavHandler, type NavigateFn } from './SharedUI';

interface FloatingActionsProps {
  onNavigate: NavigateFn;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

const QUICK_PROMPTS = [
  'Tell me about your programs',
  'Angel Nitika Masterclass fee?',
  'What is in Angel Reiki Healing?',
  'When is Money Reiki launching?',
];

function WhatsAppGlyph() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" />
    </svg>
  );
}

function ChatBubbleGlyph() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v13a.5.5 0 0 1-.83.37L16.3 16.5H5.5A2.5 2.5 0 0 1 3 14V6.5A2.5 2.5 0 0 1 5.5 4z" />
      <line x1="7.5" y1="8.5" x2="16.5" y2="8.5" />
      <line x1="7.5" y1="12" x2="12.75" y2="12" />
    </svg>
  );
}

type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'ds-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onNavigate }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Welcome to DivyaShakti Occult Sciences. Ask about our programs, modalities, live workshops, or how to enquire.',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#050505');
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (chatOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen, sending]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [chatOpen]);

  const whatsappUrl =
    getWhatsAppEnquiryUrl('DivyaShakti Occult Sciences programs') ||
    SITE_CONFIG.integrations.whatsappCommunityUrl.trim();
  const phoneNumber = SITE_CONFIG.integrations.businessPhone.trim();
  const callHref = phoneNumber ? `tel:${phoneNumber.replace(/\s+/g, '')}` : '';

  const handleScrollTop = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || sending) return;

    const historySnapshot = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ message: text, history: historySnapshot }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text:
              data?.error ||
              'Unable to respond right now. Please use our Contact page to reach the DivyaShakti team.',
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply as string }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Network error while connecting to chat. Please try again or visit our Contact page.',
          isError: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {chatOpen && (
        <aside
          className="ds-chat-panel"
          role="dialog"
          aria-label="DivyaShakti Quick Assistant"
        >
          <div className="ds-chat-header">
            <div className="ds-chat-header-info">
              <img
                src={SITE_CONFIG.assets.faviconUrl}
                alt=""
                width={28}
                height={28}
                className="ds-chat-avatar"
              />
              <div>
                <strong>{SITE_CONFIG.shortBrandName} Quick Chat</strong>
                <span>Programs &amp; Enquiries</span>
              </div>
            </div>
            <button
              type="button"
              className="ds-chat-close"
              aria-label="Close quick chat"
              onClick={() => setChatOpen(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="ds-chat-messages">
            {messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={`ds-chat-bubble ds-chat-${msg.role}${msg.isError ? ' is-error' : ''}`}
              >
                <p>{msg.text}</p>
              </div>
            ))}
            {sending && (
              <div className="ds-chat-bubble ds-chat-assistant ds-chat-typing">
                <span>Replying...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="ds-chat-quick-prompts" aria-label="Suggested questions">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="ds-chat-chip"
                disabled={sending}
                onClick={() => void sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="ds-chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
          >
            <input
              type="text"
              className="ds-chat-input"
              placeholder="Ask about programs or batches..."
              aria-label="Type your message"
              maxLength={600}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="ds-chat-send"
              aria-label="Send message"
              disabled={sending || !input.trim()}
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="ds-chat-footer-links">
            <a
              href="/programs"
              onClick={(e) => {
                setChatOpen(false);
                makeNavHandler(onNavigate, '/programs')(e);
              }}
            >
              <span>Programs</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                setChatOpen(false);
                makeNavHandler(onNavigate, '/contact')(e);
              }}
            >
              <span>Contact Form</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </aside>
      )}

      <div className="ds-fab-left-stack" aria-label="Theme and page navigation controls">
        <button
          type="button"
          className="ds-fab-btn ds-fab-theme"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'light'}
          title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? (
            <Sun size={18} strokeWidth={2.1} aria-hidden="true" />
          ) : (
            <Moon size={18} strokeWidth={2.1} aria-hidden="true" />
          )}
        </button>

        {showScrollTop && (
          <button
            type="button"
            className="ds-fab-btn ds-fab-scroll"
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={handleScrollTop}
          >
            <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="ds-fab-stack" aria-label="Quick contact actions">
        <button
          type="button"
          className={`ds-fab-btn ds-fab-chat${chatOpen ? ' is-open' : ''}`}
          aria-label={chatOpen ? 'Close quick chat' : 'Open quick chat'}
          aria-expanded={chatOpen}
          title="Quick Chat"
          onClick={() => setChatOpen((prev) => !prev)}
        >
          {chatOpen ? (
            <X size={20} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <ChatBubbleGlyph />
          )}
        </button>

        {callHref ? (
          <a
            href={callHref}
            className="ds-fab-btn ds-fab-call"
            aria-label="Call DivyaShakti Occult Sciences"
            title="Call Us"
          >
            <Phone size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        ) : (
          <a
            href="/contact"
            onClick={makeNavHandler(onNavigate, '/contact')}
            className="ds-fab-btn ds-fab-call"
            aria-label="Call details on Contact page"
            title="Call Us"
          >
            <Phone size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        )}

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ds-fab-btn ds-fab-whatsapp"
            aria-label="Enquire on WhatsApp"
            title="WhatsApp Enquiry"
          >
            <WhatsAppGlyph />
          </a>
        ) : (
          <a
            href="/contact"
            onClick={makeNavHandler(onNavigate, '/contact')}
            className="ds-fab-btn ds-fab-whatsapp"
            aria-label="WhatsApp enquiry via Contact page"
            title="WhatsApp Enquiry"
          >
            <WhatsAppGlyph />
          </a>
        )}
      </div>
    </>
  );
};
