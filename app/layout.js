import { Tajawal } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { site } from "./siteConfig";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | حلول تغليف عصرية للعلامات التجارية`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.contactName }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/",
    siteName: site.name,
    title: `${site.name} | قائمة أسعار منتجات التغليف ${site.year}`,
    description: site.description,
    images: [{ url: "/images/og.webp", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | قائمة أسعار منتجات التغليف ${site.year}`,
    description: site.description,
    images: [{ url: "/images/og.webp", width: 1200, height: 630, alt: site.name }],
  },
  icons: {
    icon: "/icon.webp",
    shortcut: "/icon.webp",
    apple: "/icon.webp",
  },
  category: "business",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  telephone: site.phone,
  image: `${siteUrl}/images/og.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "المنزلة",
    addressRegion: "محافظة دمياط",
    addressCountry: "EG",
  },
  contactPoint: [
    ...site.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: `+20${phone.number}`,
      contactType: "customer service",
      availableLanguage: ["Arabic"],
    })),
    ...site.whatsapps.map((contact) => ({
      "@type": "ContactPoint",
      telephone: `+20${contact.number}`,
      contactType: "whatsapp",
      availableLanguage: ["Arabic"],
    })),
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.variable} bg-[#f7f4ec] text-[#12352d] antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
