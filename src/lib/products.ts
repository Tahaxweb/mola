export type Product = {
  slug: string;
  country: string;
  region: string;
  variety: string;
  altitude: string;
  process: string;
  notes: string[];
  tags: ("Meyvemsi" | "Çikolatalı" | "Hafif" | "Tok")[];
  roast: number;
  price: number;
  tone: string;
  blurb: string;
  story: string;
  recipe: { method: string; dose: string; water: string; time: string };
  image: string;
};

export const products: Product[] = [
  {
    slug: "kolombiya-huila",
    country: "Kolombiya",
    region: "Huila",
    variety: "Castillo · Caturra",
    altitude: "1.400 – 1.800 m",
    process: "Yıkanmış",
    notes: ["Çikolata", "Karamel", "Kırmızı Meyve"],
    tags: ["Çikolatalı", "Tok"],
    roast: 3,
    price: 389,
    tone: "#FF5B14",
    blurb: "Dengeli, tatlı ve her güne uyan. Süt ile de, filtre olarak da çok iyi gider.",
    story: "Andlar'ın eteklerindeki küçük aile çiftliklerinden gelir. Hasat elle yapılır, kiraz tek tek seçilir; bu yüzden fincanda temiz bir tatlılık bulursun.",
    recipe: { method: "V60 / Filtre", dose: "15 g kahve", water: "250 ml · 94°C", time: "2:45 dk" },
    image: "/img/g/stone-kolombiya.png",
  },
  {
    slug: "etiyopya-yirgacheffe",
    country: "Etiyopya",
    region: "Yirgacheffe",
    variety: "Heirloom",
    altitude: "1.800 – 2.000 m",
    process: "Yıkanmış",
    notes: ["Bergamot", "Şeftali", "Çiçeksi"],
    tags: ["Meyvemsi", "Hafif"],
    roast: 2,
    price: 429,
    tone: "#FFB21E",
    blurb: "Kahvenin doğduğu topraklardan hafif, parlak ve çay gibi içimli bir fincan.",
    story: "Kahvenin vatanı Etiyopya'da, yüksek rakımlı Yirgacheffe'den. Yerel heirloom çeşitleri çiçeksi ve çay benzeri bir karakter verir.",
    recipe: { method: "V60 / Filtre", dose: "15 g kahve", water: "250 ml · 96°C", time: "3:00 dk" },
    image: "/img/g/stone-etiyopya.png",
  },
  {
    slug: "kenya-nyeri",
    country: "Kenya",
    region: "Nyeri",
    variety: "SL28 · SL34",
    altitude: "1.700 – 1.900 m",
    process: "Yıkanmış",
    notes: ["Frenk Üzümü", "Greyfurt", "Siyah Çay"],
    tags: ["Meyvemsi"],
    roast: 2,
    price: 449,
    tone: "#E8412C",
    blurb: "Canlı asidite, meyvemsi ve cesur. Kahve severlerin gözdesi.",
    story: "Kenya'nın kırmızı volkanik toprağında yetişen SL28 ve SL34, dünyanın en çok aranan çeşitleri arasında. Fincan parlak ve şaşırtıcı derecede meyvemsi.",
    recipe: { method: "Chemex / Filtre", dose: "20 g kahve", water: "320 ml · 95°C", time: "3:30 dk" },
    image: "/img/g/stone-kenya.png",
  },
  {
    slug: "brezilya-cerrado",
    country: "Brezilya",
    region: "Cerrado",
    variety: "Bourbon",
    altitude: "900 – 1.200 m",
    process: "Doğal",
    notes: ["Fındık", "Çikolata", "Karamel"],
    tags: ["Çikolatalı", "Tok"],
    roast: 4,
    price: 349,
    tone: "#7A3E1D",
    blurb: "Yumuşak, tok ve fındıksı. Espresso ve moka potu için ideal.",
    story: "Brezilya'nın geniş Cerrado platosunda güneşte kurutulan doğal işlem kahve. Yoğun gövde ve tatlı fındık notası ile espresso için birebir.",
    recipe: { method: "Espresso", dose: "18 g kahve", water: "36 g çıktı", time: "28 sn" },
    image: "/img/g/stone-brezilya.png",
  },
];

export const grinds = ["Çekirdek", "Filtre", "Espresso", "Moka Potu"] as const;
export type Grind = (typeof grinds)[number];

export const FREE_SHIPPING = 500;
export const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

export const methods = [
  { name: "Filtre", dose: "15 g kahve · 250 ml su · 94°C", time: "2:45 dk", tip: "Önce 30 ml ile çiçeklendir, sonra dairesel dök.", pick: "etiyopya-yirgacheffe" },
  { name: "Espresso", dose: "18 g kahve · 36 g çıktı · 93°C", time: "28 sn", tip: "İnce öğüt, tok bir shot için Brezilya seç.", pick: "brezilya-cerrado" },
  { name: "Moka Potu", dose: "Kahve doldur, bastırma · orta ısı", time: "4 dk", tip: "Kaynamadan ocaktan al, soğuk su ile durdur.", pick: "kolombiya-huila" },
  { name: "Soğuk Demleme", dose: "60 g kahve · 1 L su · buzdolabı", time: "12 saat", tip: "Kaba öğüt. Süzüp buzla servis et.", pick: "kenya-nyeri" },
  { name: "Aeropress", dose: "15 g kahve · 220 ml su · 90°C", time: "1:30 dk", tip: "Ters yöntemle kur, 10 saniye karıştır.", pick: "kolombiya-huila" },
  { name: "French Press", dose: "30 g kahve · 500 ml su · 95°C", time: "4 dk", tip: "Kaba öğüt, 4 dakika bekle, yavaşça bastır.", pick: "brezilya-cerrado" },
] as const;

export const facts = [
  "Kahve aslında bir meyvenin çekirdeği. Kırmızı “kiraz” olgunlaşınca elle toplanır.",
  "Kahve kuşağı ekvatorun iki yanında yer alır; dünyadaki kahvenin çoğu bu dar şeritte yetişir.",
  "Yükseklik arttıkça kiraz yavaş olgunlaşır; bu yüzden yüksek rakımlı kahveler daha parlak ve aromatiktir.",
];
