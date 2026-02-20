export default function Footer() {
  return (
    <footer style={{ padding: "28px 0", background: "#070b14", color: "white" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          gap: 14,
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div style={{ opacity: 0.85 }}>© 2021 AdaLı Hotel & Suites</div>

        <nav style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a style={{ color: "white", opacity: 0.85, textDecoration: "none" }} href="#rooms">Odalar</a>
          <a style={{ color: "white", opacity: 0.85, textDecoration: "none" }} href="#pricing">Fiyatlar</a>
          <a style={{ color: "white", opacity: 0.85, textDecoration: "none" }} href="#gallery">Galeri</a>
          <a style={{ color: "white", opacity: 0.85, textDecoration: "none" }} href="#contact">İletişim</a>
        </nav>
      </div>
    </footer>
  );
}