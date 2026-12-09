import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#181521",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 40 40" fill="none">
          <path d="M20 38.5C13.4 33 6.5 25.4 6.5 16.4a13.5 13.5 0 0 1 27 0C33.5 25.4 26.6 33 20 38.5Z" fill="#FF5B3B" />
          <ellipse cx="20" cy="16.4" rx="9.6" ry="4.4" stroke="#FFF5EA" strokeWidth="2.1" />
          <circle cx="20" cy="16.4" r="3.1" fill="#FFF5EA" />
          <circle cx="28.4" cy="14.6" r="1.9" fill="#FFC53D" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
