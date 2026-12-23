import type { Metadata } from "next";
import { FileSearch, ShieldCheck, ShoppingBag, Search, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Case Studies & Example Scenarios",
  description:
    "Explore illustrative workflows for copyright reporting, online reputation assessment and e-commerce brand protection. Examples are not actual client results.",
  alternates: {
    canonical: "/case-studies",
  },
};

const examples = [
  {
    number: "01",
    category: "DMCA TAKEDOWN",
    title: "Unauthorized use of copyrighted content",
    description: "A creator discovers their original photographs appearing on an unrelated website without permission.",
    steps: ["Review the reported URLs and identify the material in question.", "Establish the basis for the copyright claim and the requester's authority.", "Identify the relevant website or platform reporting route.", "Prepare and submit an appropriate, evidence-based report where authorized."],
    icon: FileSearch,
  },
  {
    number: "02",
    category: "ONLINE REPUTATION",
    title: "A search result requiring careful review",
    description: "A person or business finds an online page they believe contains inaccurate or potentially defamatory material.",
    steps: ["Review the page, source and specific statements being challenged.", "Distinguish potentially unlawful or policy-violating material from criticism or opinion.", "Identify possible publisher, platform or search engine reporting options.", "Explain the available routes and their limitations before proceeding."],
    icon: Search,
  },
  {
    number: "03",
    category: "E-COMMERCE PROTECTION",
    title: "A marketplace listing suspected of infringement",
    description: "A brand owner identifies a product listing that may use protected images, branding or other intellectual property without authorization.",
    steps: ["Record the listing URLs and relevant details.", "Review the ownership or authorization evidence available.", "Identify the applicable marketplace intellectual property process.", "Prepare a factual report supported by the available documentation."],
    icon: ShoppingBag,
  },
];

export default function CaseStudiesPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello, I would like to discuss a digital protection enquiry."
  );
  const contactUrl = whatsappUrl || "/#contact";
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section className="inner-page-hero">
          <div className="page-container">
            <span className="section-kicker">OUR APPROACH</span>
            <h1>Case Studies &amp; <span>Example Scenarios</span></h1>
            <p>An overview of how different digital protection concerns can be assessed and approached.</p>
            <div className="illustrative-notice">
              <ShieldCheck size={18} />
              <span>Illustrative examples only. These are not representations of completed client cases, verified results or testimonials.</span>
            </div>
          </div>
        </section>
        <section className="case-studies-section section-padding">
          <div className="page-container">
            <div className="section-heading">
              <span className="section-kicker">THREE SERVICE AREAS</span>
              <h2>From concern to a considered reporting approach.</h2>
              <p>Each matter is different. The steps below describe example workflows, not promised outcomes.</p>
            </div>
            <div className="case-study-grid">
              {examples.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="case-study-card" key={item.number}>
                    <div className="case-study-card-top">
                      <span className="case-study-number">{item.number}</span>
                      <Icon size={25} />
                    </div>
                    <span className="case-study-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p className="case-study-description">{item.description}</p>
                    <div className="case-study-divider" />
                    <h4>Illustrative assessment steps</h4>
                    <ol>{item.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                  </article>
                );
              })}
            </div>
            <div className="case-study-disclaimer">
              <strong>Important:</strong> Reporting decisions are made by the relevant platforms, publishers, search engines or service providers. No removal, delisting or other result is guaranteed.
            </div>
            <div className="case-study-cta">
              <div>
                <span className="section-kicker">HAVE A SPECIFIC CONCERN?</span>
                <h2>Start with a confidential enquiry.</h2>
                <p>Describe the issue and the platform involved so the available reporting options can be considered.</p>
              </div>
              <a href={contactUrl} target={whatsappUrl ? "_blank" : undefined} rel={whatsappUrl ? "noopener noreferrer" : undefined} className="button-primary">
                Discuss your enquiry <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

