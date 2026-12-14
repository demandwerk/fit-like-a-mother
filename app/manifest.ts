import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fit Like a Mother",
    short_name: "FLAM",
    description: "Pelvic floor routine, before every workout.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#3d7c7d",
    theme_color: "#3d7c7d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
