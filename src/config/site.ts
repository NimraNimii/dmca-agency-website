const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

const placeholderHosts = [
  "example.com",
  "your-real-domain.com",
  "yourdomain.com",
  "your-domain.com",
  "domain.com",
  "test.com",
];

function isPlaceholderHost(hostname: string): boolean {
  const normalizedHost = hostname.toLowerCase();

  return placeholderHosts.some(
    (placeholder) =>
      normalizedHost === placeholder ||
      normalizedHost.endsWith(`.${placeholder}`)
  );
}

function resolveSiteUrl(): string {
  const isProduction = process.env.NODE_ENV === "production";

  if (!configuredSiteUrl) {
    if (isProduction) {
      throw new Error(
        "Production configuration error: Set NEXT_PUBLIC_SITE_URL to your real HTTPS domain before building."
      );
    }

    return "http://localhost:3000";
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(configuredSiteUrl);
  } catch {
    throw new Error(
      "Invalid NEXT_PUBLIC_SITE_URL. Provide a complete URL such as https://yourdomain.com."
    );
  }

  if (isPlaceholderHost(parsedUrl.hostname)) {
    if (isProduction) {
      throw new Error(
        "Production configuration error: NEXT_PUBLIC_SITE_URL still uses a placeholder domain. Configure your real domain before building."
      );
    }

    return "http://localhost:3000";
  }

  if (
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.search ||
    parsedUrl.hash ||
    parsedUrl.pathname !== "/"
  ) {
    throw new Error(
      "Invalid NEXT_PUBLIC_SITE_URL. Provide only the website origin, without credentials, paths, query parameters, or fragments."
    );
  }

  if (isProduction && parsedUrl.protocol !== "https:") {
    throw new Error(
      "Production configuration error: NEXT_PUBLIC_SITE_URL must use HTTPS."
    );
  }

  if (isProduction && !parsedUrl.hostname.includes(".")) {
    throw new Error(
      "Production configuration error: NEXT_PUBLIC_SITE_URL must use a valid public domain."
    );
  }

  return parsedUrl.origin;
}

export const siteConfig = {
  name: "Your Agency Name",
  shortName: "YOUR BRAND",
  tagline: "Digital Protection Agency",
  description:
    "Professional digital rights, content reporting and online protection services. Contact our team to discuss your requirements.",
  siteUrl: resolveSiteUrl(),
  contact: {
    whatsapp: "",
    email: "",
    instagram: "",
    facebook: "",
  },
};

export function getWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");

  if (!phone) {
    return "";
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}