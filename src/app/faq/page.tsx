import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about DMCA takedown requests, copyright and trademark concerns, online reputation reporting and e-commerce brand protection.",
  alternates: {
    canonical: "/faq",
  },
};

const questions = [
  ["What is a DMCA takedown request?", "A DMCA takedown request is a formal copyright infringement notice asking a service provider or platform to review material that allegedly uses copyrighted work without authorization. Notices should be accurate and submitted by the rights holder or an authorized representative."],
  ["Does removing a search result remove the original content?", "Not necessarily. Search engine delisting can affect whether a page appears in particular search results, but it does not itself delete the original page from the website hosting it. A separate report to the website or hosting provider may be needed."],
  ["What is the difference between copyright and trademark infringement?", "Copyright generally protects original creative works such as photographs, videos, writing and artwork. Trademarks identify the source of goods or services, such as brand names and logos. The appropriate reporting process depends on the rights involved and the facts of the case."],
  ["Can negative Google reviews be removed?", "Reviews may be reported when they violate the platform's policies. A genuine negative review is not automatically removable simply because a business disagrees with it. No removal outcome can be guaranteed."],
  ["Can defamatory articles or posts be reported?", "Potentially, depending on the content, evidence, applicable law and the policies of the website or platform. Defamation is different from legitimate criticism or an opinion someone dislikes. Each situation needs an individual assessment."],
  ["Can arrest records or mugshot content be removed?", "Possibilities vary by jurisdiction, the status of the underlying matter, the publisher and the website's own policies. Some publishers or platforms offer specific review or removal processes. An outcome cannot be promised in advance."],
  ["What evidence may be needed for counterfeit listing reports?", "Evidence can include proof of ownership or authorization, relevant trademark or copyright details, links to the listings, and a clear explanation of the suspected infringement. The evidence required depends on the marketplace and type of claim."],
  ["Do you guarantee that content will be removed?", "No. Decisions are made by the relevant platforms, websites, search engines or service providers. We can help assess the issue and pursue appropriate reporting routes, but we cannot guarantee acceptance or removal."],
  ["Do I need to send sensitive images to start an enquiry?", "No. Please do not send intimate or highly sensitive images just to make an initial enquiry. Start by describing the issue and sharing the relevant public URL where safe to do so. Any necessary evidence-handling steps can be discussed separately."],
  ["How do I start a request?", "Use the contact options configured on this website to describe the issue, identify the affected platform or website, and provide relevant URLs where possible. The matter can then be assessed to determine potential next steps."],
];

export default function FAQPage() {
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
            <span className="section-kicker">HELP &amp; INFORMATION</span>
            <h1>Frequently Asked <span>Questions</span></h1>
            <p>Clear information about content removal, online reputation support and digital brand protection.</p>
          </div>
        </section>
        <section className="faq-page-section section-padding">
          <div className="page-container faq-page-layout">
            <div className="faq-page-intro">
              <span className="section-kicker">GOOD TO KNOW</span>
              <h2>Understand the process before you begin.</h2>
              <p>Every platform and case is different. These answers explain common reporting concepts and what to expect from an initial assessment.</p>
              <a href={contactUrl} target={whatsappUrl ? "_blank" : undefined} rel={whatsappUrl ? "noopener noreferrer" : undefined} className="button-primary">Ask about your case</a>
            </div>
            <div className="faq-accordion">
              {questions.map(([question, answer], index) => (
                <details className="faq-item" key={question}>
                  <summary>
                    <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                    <span>{question}</span>
                    <span className="faq-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-answer"><p>{answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

