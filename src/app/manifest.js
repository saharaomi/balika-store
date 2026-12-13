
export default function manifest() {
  return {
    id: "/",
    name: "BALIKA | Elegance in Every Detail",
    short_name: "BALIKA",
    description: "Discover elegance with BALIKA.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#b08d57",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
