import { Link } from "@tanstack/react-router";

import { siteConfig, whatsappLink } from "@/lib/site-config";

import { Logo } from "./Logo";

const linkClass = "text-sm text-ink-muted transition-colors hover:text-gold";

export function Footer() {
  const { contact, social } = siteConfig;
  const whatsapp = whatsappLink();
  const socialLinks = [
    { label: "Instagram", href: social.instagram },
    { label: "Facebook", href: social.facebook },
    { label: "TikTok", href: social.tiktok },
  ].filter((entry) => entry.href !== "");

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="max-w-sm">
          <Logo className="text-2xl md:text-3xl" />
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            Elegant, accessible timepieces for work, celebration and every day in between —
            delivered across Nigeria with a complimentary perfume.
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className="eyebrow font-sans text-gold">Shop</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/shop" className={linkClass}>
                All watches
              </Link>
            </li>
            <li>
              <Link to="/shop" search={{ sale: true }} className={linkClass}>
                Current offers
              </Link>
            </li>
            <li>
              <Link to="/cart" className={linkClass}>
                Your bag
              </Link>
            </li>
            <li>
              <Link to="/track-order" className={linkClass}>
                Track an order
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Reylics">
          <h2 className="eyebrow font-sans text-gold">Reylics</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkClass}>
                About us
              </Link>
            </li>
            <li>
              <Link to="/faq" className={linkClass}>
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className={linkClass}>
                Shipping &amp; returns
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow font-sans text-gold">Customer support</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/contact" className={linkClass}>
                Send us a message
              </Link>
            </li>
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {contact.phone !== "" && (
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.email !== "" && (
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </li>
            )}
            {contact.address !== "" && <li className="text-sm text-ink-muted">{contact.address}</li>}
            {contact.supportHours !== "" && (
              <li className="text-sm text-ink-muted">{contact.supportHours}</li>
            )}
          </ul>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((entry) => (
                <li key={entry.label}>
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow text-ink-foreground hover:text-gold"
                  >
                    {entry.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-ink-border">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Reylics. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-gold">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className="hover:text-gold">
                Shipping &amp; Returns
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
