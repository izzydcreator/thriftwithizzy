import { Instagram, Mail, MessageCircle } from 'lucide-react';

const whatsappMessage = "Hello ThriftWithIzzy, I'd like to make an enquiry about your collection.";

export default function SiteFooter() {
  const whatsappHref = `https://wa.me/2347026125855?text=${encodeURIComponent(whatsappMessage)}`;
  const emailHref = "mailto:hello@thriftwithizzy.com?subject=ThriftWithIzzy%20enquiry";

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <small className="site-footer-copyright">
          © {new Date().getFullYear()} ThriftWithIzzy. All rights reserved.
        </small>
        <nav className="site-footer-socials" aria-label="Contact and social links">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with ThriftWithIzzy on WhatsApp"
            title="WhatsApp"
          >
            <MessageCircle aria-hidden="true" />
          </a>
          <a
            href={emailHref}
            aria-label="Email ThriftWithIzzy"
            title="Email"
          >
            <Mail aria-hidden="true" />
          </a>
          <span
            className="site-footer-instagram"
            role="img"
            aria-label="Instagram coming soon"
            title="Instagram coming soon"
          >
            <Instagram aria-hidden="true" />
          </span>
        </nav>
      </div>
    </footer>
  );
}
