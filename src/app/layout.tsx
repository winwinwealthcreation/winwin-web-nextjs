import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/layout/SiteShell";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_TITLE,
  SITE_URL,
  siteOpenGraph,
} from "@/lib/site-metadata";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-prompt",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | WinWin Wealth",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Scale Up With Win",
    "ที่ปรึกษาการเงินธุรกิจ",
    "ที่ปรึกษาการเงิน SME",
    "วางแผนการเงินธุรกิจ",
    "ขอสินเชื่อธุรกิจ",
    "ยื่นกู้ธนาคารให้ผ่าน",
    "สินเชื่อ SME",
    "โครงสร้างการเงินธุรกิจ",
    "สร้างธุรกิจไม่ใช้เงินตัวเอง",
    "คอร์สการเงินธุรกิจ",
    "WinWin Consult",
    "วิน วิน เวลธ์",
    "วิน กวินทร์รัศม์",
  ],
  metadataBase: new URL(SITE_URL),
  // canonical + og:url อยู่ใน app/page.tsx — ถ้าใส่ตรงนี้ทุกหน้าย่อยจะชี้กลับหน้าแรก
  openGraph: siteOpenGraph,
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE],
  },
  icons: {
    icon: "/favicon.png",
  },
};

// Structured data (schema.org) — ให้ Google/AI เข้าใจแบรนด์เป็น entity ที่ชัดเจน
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "WinWin Consult",
      legalName: "บริษัท วิน วิน เวลธ์ ครีเอชั่น จำกัด",
      url: SITE_URL,
      logo: `${SITE_URL}/images/winwinlogo.webp`,
      description:
        "ที่ปรึกษาการเงินธุรกิจสำหรับเจ้าของกิจการ SME — วางโครงสร้างการเงิน ยื่นขอสินเชื่อธนาคาร และสร้างธุรกิจโดยไม่ใช้เงินตัวเอง",
      founder: { "@id": `${SITE_URL}/#founder` },
      sameAs: [
        "https://www.facebook.com/consultantwinwin",
        "https://www.instagram.com/winwin_consult/",
        "https://www.tiktok.com/@winwin_business",
        "https://youtube.com/@Winwin_consult",
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "วิน กวินทร์รัศม์ นิธิกรภาคย์",
      jobTitle: "ที่ปรึกษาการเงินธุรกิจ / ออกแบบโครงสร้างการเงิน",
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "th-TH",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={prompt.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem("lms-theme")||"light";document.documentElement.setAttribute("data-theme",t)})()` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-black text-gray-50 font-sans antialiased overflow-x-hidden">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
