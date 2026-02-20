// src/components/Pricing.tsx
type PriceCard = {
  title: string;
  price: number;
  period: string;
  bullets: string[];
};

function Card({ c }: { c: PriceCard }) {
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 14,
        padding: 18,
        background: "#fff",
      }}
    >
      <h3 style={{ margin: 0, fontSize: 20 }}>{c.title}</h3>

      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 10 }}>
        <span style={{ fontSize: 28, fontWeight: 800 }}>€</span>
        <span style={{ fontSize: 40, fontWeight: 900 }}>{c.price}</span>
      </div>

      <div style={{ marginTop: 6, color: "#444" }}>{c.period}</div>

      <ul style={{ marginTop: 14, paddingLeft: 18, lineHeight: 1.8 }}>
        {c.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing() {
  const single: PriceCard[] = [
    { title: "Lüks", price: 45, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "Kişi Başı", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
    { title: "Ekonomik", price: 40, period: "1 Günlük", bullets: ["Kahvaltı Hariç", "Kişi Başı", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"] },
    { title: "Standart", price: 42, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "Kişi Başı", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
  ];

  const double: PriceCard[] = [
    { title: "Lüks", price: 56, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "2 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
    { title: "Ekonomik", price: 48, period: "1 Günlük", bullets: ["Kahvaltı Hariç", "2 Kişi Toplam", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"] },
    { title: "Standart", price: 50, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "2 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
  ];

  const triple: PriceCard[] = [
    { title: "Lüks", price: 75, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "3 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
    { title: "Ekonomik", price: 68, period: "1 Günlük", bullets: ["Kahvaltı Hariç", "3 Kişi Toplam", "Kahvaltı Kişi Başı 100 TL", "Otopark Günlük 50 TL"] },
    { title: "Standart", price: 70, period: "1 Günlük", bullets: ["Kahvaltı Dahil", "3 Kişi Toplam", "Ücretsiz Wifi", "Ücretsiz Otopark"] },
  ];

  const Section = ({ title, cards }: { title: string; cards: PriceCard[] }) => (
    <div style={{ marginTop: 26 }}>
      <h3 style={{ textAlign: "center", fontSize: 22, marginBottom: 14 }}>{title}</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 18,
        }}
      >
        {cards.map((c) => (
          <Card key={c.title + c.price} c={c} />
        ))}
      </div>
    </div>
  );

  return (
    <section id="pricing" style={{ padding: "56px 0", background: "#fafafa" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36, marginBottom: 6 }}>Oda Fiyatlarımız</h2>
        <Section title="Tek Kişilik Odalarımız" cards={single} />
        <Section title="Çift Kişilik Odalarımız" cards={double} />
        <Section title="Üç Kişilik Odalarımız" cards={triple} />
      </div>
    </section>
  );
}