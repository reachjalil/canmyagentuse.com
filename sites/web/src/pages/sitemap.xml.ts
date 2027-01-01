import type { APIRoute } from "astro";
import {
  SITE,
  absoluteUrl,
  categoryPath,
  featurePath,
  harnessPath,
  newsPath,
  pagePath,
  reportPath,
  specificationPath,
} from "@canmyagentuse/catalog";
import { publishedCollection } from "../lib/collections";
import {
  researchAtlas,
  researchFeaturePath,
  researchSurfacePath,
  researchVendorPath,
} from "../lib/research";
import { xmlResponse } from "../lib/security";

function urlEntry(
  path: string,
  changefreq: "daily" | "weekly" | "monthly",
  lastmod?: Date
) {
  const modified = lastmod
    ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>`
    : "";
  return `  <url><loc>${absoluteUrl(path, SITE.url)}</loc>${modified}<changefreq>${changefreq}</changefreq></url>`;
}

export const GET: APIRoute = async () => {
  const products = await publishedCollection("products");
  const [
    features,
    harnesses,
    specifications,
    categories,
    pages,
    news,
    reports,
  ] = await Promise.all([
    publishedCollection("features"),
    publishedCollection("harnesses"),
    publishedCollection("specifications"),
    publishedCollection("categories"),
    publishedCollection("pages"),
    publishedCollection("news"),
    publishedCollection("reports"),
  ]);

  const latest = (entries: { data: { updated: Date } }[]) =>
    entries.length
      ? new Date(Math.max(...entries.map((e) => e.data.updated.getTime())))
      : undefined;
  const catalogUpdated = latest([
    ...products,
    ...features,
    ...harnesses,
    ...specifications,
  ]);
  const urls = [
    urlEntry("/products", "weekly", latest(products)),
    ...products.map(({ data }) =>
      urlEntry(`/products/${data.slug}`, "weekly", data.updated)
    ),
    urlEntry("/", "daily", catalogUpdated),
    urlEntry("/features", "daily", latest(features)),
    urlEntry("/harnesses", "daily", latest(harnesses)),
    urlEntry("/compare", "weekly"),
    urlEntry("/matrix", "daily", latest(features)),
    urlEntry("/specs", "weekly", latest(specifications)),
    urlEntry("/evidence", "daily", latest(features)),
    urlEntry("/atlas", "daily", new Date(researchAtlas.seed.research_cutoff)),
    urlEntry(
      "/atlas/sources",
      "weekly",
      new Date(researchAtlas.seed.research_cutoff)
    ),
    urlEntry("/coverage", "daily", latest(features)),
    urlEntry("/search", "weekly"),
    urlEntry("/tests", "weekly"),
    urlEntry("/changes", "weekly"),
    urlEntry("/contradictions", "weekly"),
    urlEntry("/contribute", "monthly"),
    urlEntry("/report", "monthly"),
    urlEntry("/provider-marks", "monthly"),
    urlEntry("/press", "monthly"),
    urlEntry("/prompt", "monthly"),
    urlEntry("/news", "daily", latest(news)),
    urlEntry("/reports", "monthly", latest(reports)),
    ...pages.map((page) =>
      urlEntry(pagePath(page.data.slug), "monthly", page.data.updated)
    ),
    ...categories.map((category) =>
      urlEntry(
        categoryPath(category.data.slug),
        "weekly",
        category.data.updated
      )
    ),
    ...news.map((item) =>
      urlEntry(newsPath(item.data.slug), "weekly", item.data.updated)
    ),
    ...reports.map((report) =>
      urlEntry(reportPath(report.data.slug), "monthly", report.data.updated)
    ),
    ...features.map((feature) =>
      urlEntry(featurePath(feature.data.slug), "weekly", feature.data.updated)
    ),
    ...harnesses.map((harness) =>
      urlEntry(harnessPath(harness.data.slug), "weekly", harness.data.updated)
    ),
    ...specifications.map((specification) =>
      urlEntry(
        specificationPath(specification.data.slug),
        "weekly",
        specification.data.updated
      )
    ),
    ...researchAtlas.seed.vendors.map((vendor) =>
      urlEntry(
        researchVendorPath(vendor.vendor_id),
        "weekly",
        new Date(researchAtlas.seed.research_cutoff)
      )
    ),
    ...researchAtlas.seed.surfaces.map((surface) =>
      urlEntry(
        researchSurfacePath(surface.surface_id),
        "weekly",
        new Date(researchAtlas.seed.research_cutoff)
      )
    ),
    ...researchAtlas.seed.features.map((feature) =>
      urlEntry(
        researchFeaturePath(feature.feature_id),
        "weekly",
        new Date(researchAtlas.seed.research_cutoff)
      )
    ),
  ];

  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`
  );
};
