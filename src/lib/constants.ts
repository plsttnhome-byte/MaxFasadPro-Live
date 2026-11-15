export const SITE = {
  name: "MaxFasadPro",
  url: "https://maxfasadpro.com.ua",
  tagline: "Утеплення з Максом",
  foundedYear: 2011,
  yearsExperience: 8,
  projectsCompleted: "200+",
  warrantyYears: 3,
  phoneDisplay: "+38 067 200 05 96",
  phoneHref: "tel:+380672000596",
  viberHref: "viber://chat?number=%2B380672000596",
  telegramHref: "https://t.me/+380672000596",
  instagramHandle: "@utep.lennya.z.maksom",
  instagramHref: "https://instagram.com/utep.lennya.z.maksom",
  tiktokHandle: "@maxfasadpro",
  tiktokHref: "https://www.tiktok.com/@maxfasadpro?_r=1&_t=ZS-98sI66BTezc",
  address: "вул. Якова Зайка, 7, Житомир, 10001",
  addressShort: "Житомир, вул. Якова Зайка, 7",
  serviceArea: "Житомирська область",
  mapCoordinates: { lat: 50.2547, lng: 28.6597 },
} as const;

export const NAV_LINKS = [
  { label: "ПОСЛУГИ", href: "#services" },
  { label: "ЯК ПРАЦЮЄМО", href: "#process" },
  { label: "МАТЕРІАЛИ", href: "#materials" },
  { label: "НАШІ РОБОТИ", href: "#portfolio" },
  { label: "МАГАЗИН", href: "/shop" },
  { label: "КОНТАКТИ", href: "#contact" },
] as const;

export const SHOP_NAV_LINKS = [
  { label: "ПОСЛУГИ", href: "/#services" },
  { label: "КАТАЛОГ", href: "/shop#catalog" },
  { label: "ЯК ПІДІБРАТИ", href: "/shop#guide" },
  { label: "ВИТРАТИ", href: "/shop#coverage" },
  { label: "ПИТАННЯ", href: "/shop#faq" },
  { label: "КОНТАКТИ", href: "/shop#contact" },
] as const;
