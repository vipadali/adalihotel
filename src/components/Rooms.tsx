// src/components/Rooms.tsx
import { site } from "../content/site";

export default function Rooms() {
  const { heading, cards } = site.rooms;

  return (
    <section id="rooms" style={{ padding: "56px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36, marginBottom: 24 }}>
          {heading}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          {cards.map((r) => {
            const [line1, line2] = r.ctaLabel.split("\n");

            return (
              <article
                key={r.title}
                style={{
                  border: "1px solid #eee",
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "4/3",
                    background: "#f3f3f3",
                  }}
                >
                  <img
                    src={r.imageSrc}
                    alt={r.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div style={{ padding: 16 }}>
                  <h3 style={{ fontSize: 20, margin: "6px 0 10px" }}>
                    {r.title}
                  </h3>

                  <p
                    style={{
                      lineHeight: 1.6,
                      margin: "0 0 14px",
                      color: "#333",
                    }}
                  >
                    {r.description}
                  </p>

                  <a
                    href={r.ctaHref}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-block",
                      textDecoration: "none",
                      padding: "10px 14px",
                      borderRadius: 10,
                      background: "#0ea5e9",
                      color: "white",
                      fontWeight: 700,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {line1}
                    {line2 ? (
                      <>
                        <br />
                        {line2}
                      </>
                    ) : null}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}