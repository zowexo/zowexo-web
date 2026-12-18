import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProducts, getProduct } from "../product-data";

const WHATSAPP_NUMBER = "918089478135";
const BUSINESS_EMAIL = "zowexoglobal@gmail.com";

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {};
  }

  const title = `${product.name} Exporter in India | Zowexo Global`;
  const description = `Source ${product.name.toLowerCase()} from India with Zowexo Global, a merchant exporter based in Wayanad, Kerala. Confirm grade, packing, quantity and destination port for a quotation.`;
  const url = `https://www.zowexoglobal.com/products/${product.slug}/`;

  return {
    title,
    description,
    keywords: [
      product.keyword,
      `${product.name.toLowerCase()} supplier India`,
      `bulk ${product.name.toLowerCase()} export`,
      `${product.category.toLowerCase()} exporter India`,
      "Zowexo Global",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Zowexo Global",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/global-trade.PNG",
          width: 1672,
          height: 941,
          alt: `${product.name} exporter in India — Zowexo Global`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/global-trade.PNG"],
    },
  };
}

export default async function SpiceProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const pageUrl = `https://www.zowexoglobal.com/products/${product.slug}/`;
  const whatsappMessage = `Hello Zowexo Global, I would like a quotation for ${product.name}. Quantity: . Destination port: . Packing preference: .`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;
  const relatedProducts = [
    ...allProducts.filter(
      (item) => item.category === product.category && item.slug !== product.slug,
    ),
    ...allProducts.filter((item) => item.category !== product.category),
  ].slice(0, 4);

  return (
    <main className="product-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Product",
              name: `${product.name} from India`,
              description: product.intro,
              url: pageUrl,
              brand: { "@type": "Brand", name: "Zowexo Global" },
              manufacturer: {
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
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: product.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.zowexoglobal.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: product.category,
                  item: "https://www.zowexoglobal.com/#products",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: product.name,
                  item: pageUrl,
                },
              ],
            },
          ]),
        }}
      />

      <header className="product-header">
        <Link href="/" aria-label="Zowexo Global home">
          <Image
            src="/NEWLOGO1.PNG"
            alt="Zowexo Global"
            width={150}
            height={56}
            priority
            className="product-logo"
          />
        </Link>
        <nav aria-label="Product page navigation">
          <Link href="/#about">About</Link>
          <Link href="/#products">Products</Link>
          <Link href="/#process">How We Work</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <a href={whatsappUrl} className="product-header-cta">
          Request a Quote
        </a>
      </header>

      <section className="product-hero">
        <div className="product-hero-content">
          <p className="product-breadcrumb">
            <Link href="/">Home</Link> / <Link href="/#products">{product.category}</Link> /{" "}
            {product.name}
          </p>
          <p className="product-eyebrow">MERCHANT EXPORTER · INDIA</p>
          <h1>{product.name} exporter in India</h1>
          <p>{product.intro}</p>
          <div className="product-actions">
            <a href={whatsappUrl} className="primary-button">
              Enquire on WhatsApp <span aria-hidden="true">→</span>
            </a>
            <a
              href={`mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
                `${product.name} export enquiry`,
              )}`}
              className="secondary-button"
            >
              Email your requirement
            </a>
          </div>
          <div className="product-trust">
            <span>Based in Wayanad, Kerala</span>
            <span>Sourcing across India</span>
            <span>Specifications confirmed before dispatch</span>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="product-section-heading">
          <p className="section-label dark">SPECIFICATIONS</p>
          <h2>
            What we confirm for <span>{product.name.toLowerCase()} orders</span>
          </h2>
        </div>
        <div className="product-detail-grid">
          <article>
            <h3>Product specification</h3>
            <ul>
              {product.specifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Packing options</h3>
            <ul>
              {product.packing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Buyer notes</h3>
            <ul>
              {product.buyerNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="product-process">
        <p className="section-label">HOW TO ORDER</p>
        <h2>Simple process. Clear communication.</h2>
        <div className="product-process-grid">
          <article>
            <strong>01</strong>
            <h3>Send your requirement</h3>
            <p>Share grade, quantity, packing preference and destination port.</p>
          </article>
          <article>
            <strong>02</strong>
            <h3>We check availability</h3>
            <p>We confirm suitable lots, specifications and current pricing.</p>
          </article>
          <article>
            <strong>03</strong>
            <h3>Confirm in writing</h3>
            <p>Quotation, packing, timeline and payment terms are agreed first.</p>
          </article>
          <article>
            <strong>04</strong>
            <h3>Pack and export</h3>
            <p>Documentation and shipment are coordinated to your destination.</p>
          </article>
        </div>
      </section>

      <section className="product-section product-faq">
        <div className="product-section-heading">
          <p className="section-label dark">FREQUENTLY ASKED QUESTIONS</p>
          <h2>
            {product.name} export <span>questions</span>
          </h2>
        </div>
        <div className="faq-list">
          {product.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="product-related">
        <p className="section-label dark">MORE PRODUCTS</p>
        <h2>Explore other products</h2>
        <div className="related-links">
          {relatedProducts.map((item) => (
            <Link key={item.slug} href={`/products/${item.slug}/`}>
              {item.name} exporter in India <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="product-cta">
        <p className="section-label">REQUEST A QUOTATION</p>
        <h2>Looking for {product.name.toLowerCase()} from India?</h2>
        <p>
          Send your specification, quantity, packing preference and destination
          port. We will check availability and reply with the next steps.
        </p>
        <a href={whatsappUrl} className="primary-button light">
          Chat on WhatsApp <span aria-hidden="true">→</span>
        </a>
      </section>

      <footer className="product-footer">
        <span>© {new Date().getFullYear()} Zowexo Global</span>
        <span>Wayanad, Kerala, India</span>
        <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        <a href={`tel:+${WHATSAPP_NUMBER}`}>+91 80894 78135</a>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Zowexo Global about ${product.name} on WhatsApp`}
      >
        WhatsApp
      </a>
    </main>
  );
}
