import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          color: "#ededed",
          fontSize: 64,
          fontWeight: 600,
        }}
      >
        Nicholas Pinto
      </div>
    ),
    size,
  );
}
