import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} \u2014 ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#efebe1",
          color: "#131412",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                background: "#2d4eff",
              }}
            >
              <svg width="48" height="48" viewBox="0 0 64 64">
                <path
                  fill="#f8f6f0"
                  fillRule="evenodd"
                  d="M7.5 49 21.5 15h7L42.5 49h-7.2l-3-7.5H17.7l-3 7.5H7.5Zm12.7-14h9.6L25 22.8 20.2 35Z"
                />
                <path d="m50 14-10 36" fill="none" stroke="#ee5b38" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em" }}>Portfolio / 2026</div>
          </div>
          <div style={{ color: "#2d4eff", fontSize: 15, letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Jeddah / Worldwide
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#2d4eff", fontSize: 25, fontWeight: 700, marginBottom: 24 }}>{profile.title}</div>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.84, letterSpacing: "-0.075em" }}>
            {profile.name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(19,20,18,0.22)",
            paddingTop: 24,
            color: "rgba(19,20,18,0.58)",
            fontSize: 20,
          }}
        >
          <div>AI systems, full-stack products, and automation.</div>
          <div style={{ color: "#2d4eff", fontWeight: 700 }}>Building beyond the demo.</div>
        </div>
      </div>
    ),
    size,
  );
}