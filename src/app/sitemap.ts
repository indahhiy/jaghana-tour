import { MetadataRoute } from "next";
import { tourRoutes } from "@/data/tourRoutes";
import { heritageStories } from "@/data/heritageStories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jaghanatour.com";
  const locales = ["id", "en"];
  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Homepages
  sitemapEntries.push({
    url: `${baseUrl}/id`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0,
    alternates: {
      languages: {
        id: `${baseUrl}/id`,
        en: `${baseUrl}/en`,
      },
    },
  });

  sitemapEntries.push({
    url: `${baseUrl}/en`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        id: `${baseUrl}/id`,
        en: `${baseUrl}/en`,
      },
    },
  });

  // Tour routes
  tourRoutes.forEach((route) => {
    locales.forEach((locale) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/routes/${route.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: {
            id: `${baseUrl}/id/routes/${route.slug}`,
            en: `${baseUrl}/en/routes/${route.slug}`,
          },
        },
      });
    });
  });

  // Heritage stories
  heritageStories.forEach((story) => {
    locales.forEach((locale) => {
      const currentSlug = story.slug[locale as keyof typeof story.slug];
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/heritage/${currentSlug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            id: `${baseUrl}/id/heritage/${story.slug.id}`,
            en: `${baseUrl}/en/heritage/${story.slug.en}`,
          },
        },
      });
    });
  });

  return sitemapEntries;
}
