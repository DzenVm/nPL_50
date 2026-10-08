import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vuznexalqi.online";
  return ["", "/o-grze", "/prywatnosc", "/cookies", "/regulamin"].map((path) => ({ url: `${base}${path}`, changeFrequency: path ? "yearly" : "monthly", priority: path ? 0.4 : 1 }));
}
