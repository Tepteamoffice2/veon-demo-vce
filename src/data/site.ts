// Facts and contacts of VCE — only from veon/client.json (W-F001…W-F016, company.contacts, socials with status "confirmed").

export const phones = [
  { label: "(098) 169-06-06", tel: "+380981690606" },
  { label: "(050) 307-00-92", tel: "+380503070092" },
  { label: "(093) 170-33-54", tel: "+380931703354" },
  { label: "(056) 790-23-78", tel: "+380567902378" },
] as const;

export const mainPhone = phones[0];
export const viberHref = "viber://add?number=380981690606";
export const email = "info@vce.com.ua";

/** Call centre hours, W-F013. */
export const callCentreHours = [
  { days: "пн–пт", time: "8:00–21:00" },
  { days: "сб–нд", time: "8:00–20:00" },
] as const;

/** Store hours, company.contacts.addresses (same for all three stores). */
export const storeHours = [
  { days: "пн–пт", time: "9:00–18:00" },
  { days: "сб", time: "9:00–17:00" },
  { days: "нд", time: "9:00–15:00" },
] as const;

const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const stores = [
  { street: "Робоча, 172", full: "вул. Робоча, 172, Дніпро", streetAddress: "вул. Робоча, 172", map: mapUrl("вул. Робоча, 172, Дніпро") },
  { street: "Калинова, 37", full: "вул. Калинова, 37, Дніпро", streetAddress: "вул. Калинова, 37", map: mapUrl("вул. Калинова, 37, Дніпро") },
  { street: "Чечелівська, 51", full: "вул. Чечелівська, 51, Дніпро", streetAddress: "вул. Чечелівська, 51", map: mapUrl("вул. Чечелівська, 51, Дніпро") },
] as const;

/** Specialisation 20+ years, W-F004. */
export const brands = ["Opel", "Daewoo", "Chevrolet", "Skoda", "Volkswagen", "Renault"] as const;

/** 10 catalogue categories, company.products_services[1]. */
export const categories = [
  "Запчастини для ТО",
  "Гальмівна система",
  "Двигун та система вихлопу",
  "Підвіска та кермове",
  "Зчеплення та трансмісія",
  "Охолодження та опалення",
  "Електрика та освітлення",
  "Кузов та складові",
  "Олива та автохімія",
  "Аксесуари та інструменти",
] as const;

/** Confirmed socials only (Facebook is "probable" and not shown). */
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/vce.com.ua/" },
  { name: "TikTok", url: "https://www.tiktok.com/@vce.com.ua" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCyrMgpCOfREAeXrSdy3nyVg" },
] as const;

export const anchors = [
  { href: "#vin", label: "Підбір по VIN" },
  { href: "#marky", label: "Марки" },
  { href: "#katalog", label: "Каталог" },
  { href: "#dostavka", label: "Доставка й оплата" },
  { href: "#mahazyny", label: "Магазини" },
  { href: "#kontakty", label: "Контакти" },
] as const;
