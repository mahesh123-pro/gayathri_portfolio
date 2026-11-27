import { ImageResponse } from "next/og";
export const alt = "Adivi Gayathri — Tech Lead & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#FAF9F6",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 72,
        color: "#14213D",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
        <span>ag.</span>
        <span>HYDERABAD, INDIA</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 80 }}>
        <span style={{ fontSize: 88, fontWeight: 700, letterSpacing: -5 }}>Adivi Gayathri.</span>
        <span style={{ fontSize: 32, marginTop: 24, maxWidth: 850 }}>
          Building meaningful digital experiences, from idea to production.
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 20, color: "#7565C9", marginTop: 56 }}>
        Tech Lead · Full-Stack Developer · AWS Certified
      </div>
    </div>,
    size,
  );
}
