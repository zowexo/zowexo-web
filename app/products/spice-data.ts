export type SpiceProduct = {
  slug: string;
  category: "Spices" | "Fresh Vegetables" | "Fresh Fruits";
  name: string;
  keyword: string;
  intro: string;
  specifications: string[];
  packing: string[];
  buyerNotes: string[];
  faqs: { question: string; answer: string }[];
};

export const spiceProducts: SpiceProduct[] = [
  {
    slug: "black-pepper-exporter-india",
    category: "Spices",
    name: "Black Pepper",
    keyword: "black pepper exporter India",
    intro:
      "Zowexo Global sources black pepper from growers and suppliers across India for international buyers who need clear grade, moisture and packing specifications confirmed before dispatch.",
    specifications: [
      "Whole black pepper, with grade and berry size confirmed by quotation",
      "Moisture, bulk density and cleanliness specifications agreed before dispatch",
      "Steam-treated or other processing options checked against buyer requirements",
      "Availability and minimum order quantity confirmed for each enquiry",
    ],
    packing: [
      "Bulk bags for traders and processors",
      "Cartons or lined bags where required for transit protection",
      "Retail/private-label packing checked on request",
    ],
    buyerNotes: [
      "Share the required grade, quantity and destination port for an accurate quotation.",
      "Laboratory testing or third-party inspection can be discussed before shipment.",
      "Price, packing and timeline are confirmed in writing before dispatch.",
    ],
    faqs: [
      {
        question: "Can you supply black pepper in bulk for export?",
        answer:
          "Yes. Send the grade, quantity, packing preference and destination port, and we will confirm current availability and a quotation.",
      },
      {
        question: "What specifications should a buyer share?",
        answer:
          "Share berry size or grade, moisture limit, bulk density, cleanliness requirements, packing size and any testing or certification needed for your market.",
      },
      {
        question: "Do you offer private-label packing?",
        answer:
          "Private-label options can be checked against your artwork, pack size and order quantity before we quote.",
      },
    ],
  },
  {
    slug: "turmeric-exporter-india",
    category: "Spices",
    name: "Turmeric",
    keyword: "turmeric exporter India",
    intro:
      "Zowexo Global sources turmeric from suppliers across India for spice traders, processors and food businesses that need variety, form and quality specifications agreed clearly before shipment.",
    specifications: [
      "Turmeric fingers or powder, subject to current availability",
      "Variety, colour and curcumin requirements discussed by enquiry",
      "Moisture and cleanliness specifications confirmed before dispatch",
      "Polished or unpolished options checked against buyer requirements",
    ],
    packing: [
      "Bulk bags for wholesale and processing buyers",
      "Lined cartons or bags for moisture protection",
      "Retail/private-label packs checked on request",
    ],
    buyerNotes: [
      "Tell us whether you need fingers or powder, the quantity and destination port.",
      "Share curcumin, colour, moisture or laboratory requirements with your enquiry.",
      "Availability, packing, price and timeline are confirmed in writing before dispatch.",
    ],
    faqs: [
      {
        question: "Do you export turmeric fingers and turmeric powder?",
        answer:
          "Both forms can be checked for current availability. Send your specification and quantity so we can confirm the right option.",
      },
      {
        question: "Can you meet a curcumin specification?",
        answer:
          "Share the curcumin range and testing requirement with your enquiry. We will confirm whether suitable lots are available before quoting.",
      },
      {
        question: "What packing sizes are available?",
        answer:
          "Bulk packing is standard for export enquiries, with lined bags/cartons and private-label options checked by quantity and destination.",
      },
    ],
  },
  {
    slug: "cardamom-exporter-india",
    category: "Spices",
    name: "Cardamom",
    keyword: "cardamom exporter India",
    intro:
      "Zowexo Global sources Indian cardamom for international buyers who need size, colour, aroma and packing requirements checked carefully before an export order is confirmed.",
    specifications: [
      "Green cardamom pods, with size grade confirmed by quotation",
      "Colour, aroma and moisture requirements discussed by enquiry",
      "Whole pods as standard; other forms checked on request",
      "Availability and minimum order quantity confirmed for each lot",
    ],
    packing: [
      "Moisture-protective lined bags or cartons",
      "Bulk packing for traders and processors",
      "Retail/private-label packing checked on request",
    ],
    buyerNotes: [
      "Share the required pod size, quantity and destination port.",
      "Cardamom prices can move with crop and grade, so quotations are confirmed against current lots.",
      "Packing, price and timeline are agreed in writing before dispatch.",
    ],
    faqs: [
      {
        question: "What cardamom grades can you supply?",
        answer:
          "Send the pod size and quality specification you need. We will check current lots and confirm the available grade before quoting.",
      },
      {
        question: "How is cardamom packed for export?",
        answer:
          "Export packing focuses on moisture and aroma protection, using lined bags or cartons suited to the quantity and transit route.",
      },
      {
        question: "Can I request a sample?",
        answer:
          "Sample availability can be discussed with your enquiry, along with grade, quantity and destination details.",
      },
    ],
  },
  {
    slug: "dry-ginger-exporter-india",
    category: "Spices",
    name: "Dry Ginger",
    keyword: "dry ginger exporter India",
    intro:
      "Zowexo Global sources dry ginger from suppliers across India for buyers who need form, cleanliness, moisture and packing specifications confirmed before export dispatch.",
    specifications: [
      "Whole dry ginger as standard; powder or split options checked on request",
      "Size, colour and cleanliness requirements agreed by enquiry",
      "Moisture specification confirmed before dispatch",
      "Availability and minimum order quantity checked for each order",
    ],
    packing: [
      "Bulk bags for traders and processors",
      "Lined bags or cartons where extra transit protection is needed",
      "Retail/private-label packing checked on request",
    ],
    buyerNotes: [
      "Share the form, grade, quantity and destination port for a quotation.",
      "Tell us any laboratory, residue or certification requirements for your market.",
      "Price, packing and timeline are confirmed in writing before dispatch.",
    ],
    faqs: [
      {
        question: "Do you supply whole dry ginger for export?",
        answer:
          "Yes. Send your grade, quantity, packing preference and destination port, and we will confirm availability and price.",
      },
      {
        question: "Can you supply ginger powder?",
        answer:
          "Ginger powder can be checked on request. Share mesh size, quantity and packing requirements with your enquiry.",
      },
      {
        question: "What quality details should I specify?",
        answer:
          "Specify form, size, colour, moisture, cleanliness, packing and any testing or destination-market requirements.",
      },
    ],
  },
  {
    slug: "red-chilli-exporter-india",
    category: "Spices",
    name: "Red Chilli",
    keyword: "red chilli exporter India",
    intro:
      "Zowexo Global sources Indian red chilli for international buyers who need variety, heat level, colour, form and packing requirements confirmed before shipment.",
    specifications: [
      "Whole dry red chilli as standard; powder or crushed options checked on request",
      "Variety, colour and heat-level requirements discussed by enquiry",
      "Moisture, stem and cleanliness specifications agreed before dispatch",
      "Availability and minimum order quantity confirmed for each lot",
    ],
    packing: [
      "Bulk bags or cartons suited to product form and transit route",
      "Moisture-protective lining where required",
      "Retail/private-label packing checked on request",
    ],
    buyerNotes: [
      "Share variety, heat level, form, quantity and destination port.",
      "Tell us any colour value, laboratory or residue requirements for your market.",
      "Availability, packing, price and timeline are confirmed in writing before dispatch.",
    ],
    faqs: [
      {
        question: "Which red chilli varieties can you source?",
        answer:
          "Send the variety or the heat and colour profile you need. We will check current supplier availability before quoting.",
      },
      {
        question: "Do you supply chilli powder as well as whole chilli?",
        answer:
          "Whole dry red chilli is the standard enquiry, and powder or crushed forms can be checked against your specification and quantity.",
      },
      {
        question: "What should I include in an enquiry?",
        answer:
          "Include variety, form, heat level, colour requirement, quantity, packing preference and destination port.",
      },
    ],
  },
];

export function getSpiceProduct(slug: string) {
  return spiceProducts.find((product) => product.slug === slug);
}
