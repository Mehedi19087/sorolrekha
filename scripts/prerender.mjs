import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const dist = resolve("dist");
const cache = resolve("node_modules", ".vite");
await mkdir(cache, { recursive: true });
const outDir = await mkdtemp(join(cache, "prerender-"));

try {
  await build({
    build: {
      ssr: "src/entry-server.tsx",
      outDir,
      copyPublicDir: false,
    },
  });

  const entry = pathToFileURL(join(outDir, "entry-server.js"));
  const { pages, renderPage, siteUrl } = await import(entry.href);
  const template = await readFile(join(dist, "index.html"), "utf8");

  for (const path of [...pages.map((page) => page.path), "/404"]) {
    const file = join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderPage(path, template));
  }

  const urls = pages.map(({ path, priority, changeFrequency }) => {
    const location = `${siteUrl}${path === "/" ? "" : path}`.replaceAll("&", "&amp;");
    return `  <url><loc>${location}</loc><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`;
  });
  await writeFile(
    join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
  await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
} finally {
  await rm(outDir, { recursive: true, force: true });
}
