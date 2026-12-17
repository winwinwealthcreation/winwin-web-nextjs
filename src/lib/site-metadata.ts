// ค่ากลางของ metadata แบรนด์ — ใช้ร่วมกันใน app/layout.tsx (ค่าเริ่มต้นทุกหน้า) และ app/page.tsx (หน้าแรก)
export const SITE_URL = "https://scaleupwithwin.com";
export const SITE_NAME = "Scale Up With Win";
export const SITE_TITLE = "Scale Up With Win | ออกแบบโครงสร้างทางการเงินสำหรับเจ้าของธุรกิจ";
export const SITE_DESCRIPTION =
  "Scale Up With Win ที่ปรึกษาการเงินธุรกิจสำหรับเจ้าของกิจการ SME โดยวิน กวินทร์รัศม์ นิธิกรภาคย์ — วางโครงสร้างการเงิน เตรียมยื่นขอสินเชื่อธนาคาร และขยายธุรกิจอย่างเป็นระบบ";

// ใช้ JPG แทน WebP เพื่อให้ link preview ของแอปแชตรองรับได้กว้างที่สุด
export const SITE_OG_IMAGE = {
  url: "/images/home-hero-kv.jpg",
  width: 2048,
  height: 1257,
  type: "image/jpeg",
  alt: "บรรยากาศคลาสการเงินธุรกิจ Scale Up With Win",
};

export const siteOpenGraph = {
  type: "website" as const,
  locale: "th_TH",
  siteName: SITE_NAME,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  images: [SITE_OG_IMAGE],
};
