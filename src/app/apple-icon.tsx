import { ImageResponse } from "next/og";
import { RasterMonogram, V4 } from "@/lib/brand-raster";

// The iOS home screen supplies its own rounded corners.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: V4.bg }}>
        <RasterMonogram width={124} />
      </div>
    ),
    size,
  );
}
