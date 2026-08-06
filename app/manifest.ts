import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} \u2014 ${profile.title}`,
    short_name: profile.name,
    description: profile.shortIntro,
    start_url: "/",
    display: "standalone",
    background_color: "#efebe1",
    theme_color: "#2d4eff",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}