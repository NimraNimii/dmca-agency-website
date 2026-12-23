import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function SiteFooter() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello, I would like to discuss a digital protection enquiry."
  );

  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand">
          <Link href="/#home" className="brand">
            <span className="brand-mark"><ShieldCheck size={28} /></span>
            <span className="brand-copy">
              <strong>{siteConfig.shortName}</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>

          <p>{siteConfig.description}</p>

          {(siteConfig.contact.instagram || siteConfig.contact.facebook) && (
            <div className="footer-socials">
              {siteConfig.contact.instagram && (
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram size={18} />
                </a>
              )}
              {siteConfig.contact.facebook && (
                <a
                  href={siteConfig.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={18} />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link href="/#home">Home</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#process">How It Works</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Service Divisions</h3>
          <Link href="/#services">DMCA Takedown</Link>
          <Link href="/#services">Online Reputation</Link>
          <Link href="/#services">E-commerce Protection</Link>
          <Link href="/faq">Frequently Asked Questions</Link>
          <Link href="/case-studies">Case Studies</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          {whatsappUrl && (
            <>
              <p>WhatsApp</p>
              <div className="footer-socials footer-whatsapp-links">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp contact"
                  title="WhatsApp contact"
                >
                  <FaWhatsapp size={19} />
                </a>
              </div>
            </>
          )}

          {siteConfig.contact.email && (
            <>
              <p>Email</p>
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </>
          )}
        </div>
      </div>

      <div className="page-container footer-bottom">
        <span>© {await getCurrentYear()} {siteConfig.name}.</span>
        <span>Protect. Remove. Restore.</span>
      </div>
    </footer>
  );
}
