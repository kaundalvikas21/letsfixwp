import { ImageResponse } from "next/og";
import { RasterMonogram, V4 } from "@/lib/brand-raster";

// The dark tile keeps the white stroke visible in light browser tabs.
// Regenerate src/app/favicon.ico from this route when the artwork changes.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: V4.bg, borderRadius: 7 }}>
        <RasterMonogram width={26} />
      </div>
    ),
    size,
  );
}
