import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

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
          padding: "64px",
          background:
            "linear-gradient(135deg, #F5F8F4 0%, #ECEBFA 60%, #E2F6EF 100%)",
          color: "#29283C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "18px 10px 18px 12px",
                background: "#29283C",
                color: "#F5F8F4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              {profile.initials}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 600 }}>
              {profile.fullName}
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.68)",
              border: "1px solid rgba(133,133,245,0.28)",
              fontSize: "18px",
              color: "#777B91",
            }}
          >
            {profile.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Building Digital Experiences Beyond The Ordinary.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#777B91",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            {profile.introduction}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(133,133,245,0.24)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#777B91",
          }}
        >
          <span>{profile.profession}</span>
          <span style={{ color: "#8585F5", fontWeight: 600 }}>
            Full-Stack · Design Systems · Clean Engineering
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

