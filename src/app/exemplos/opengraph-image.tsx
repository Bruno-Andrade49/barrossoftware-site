import { ImageResponse } from "next/og";

export const alt = "Veja funcionando antes de pedir. WhatsApp, caixa e estoque e integrações.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, color: "#9a9a9a" }}>BARROSSOFTWARE · EXEMPLOS</div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 108, fontWeight: 600, lineHeight: 1.02, letterSpacing: -4 }}>
          <span style={{ marginRight: 28 }}>Veja funcionando antes de</span>
          <span style={{ color: "#c8102e" }}>pedir.</span>
        </div>
        <div style={{ fontSize: 28, color: "#bdbdbd" }}>WhatsApp · Caixa e estoque · Integrações</div>
      </div>
    ),
    size,
  );
}
