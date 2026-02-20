export default function Gallery() {
  const images = [
    "/images/background5-h_krwa9pzw.jpg",
    "/images/background1-h_lid4cmxe.jpg",
    "/images/background5-h_krwczl44.jpg",
    "/images/background6-h_krwd33l4.jpg",
    "/images/gallery06-h_lid4dono-490x327.jpg",
    "/images/gallery06-h_krwdmndz-490x327.jpg",
    "/images/ge43fa984d41da40f1ad59a34ddd7-h_krwa0dtj.jpg",
    "/images/04-h_kqkxxf93.jpg",
    "/images/04-h_kqkxwyo3.jpg",
  ];

  return (
    <section id="gallery" style={{ padding: "56px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36, marginBottom: 18 }}>
          Hotelimizden Kareler
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {images.map((src) => (
            <div
              key={src}
              style={{
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid #eee",
                background: "#f3f3f3",
                aspectRatio: "4/3",
              }}
            >
              <img
                src={src}
                alt="AdaLı Hotel & Suites"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}