import { siteConfig } from "@/config/site";

const agencyId = `${siteConfig.siteUrl}/#organization`;
const websiteId = `${siteConfig.siteUrl}/#website`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": agencyId,
      name: siteConfig.name,
      url: `${siteConfig.siteUrl}/`,
      description: siteConfig.description,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteConfig.siteUrl}/`,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        "@id": agencyId,
      },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.siteUrl}/#dmca-takedown`,
      name: "DMCA Takedown Services",
      serviceType: "Copyright infringement reporting and DMCA takedown support",
      description:
        "Support for assessing unauthorized use of copyrighted images, videos, text and other protected content through appropriate reporting channels.",
      provider: {
        "@id": agencyId,
      },
      url: `${siteConfig.siteUrl}/#services`,
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.siteUrl}/#online-reputation`,
      name: "Online Reputation Management",
      serviceType: "Online reputation assessment and reporting support",
      description:
        "Assessment of online reputation concerns and exploration of legitimate reporting, privacy and search visibility options.",
      provider: {
        "@id": agencyId,
      },
      url: `${siteConfig.siteUrl}/#services`,
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.siteUrl}/#ecommerce-protection`,
      name: "E-commerce Brand Protection",
      serviceType: "E-commerce intellectual property and marketplace reporting support",
      description:
        "Support for businesses assessing counterfeit listings, unauthorized sellers and intellectual property concerns across marketplaces.",
      provider: {
        "@id": agencyId,
      },
      url: `${siteConfig.siteUrl}/#services`,
    },
  ],
};

export default function StructuredData() {
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
