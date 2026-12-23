import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Globe2,
  LockKeyhole,
  FileSearch,
  Send,
  CheckCircle2,
  Search,
  Gavel,
  ShoppingBag,
  Fingerprint,
  ChevronRight,
  Activity,
  Network,
} from "lucide-react";
import ParticleNetwork from "@/components/ParticleNetwork";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const whatsappLink = getWhatsAppUrl(
  "Hello, I would like to discuss a digital protection enquiry."
);
const contactLink = whatsappLink || "/#contact";

const serviceCards = [
  {
    number: "01",
    title: "DMCA Takedown Services",
    description:
      "Address unauthorized use of copyrighted images, videos, text and other protected content through appropriate reporting channels.",
    icon: Gavel,
    items: ["Copyright infringement", "Leaked content", "Website and social media removal"],
  },
  {
    number: "02",
    title: "Online Reputation Management",
    description:
      "Assess online reputation concerns and explore legitimate reporting, privacy and search visibility options.",
    icon: Fingerprint,
    items: ["Search result concerns", "Review policy reporting", "Digital privacy"],
  },
  {
    number: "03",
    title: "E-commerce Brand Protection",
    description:
      "Help businesses address counterfeit listings, unauthorized sellers and intellectual property concerns across marketplaces.",
    icon: ShoppingBag,
    items: ["Counterfeit listings", "Unauthorized sellers", "Marketplace IP reports"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Submit Your Request",
    description: "Tell us about the content, listing or reputation issue you want assessed.",
    icon: FileSearch,
  },
  {
    number: "02",
    title: "Case Assessment",
    description: "We review the information and identify relevant reporting options.",
    icon: Search,
  },
  {
    number: "03",
    title: "Reporting & Follow-up",
    description: "Where appropriate, reports are prepared and submitted to relevant channels.",
    icon: Send,
  },
  {
    number: "04",
    title: "Case Updates",
    description: "You receive updates about responses and any available next steps.",
    icon: CheckCircle2,
  },
];

const values = [
  {
    title: "Evidence-led assessment",
    description: "We focus on the details and supporting information relevant to each case.",
    icon: FileSearch,
  },
  {
    title: "Confidential communication",
    description: "Your enquiry is handled with care and appropriate privacy safeguards.",
    icon: LockKeyhole,
  },
  {
    title: "Clear next steps",
    description: "Understand available options, reporting routes and important limitations.",
    icon: Activity,
  },
  {
    title: "Digital protection focus",
    description: "Dedicated service areas for copyright, reputation and e-commerce concerns.",
    icon: Network,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
      <section className="hero-section" id="home">
        <ParticleNetwork />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

<div className="hero-container page-container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              DIGITAL RIGHTS &amp; REPUTATION PROTECTION
            </div>

            <h1>
              Protect Your Content.
              <br />
              Defend Your <span>Digital Identity.</span>
            </h1>

            <p className="hero-description">
              Professional DMCA takedown, online reputation management and
              e-commerce brand protection services for a more secure digital presence.
            </p>

            <div className="hero-buttons">
              <a href={contactLink} target={whatsappLink ? "_blank" : undefined} rel={whatsappLink ? "noopener noreferrer" : undefined} className="button-primary">
                Request a Takedown <ArrowRight size={18} />
              </a>
              <a href="#process" className="button-secondary">
                Explore Our Process <ChevronRight size={17} />
              </a>
            </div>

            <div className="hero-assurances">
              <span><ShieldCheck size={17} /> Case-focused assessment</span>
              <span><LockKeyhole size={17} /> Confidential enquiries</span>
              <span><Globe2 size={17} /> Digital protection services</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Digital globe protected by a copyright shield">
            <div className="orbital orbital-one" />
            <div className="orbital orbital-two" />
            <div className="orbital orbital-three" />
            <div className="globe">
              <div className="globe-grid" />
              <div className="globe-highlight" />
            </div>
            <div className="hero-shield">
              <ShieldCheck size={104} strokeWidth={1.15} />
              <span>Â©</span>
            </div>
            <div className="visual-chip chip-top">
              <LockKeyhole size={15} /> DIGITAL RIGHTS
            </div>
            <div className="visual-chip chip-bottom">
              <Activity size={15} /> PROTECTION NETWORK
            </div>
          </div>
        </div>

        <div className="hero-bottom-line page-container">
          <span>Protect.</span>
          <span>Report.</span>
          <span>Restore.</span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-container intro-inner">
          <div>
            <span className="section-kicker">ONE AGENCY. THREE SPECIALIZATIONS.</span>
            <h2>Focused on protecting your digital presence.</h2>
          </div>
          <p>
            From copyright concerns to online reputation and marketplace
            infringement, explore the service area that matches your needs.
          </p>
        </div>
      </section>

      <section className="services-section section-padding" id="services">
        <div className="page-container">
          <div className="section-heading">
            <span className="section-kicker">OUR CORE SERVICES</span>
            <h2>Comprehensive Digital Protection</h2>
            <p>Three specialized divisions. A clear path to the right support.</p>
          </div>

          <div className="service-grid">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon"><Icon size={27} /></span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}><CheckCircle2 size={15} /> {item}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="text-link">
                    Discuss this service <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process-section section-padding" id="process">
        <div className="page-container">
          <div className="section-heading">
            <span className="section-kicker">HOW IT WORKS</span>
            <h2>A clear process. Informed next steps.</h2>
            <p>Every case is different. We begin by understanding the issue.</p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <article className="process-card" key={step.number}>
                  <div className="process-icon"><Icon size={27} /></div>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
          <p className="process-note">
            Reporting routes and possible outcomes depend on the facts, applicable
            policies and the relevant platform or service provider.
          </p>
        </div>
      </section>

<section className="network-band">
        <ParticleNetwork />
        <div className="page-container network-band-inner">
          <div>
            <span className="section-kicker">CONNECTED DIGITAL PROTECTION</span>
            <h2>A considered approach to complex online issues.</h2>
          </div>
          <div className="network-band-icon"><Network size={55} strokeWidth={1.2} /></div>
        </div>
      </section>

      <section className="about-section section-padding" id="about">
        <div className="page-container about-layout">
          <div className="about-copy">
            <span className="section-kicker">WHY WORK WITH US</span>
            <h2>Clear guidance for your online protection concerns.</h2>
            <p>
              Our service areas bring together copyright takedown support,
              reputation management and e-commerce brand protection. We focus
              on understanding the issue, identifying relevant options and
              communicating the process clearly.
            </p>
            <a href="#contact" className="button-primary">
              Talk to Our Team <ArrowRight size={17} />
            </a>
          </div>

          <div className="value-grid">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article className="value-item" key={value.title}>
                  <span><Icon size={23} /></span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="contact-section section-padding" id="contact">
        <div className="page-container contact-panel">
          <div className="contact-mark"><ShieldCheck size={47} /></div>
          <div className="contact-copy">
            <span className="section-kicker">START A CONVERSATION</span>
            <h2>Tell us what you need help protecting.</h2>
            <p>Contact our team to discuss your situation and possible next steps.</p>
          </div>
          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              Chat on WhatsApp
            </a>
          ) : siteConfig.contact.email ? (
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="button-primary"
            >
              Email our team
            </a>
          ) : null}
        </div>
      </section>

      </main>

      <SiteFooter />


    </>
  );
}

