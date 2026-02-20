export default function Contact() {
  return (
    <section id="contact" style={{ padding: "56px 0", background: "#0b1220", color: "white" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 18,
            alignItems: "start",
          }}
        >
          <div>
            <h2 style={{ fontSize: 44, margin: 0 }}>Rezervasyon İçin</h2>
            <p style={{ marginTop: 10, opacity: 0.9, lineHeight: 1.7 }}>
              Hızlı rezervasyon ve detaylı bilgi için arayın ya da WhatsApp’tan yazın.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
              <a
                href="tel:+905305221621"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "#22c55e",
                  color: "white",
                  fontWeight: 800,
                }}
              >
                +90 530 522 1621
              </a>

              <a
                href="https://wa.me/905305221621"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "#0ea5e9",
                  color: "white",
                  fontWeight: 800,
                }}
              >
                WhatsApp
              </a>
            </div>

            <div style={{ marginTop: 18, lineHeight: 1.9, opacity: 0.9 }}>
              <div><b>Adres:</b> Uluyol Mah Kıbrıs Şehitleri Cad No:87, 16220 Osmangazi/Bursa</div>
              <div><b>E-mail:</b> adalihotelsuites@gmail.com</div>
            </div>
          </div>

          <div
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.12)",
              minHeight: 320,
              background: "rgba(255,255,255,0.06)",
            }}
          >
            <iframe
              title="Adalı Hotel & Suites Harita"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyDlqUgrubRDixmu6OnRsHrqa1XpJBGnlKQ&q=Adalı%20Hotel%20Suites%20Bursa"
              style={{ width: "100%", height: 360, border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}