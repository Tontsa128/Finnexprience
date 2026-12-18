import type { MetadataRoute } from "next";

const base = "https://finnexprience.vercel.app";
// Spanish is the default locale at the root; Finnish and English are prefixed.
const locales = [
  { code: "es", prefix: "" },
  { code: "fi", prefix: "/fi" },
  { code: "en", prefix: "/en" }
] as const;
const paths = ["", "/experiencias", "/destinos", "/planifica"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(({ prefix }) =>
    paths.map((path) => ({
      url: `${base}${prefix}${path || (prefix ? "" : "/")}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? (prefix === "" ? 1 : 0.9) : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map(({ code, prefix: localePrefix }) => [
            code,
            `${base}${localePrefix}${path || (localePrefix ? "" : "/")}`
          ])
        )
      }
    }))
  );
}
