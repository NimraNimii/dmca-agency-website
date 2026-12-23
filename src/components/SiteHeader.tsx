"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

const serviceGroups = [
  {
    title: "DMCA Takedown",
    description: "Copyright and unauthorized content removal",
    links: [
      "Copyright Infringement Removal",
      "Leaked Photos & Videos Removal",
      "Private & Intimate Content Removal",
      "Website Content & Image Removal",
      "Social Media Copyright Removal",
      "Unauthorized Video Removal",
      "Copyrighted Article & Text Removal",
      "Fake & Impersonation Content Removal",
      "Search Engine Copyright Removal",
      "Unauthorized Content Distribution Removal",
    ],
  },
  {
    title: "Online Reputation",
    description: "Reputation repair and digital privacy",
    links: [
      "Negative Google Search Results Removal",
      "Negative Google Reviews Removal",
      "Defamatory Article Removal",
      "Arrest Records Removal",
      "Mugshot Removal Services",
      "Negative News & Media Content Management",
      "Reddit Negative Content Removal",
      "Social Media Reputation Management",
      "Personal Information Removal",
      "Online Reputation Repair & Monitoring",
    ],
  },
  {
    title: "E-commerce Protection",
    description: "Marketplace and intellectual property protection",
    links: [
      "Counterfeit Product Listing Removal",
      "Unauthorized Seller Removal",
      "Copied Product Images Removal",
      "Duplicate Product Listing Removal",
      "Trademark Infringement Reporting",
      "Copyright Infringement on Marketplaces",
      "Fake Store & Website Removal",
      "Amazon Brand Protection",
      "Shopify Store & Product Infringement Removal",
      "Multi-Marketplace Brand Protection",
    ],
  },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const whatsappUrl = getWhatsAppUrl(
    "Hello, I would like to discuss a digital protection enquiry."
  );

  const closeMenu = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label={`${siteConfig.name} home`}>
          <span className="brand-mark">
            <ShieldCheck size={30} strokeWidth={1.8} />
          </span>
          <span className="brand-copy">
            <strong>{siteConfig.shortName}</strong>
            <small>{siteConfig.tagline}</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#home" className="nav-link active">Home</Link>

          <div
            className="nav-dropdown"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="nav-link nav-dropdown-trigger"
              onClick={() => setServicesOpen((value) => !value)}
              aria-expanded={servicesOpen}
            >
              Services <ChevronDown size={14} />
            </button>

            {servicesOpen && (
              <div className="mega-menu">
                {serviceGroups.map((group) => (
                  <div className="mega-column" key={group.title}>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                    <ul>
                      {group.links.map((item) => (
                        <li key={item}>
                          <Link href="/#services" onClick={closeMenu}>
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="mega-footer">
                  <span>Need help choosing the right service?</span>
                  <Link href="/#contact" onClick={closeMenu}>
                    Talk to our team <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/#process" className="nav-link">How It Works</Link>
          <Link href="/#about" className="nav-link">About</Link>
          <Link href="/case-studies" className="nav-link">Case Studies</Link>
          <Link href="/faq" className="nav-link">FAQ</Link>
          <Link href="/#contact" className="nav-link">Contact</Link>
        </nav>

        <div className="header-actions">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-whatsapp"
              aria-label="Contact us on WhatsApp"
            >
              <FaWhatsapp size={17} />
              <span>WhatsApp Us</span>
            </a>
          )}

          <button
            className="mobile-menu-button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="mobile-menu"
        hidden={!mobileOpen}
      >
        <Link href="/#home" onClick={closeMenu}>Home</Link>

        <button
          className="mobile-services-trigger"
          onClick={() => setServicesOpen((value) => !value)}
          aria-expanded={servicesOpen}
          aria-controls="mobile-service-groups"
        >
          Services <ChevronDown size={16} />
        </button>

        <div
          id="mobile-service-groups"
          className="mobile-service-groups"
          hidden={!servicesOpen}
        >
          {serviceGroups.map((group) => (
            <div key={group.title}>
              <strong>{group.title}</strong>
              {group.links.map((item) => (
                <Link href="/#services" key={item} onClick={closeMenu}>
                  {item}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <Link href="/#process" onClick={closeMenu}>How It Works</Link>
        <Link href="/#about" onClick={closeMenu}>About</Link>
        <Link href="/case-studies" onClick={closeMenu}>Case Studies</Link>
        <Link href="/faq" onClick={closeMenu}>FAQ</Link>
        <Link href="/#contact" onClick={closeMenu}>Contact</Link>
      </nav>
    </header>
  );
}
