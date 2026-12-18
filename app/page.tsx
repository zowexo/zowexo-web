"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "918089478135";
const BUSINESS_EMAIL = "zowexoglobal@gmail.com";

const products = [
  {
    name: "Spices",
    text: "Spices sourced and checked against the grade, packing and quantity you require.",
    examples: "Black pepper · Turmeric · Dry ginger · Red chilli · Cardamom",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Fresh Vegetables",
    text: "Fresh vegetables selected for export quality, packing and destination requirements.",
    examples: "Green chilli · Okra · Drumstick · Onion",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Fresh Fruits",
    text: "Seasonal fruits sourced around variety, ripeness, packing and transit time.",
    examples: "Banana · Pineapple · Mango in season",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=85",
  },
];

const process = [
  [
    "01",
    "Tell us what you need",
    "Share the product, quantity, packing preference and destination port.",
  ],
  [
    "02",
    "We source and check",
    "We confirm availability, grade and price with suitable suppliers.",
  ],
  [
    "03",
    "We confirm the order",
    "Quotation, packing, timeline and payment terms are agreed in writing before dispatch.",
  ],
  [
    "04",
    "We pack and export",
    "Documentation and shipment are coordinated to your destination port.",
  ],
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Spices");
  const [enquiryOpened, setEnquiryOpened] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleEnquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const value = (name: string) => String(formData.get(name) ?? "").trim();

    const lines = [
      "Hello Zowexo Global, I would like to request a quotation.",
      "",
      `Name: ${value("name")}`,
      `Company: ${value("company")}`,
      `Business email: ${value("email")}`,
      `WhatsApp: ${value("whatsapp")}`,
      `Country: ${value("country")}`,
      `Product category: ${value("category")}`,
      `Product / specification: ${value("product")}`,
      `Quantity: ${value("quantity")}`,
      `Destination port: ${value("destinationPort")}`,
      `Packing preference: ${value("packing")}`,
      `Required timeline: ${value("timeline")}`,
      "",
      `Message: ${value("message")}`,
    ].filter((line) => !line.endsWith(": "));

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setEnquiryOpened(true);
  };

  return (
    <main className="zowexo-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Zowexo Global",
            url: "https://www.zowexoglobal.com/",
            email: BUSINESS_EMAIL,
            telephone: "+91-80894-78135",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Wayanad",
              addressRegion: "Kerala",
              addressCountry: "IN",
            },
            sameAs: ["https://instagram.com/zowexo_global"],
          }),
        }}
      />

      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <a href="#home" className="brand" aria-label="Zowexo Global home">
          <Image
            src="/NEWLOGO1.PNG"
            alt="Zowexo Global"
            width={190}
            height={70}
            priority
            className="logo"
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#process">How We Work</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Request a Quote
        </a>
      </header>

      <section id="home" className="hero">
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow reveal">
            MERCHANT EXPORTER · WAYANAD, KERALA, INDIA
          </div>

          <h1 className="hero-title reveal reveal-delay-1">
            Fresh vegetables, fruits <span>&amp; spices from India</span>
          </h1>

          <p className="hero-description reveal reveal-delay-2">
            Zowexo Global sources produce and spices from growers and suppliers
            across India and coordinates grading, packing and export documentation
            for international buyers. Tell us the product, quantity and
            destination port — we will confirm availability, packing options
            and a quotation.
          </p>

          <div className="hero-actions reveal reveal-delay-3">
            <a href="#contact" className="primary-button">
              Request a Quote <span aria-hidden="true">→</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello Zowexo Global, I would like to enquire about an export order.",
              )}`}
              className="secondary-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="hero-trust reveal reveal-delay-4">
            <span>GST &amp; MSME registered</span>
            <span>Based in Wayanad, Kerala</span>
            <span>Specifications confirmed before dispatch</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-image" />
          <div className="hero-card">
            <small>ZOWEXO GLOBAL</small>
            <strong>Merchant exporter</strong>
            <span>Wayanad, Kerala, India</span>
            <span>Vegetables · Fruits · Spices</span>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Business highlights">
        <div className="trust-item">
          <strong>Wayanad, Kerala</strong>
          <span>Merchant exporter based in India</span>
        </div>
        <div className="trust-item">
          <strong>Direct sourcing</strong>
          <span>From growers and suppliers across India</span>
        </div>
        <div className="trust-item">
          <strong>Clear specifications</strong>
          <span>Grade, packing and quantity agreed first</span>
        </div>
        <div className="trust-item">
          <strong>Quote before dispatch</strong>
          <span>Price and timeline confirmed in writing</span>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-label dark">ABOUT ZOWEXO GLOBAL</div>

        <div className="about-grid">
          <div>
            <h2>
              An India-based merchant exporter,
              <br />
              <span>built for clear trade.</span>
            </h2>
          </div>

          <div>
            <p>
              Zowexo Global is a merchant exporter based in Wayanad, Kerala,
              India, led by Niyas M. We buy from growers and suppliers across
              India, coordinate quality checks, grading and packing, and arrange
              export documentation and shipment to the buyer&apos;s destination
              port.
            </p>
            <p>
              We would rather confirm a smaller order properly than promise a
              larger one we cannot fulfil. Availability, specifications,
              packing, price and timeline are confirmed before dispatch.
            </p>

            <ul className="trust-list">
              <li>Legal business based in Wayanad, Kerala, India</li>
              <li>GST-registered and MSME/Udyam-registered</li>
              <li>Direct contact with Niyas M for business enquiries</li>
              <li>Product specifications and packing agreed in writing</li>
            </ul>

            <a href="#contact" className="text-link">
              Talk to us <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="products" className="products-section">
        <div className="section-heading">
          <div>
            <div className="section-label dark">WHAT WE EXPORT</div>
            <h2>
              Vegetables, fruits
              <br />
              <span>and spices.</span>
            </h2>
          </div>

          <p>
            Send the product, grade, quantity, packing preference and
            destination port. We will confirm current availability, minimum
            order quantity and a quotation before you commit.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article
              className="product-card"
              key={product.name}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div
                className="product-image"
                style={{ backgroundImage: `url(${product.image})` }}
                aria-hidden="true"
              />
              <div className="product-overlay" aria-hidden="true" />

              <div className="product-content">
                <span>0{index + 1}</span>
                <h3>{product.name}</h3>
                <p>{product.text}</p>
                <p className="product-examples">
                  <strong>Enquiry examples:</strong> {product.examples}
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedCategory(product.name)}
                >
                  Enquire about {product.name.toLowerCase()}{" "}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}

          <article className="product-card custom-card">
            <div className="custom-symbol" aria-hidden="true">
              +
            </div>
            <div className="product-content">
              <span>04</span>
              <h3>Specific grade or pack?</h3>
              <p>
                Share the specification you need. We will check sourcing
                availability and confirm honestly before quoting.
              </p>
              <a
                href="#contact"
                onClick={() => setSelectedCategory("Specific requirement")}
              >
                Send your specification <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>

        <nav className="spice-page-links" aria-label="Spice product pages">
          <span>Explore Indian spices:</span>
          <Link href="/products/black-pepper-exporter-india/">Black pepper</Link>
          <Link href="/products/turmeric-exporter-india/">Turmeric</Link>
          <Link href="/products/cardamom-exporter-india/">Cardamom</Link>
          <Link href="/products/dry-ginger-exporter-india/">Dry ginger</Link>
          <Link href="/products/red-chilli-exporter-india/">Red chilli</Link>
        </nav>

        <nav className="spice-page-links" aria-label="Vegetable product pages">
          <span>Explore fresh vegetables:</span>
          <Link href="/products/green-chilli-exporter-india/">Green chilli</Link>
          <Link href="/products/okra-exporter-india/">Okra</Link>
          <Link href="/products/drumstick-exporter-india/">Drumstick</Link>
          <Link href="/products/onion-exporter-india/">Onion</Link>
        </nav>

        <nav className="spice-page-links" aria-label="Fruit product pages">
          <span>Explore fresh fruits:</span>
          <Link href="/products/banana-exporter-india/">Banana</Link>
          <Link href="/products/pineapple-exporter-india/">Pineapple</Link>
          <Link href="/products/mango-exporter-india/">Mango</Link>
        </nav>
      </section>

      <section id="process" className="process-section">
        <div className="process-header">
          <div className="section-label">HOW WE WORK</div>
          <h2>
            Simple process.
            <br />
            <span>Clear communication.</span>
          </h2>
        </div>

        <div className="process-grid">
          {process.map(([number, title, text]) => (
            <article className="process-card" key={number}>
              <div className="process-number">{number}</div>
              <div className="process-line" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <div className="section-label">REQUEST A QUOTATION</div>
          <h2>
            Looking for produce or spices
            <br />
            <span>from India?</span>
          </h2>
          <p>
            Share your product, quantity, packing preference and destination
            port. We will check availability and reply with the next steps.
          </p>
          <a href="#contact" className="primary-button light">
            Request a Quote <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-info">
          <div className="section-label dark">CONTACT ZOWEXO GLOBAL</div>
          <h2>
            Tell us what
            <br />
            <span>you need.</span>
          </h2>
          <p>
            Complete the form and it will open WhatsApp with your enquiry
            already written. You can review it before pressing send there.
          </p>

          <div className="contact-details">
            <div>
              <small>BUSINESS CONTACT</small>
              <strong>Niyas M</strong>
              <strong>Wayanad, Kerala, India</strong>
            </div>
            <div>
              <small>PHONE / WHATSAPP</small>
              <strong>
                <a href={`tel:+${WHATSAPP_NUMBER}`}>+91 80894 78135</a>
              </strong>
            </div>
            <div>
              <small>EMAIL</small>
              <strong>
                <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
              </strong>
            </div>
            <div>
              <small>BUSINESS ENQUIRIES</small>
              <strong>International buyers and importers</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleEnquirySubmit}>
          <div className="form-row">
            <label className="form-field">
              <span>Your name *</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label className="form-field">
              <span>Company name</span>
              <input name="company" autoComplete="organization" />
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Business email *</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label className="form-field">
              <span>WhatsApp number</span>
              <input name="whatsapp" type="tel" autoComplete="tel" />
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Country *</span>
              <input name="country" autoComplete="country-name" required />
            </label>
            <label className="form-field">
              <span>Product category *</span>
              <select
                name="category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                required
              >
                <option>Spices</option>
                <option>Fresh Vegetables</option>
                <option>Fresh Fruits</option>
                <option>Specific requirement</option>
              </select>
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Product / specification *</span>
              <input
                name="product"
                placeholder="Example: turmeric fingers, export grade"
                required
              />
            </label>
            <label className="form-field">
              <span>Quantity *</span>
              <input name="quantity" placeholder="Example: 1,000 kg" required />
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Destination port *</span>
              <input
                name="destinationPort"
                placeholder="Example: Jebel Ali, UAE"
                required
              />
            </label>
            <label className="form-field">
              <span>Packing preference</span>
              <input name="packing" placeholder="Example: 25 kg bags" />
            </label>
          </div>

          <label className="form-field">
            <span>Required timeline</span>
            <input name="timeline" placeholder="Example: shipment within 3 weeks" />
          </label>

          <label className="form-field">
            <span>Message</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Anything else we should know about grade, quality, documents or delivery?"
            />
          </label>

          <button type="submit">
            Send enquiry via WhatsApp <span aria-hidden="true">→</span>
          </button>

          {enquiryOpened ? (
            <p className="form-status" role="status">
              WhatsApp should now be open with your enquiry. Please review it
              and press send there to complete your enquiry.
            </p>
          ) : null}

          <small>
            This website does not store your form details. The form opens
            WhatsApp so you can review and send the enquiry yourself. You can
            also email us at{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.
          </small>
        </form>
      </section>

      <section className="global-globe-section market-section">
        <div className="global-globe-heading">
          <span>ZOWEXO GLOBAL</span>
          <h2>
            Based in Wayanad.
            <br />
            <strong>Open to international enquiries.</strong>
          </h2>
          <p>
            We focus on clear specifications, honest availability checks and
            written quotations for vegetables, fruits and spices sourced across
            India.
          </p>
        </div>

        <div className="global-globe-regions" aria-label="Business location">
          <span>WAYANAD</span>
          <i aria-hidden="true">•</i>
          <span>KERALA</span>
          <i aria-hidden="true">•</i>
          <span>INDIA</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-column footer-company">
          <div className="footer-logo-wrap">
            <Image
              src="/NEWLOGO.PNG"
              alt="Zowexo Global"
              width={180}
              height={180}
              className="footer-logo"
            />
          </div>
          <p>Merchant exporter of vegetables, fruits and spices.</p>
          <p className="footer-description">
            Based in Wayanad, Kerala, India. GST and MSME registered.
          </p>
        </div>

        <nav className="footer-column" aria-label="Footer navigation">
          <h3>Explore</h3>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#process">How We Work</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-column">
          <h3>Reach Us</h3>
          <p>Wayanad, Kerala, India</p>
          <p>
            <a href={`tel:+${WHATSAPP_NUMBER}`}>+91 80894 78135</a>
          </p>
          <p>
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
          </p>

          <div className="social-links">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://instagram.com/zowexo_global"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} Zowexo Global. All rights reserved.
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello Zowexo Global, I would like to enquire about an export order.",
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Zowexo Global on WhatsApp"
      >
        WhatsApp
      </a>
    </main>
  );
}
