import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title =
  "Zowexo Global | Kerala Exporter of Fresh Vegetables, Fruits & Spices from India";
const description =
  "Zowexo Global is a merchant exporter in Wayanad, Kerala, supplying fresh vegetables, fruits and spices from India. Request a quote with product, quantity and destination port.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zowexoglobal.com"),
  title,
  description,
  keywords: [
    "Kerala exporter",
    "fresh vegetables exporter India",
    "fresh fruits exporter India",
    "spices exporter Kerala",
    "merchant exporter Wayanad",
    "Zowexo Global",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "https://www.zowexoglobal.com/",
    siteName: "Zowexo Global",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/global-trade.PNG",
        width: 1672,
        height: 941,
        alt: "Zowexo Global — vegetables, fruits and spices from Kerala, India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/global-trade.PNG"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
