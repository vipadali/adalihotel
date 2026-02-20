// src/content/site.ts

export type RoomCard = {
  title: string;
  imageSrc: string;
  description: string;
  ctaLabel: string; // buton üzerinde görünen metin (çok satırlı istersen \n kullan)
  ctaHref: string;  // whatsapp linki
};

export type PriceCard = {
  tier: "Lüks" | "Ekonomik" | "Standart";
  priceEuro: number;
  periodLabel: string; // "1 Günlük"
  bullets: string[];
};

export type PriceSection = {
  title: string; // "Tek Kişilik Odalarımız" vs
  cards: PriceCard[];
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export const site = {
  brand: "AdaLı Hotel & Suites",

  nav: [
    { label: "Odalar", href: "#rooms" },
    { label: "Fiyatlar", href: "#pricing" },
    { label: "Galeri", href: "#gallery" },
    { label: "İletişim", href: "#contact" },
  ],

  rooms: {
    heading: "Triple Odalarımız",
    cards: [
      {
        title: "Lüks Triple Oda",
        imageSrc: "/images/background1-h_lid46ppi.jpg",
        description:
          "Özel Tasarımı olan 1+0 bu odamızda King size yatak ve tek kişilik yatak ile 3 kişiye kadar misafir ağırlayabiliyoruz. Üç kişiye özel kullanımı da olan bu odamızda TV, Uydu Sistemi, İnternet, Kettle, Mini Buzdolabı, saç kurutma makinesi gibi temel ihtiyaçlarınızı karşılayacak herşey bulunmaktadır. Ayrıca tek kullanımlık terlik, kahve, çay, su, duş jeli, şampuan da kullanımınıza hazırdır.",
        ctaLabel: "Üç Kişi İçin Toplam 75 €\nKahvaltı Dahil",
        ctaHref:
          "https://wa.me/905305221621/?text=Web+Sitenizde+L%C3%BCks+Triple+Oda.+%C3%9C%C3%A7+Ki%C5%9Fi+%C4%B0%C3%A7in+Kahvalt%C4%B1+Dahil+Toplam+75+EURO+yaz%C4%B1yor.+%C3%9C%C3%A7+ki%C5%9Fi+i%C3%A7in+yeriniz+mevcut+mu+detayl%C4%B1+bilgi+alabilir+miyim+%3F",
      },
      {
        title: "Standart Triple Oda",
        imageSrc: "/images/background5-h_krwd0fkq.jpg",
        description:
          "1+0 bu odamızda King size yatak ve tek kişilik yatak ile 3 kişiye kadar misafir ağırlayabiliyoruz. Üç kişiye özel kullanımı da olan bu odamızda TV, Uydu Sistemi, İnternet, Kettle, Mini Buzdolabı, saç kurutma makinesi gibi temel ihtiyaçlarınızı karşılayacak herşey bulunmaktadır. Ayrıca tek kullanımlık terlik, kahve, çay, su, duş jeli, şampuan da kullanımınıza hazırdır.",
        ctaLabel: "Üç Kişi İçin Toplam 70 €\nKahvaltı Dahil",
        ctaHref:
          "https://wa.me/905305221621/?text=Web+Sitenizde+Standart+Triple+Oda.+%C3%9C%C3%A7+Ki%C5%9Fi+%C4%B0%C3%A7in+Kahvalt%C4%B1+Hari%C3%A7+Toplam+70+EURO+yaz%C4%B1yor.+%C3%9C%C3%A7+ki%C5%9Fi+i%C3%A7in+yeriniz+mevcut+mu+detayl%C4%B1+bilgi+alabilir+miyim+%3F",
      },
      {
        title: "Ekonomik Triple Oda",
        imageSrc: "/images/background6-h_krwd3lem.jpg",
        description:
          "3 Tek Kişi için Özel olarak tasarlanmış 1+0 bu odamızda King size yatak ve tek kişilik yatak ile 3 kişiye kadar misafir ağırlayabiliyoruz. Üç kişiye özel kullanımı da olan bu odamızda TV, Uydu Sistemi, İnternet, Kettle, Mini Buzdolabı, saç kurutma makinesi gibi temel ihtiyaçlarınızı karşılayacak herşey bulunmaktadır. Ayrıca tek kullanımlık terlik, kahve, çay, su, duş jeli, şampuan da kullanımınıza hazırdır.",
        ctaLabel: "Üç Kişi İçin Toplam 68 €\nKahvaltı Hariç",
        ctaHref:
          "https://wa.me/905305221621/?text=Web+Sitenizde+Ekonomik+Triple+Oda.+%C3%9C%C3%A7+Ki%C5%9Fi+%C4%B0%C3%A7in+Kahvalt%C4%B1+Hari%C3%A7+Toplam+68+EURO+yaz%C4%B1yor.+%C3%9C%CE%B3+ki%C5%9Fi+i%C3%A7in+yeriniz+mevcut+mu+detayl%C4%B1+bilgi+alabilir+miyim+%3F",
      },
    ] satisfies RoomCard[],
  },

  pricing: {
    heading: "Oda Fiyatlarımız",
    sections: [
      {
        title: "Tek Kişilik Odalarımız",
        cards: [
          {
            tier: "Lüks",
            priceEuro: 45,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "Kişi Başı", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
          {
            tier: "Ekonomik",
            priceEuro: 40,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Hariç", "Kişi Başı", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"],
          },
          {
            tier: "Standart",
            priceEuro: 42,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "Kişi Başı", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
        ],
      },
      {
        title: "Çift Kişilik Odalarımız",
        cards: [
          {
            tier: "Lüks",
            priceEuro: 56,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "2 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
          {
            tier: "Ekonomik",
            priceEuro: 48,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Hariç", "2 Kişi Toplam", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"],
          },
          {
            tier: "Standart",
            priceEuro: 50,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "2 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
        ],
      },
      {
        title: "Üç Kişilik Odalarımız",
        cards: [
          {
            tier: "Lüks",
            priceEuro: 75,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "3 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
          {
            tier: "Ekonomik",
            priceEuro: 68,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Hariç", "3 Kişi Toplam", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"],
          },
          {
            tier: "Standart",
            priceEuro: 70,
            periodLabel: "1 Günlük",
            bullets: ["Kahvaltı Dahil", "3 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"],
          },
        ],
      },
    ] satisfies PriceSection[],
  },

  gallery: {
    heading: "Hotelimizden Kareler",
    images: [
      { src: "/images/background5-h_krwa9pzw.jpg", alt: "Oda görseli" },
      { src: "/images/background1-h_lid4cmxe.jpg", alt: "Oda görseli" },
      { src: "/images/background5-h_krwczl44.jpg", alt: "Oda görseli" },
      { src: "/images/background6-h_krwd33l4.jpg", alt: "Oda görseli" },
      { src: "/images/gallery06-h_lid4dono-490x327.jpg", alt: "Galeri görseli" },
      { src: "/images/gallery06-h_krwdmndz-490x327.jpg", alt: "Galeri görseli" },
      { src: "/images/ge43fa984d41da40f1ad59a34ddd7-h_krwa0dtj.jpg", alt: "Otel görseli" },
      { src: "/images/04-h_kqkxxf93.jpg", alt: "Otel görseli" },
      { src: "/images/04-h_kqkxwyo3.jpg", alt: "Otel görseli" },
    ] satisfies GalleryImage[],
  },

  contact: {
    heading: "Rezervasyon İçin",
    phoneDisplay: "+90 530 522 1621",
    phoneHref: "tel:+905305221621",
    whatsappHref: "https://wa.me/905305221621",
    address: "Uluyol Mah Kıbrıs Şehitleri Cad No:87, 16220 Osmangazi/Bursa",
    email: "adalihotelsuites@gmail.com",
    mapEmbedSrc:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDlqUgrubRDixmu6OnRsHrqa1XpJBGnlKQ&q=Adalı%20Hotel%20Suites%20Bursa",
    socials: {
      youtube: "https://www.youtube.com/channel/UCPbtl1R-GuYsE0tEPPG3tPw",
      facebook: "https://www.facebook.com/adalihotelsuites",
      instagram: "https://www.instagram.com/adali_hotel_suites/",
      // Bu link HTML'de bozuk görünüyor: "https://twitter.com/8bsitehttps://..."
      // Şimdilik kapalı bırakıyorum:
      twitter: null as null | string,
    },
  },

  footer: {
    copyrightYear: 2021,
    links: [
      { label: "Hakkımızda", href: "#about" },
      { label: "Hizmetler", href: "#services" },
      { label: "Odalar", href: "#rooms" },
      { label: "Fiyatlar", href: "#pricing" },
    ],
  },
} as const;