import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dapur Tumpeng Sari",
    short_name: "TumpengSari",
    description:
      "Katalog digital katering bento box, nasi kotak, tumpeng mini, tumpeng event, dan snack box halal siap antar.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffbf5",
    theme_color: "#b45309",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
