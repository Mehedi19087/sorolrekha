import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "@/App";
import { COURSES } from "@/data/site";
import { META_PIXEL_ID } from "@/lib/meta-pixel";
import { getPageMetadata, siteUrl } from "@/lib/site-metadata";

export { siteUrl };

export const pages = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  ...COURSES.map((course) => ({
    path: `/courses/${course.slug}`,
    priority: 0.95,
    changeFrequency: "weekly",
  })),
];

export function renderPage(path: string, template: string) {
  const { title, names, properties } = getPageMetadata(path);
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      {Object.entries(names).map(([name, content]) => (
        <meta key={name} name={name} content={content} />
      ))}
      {Object.entries(properties).map(([property, content]) => (
        <meta key={property} property={property} content={content} />
      ))}
    </>,
  );

  const pixel = META_PIXEL_ID
    ? renderToStaticMarkup(
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${encodeURIComponent(META_PIXEL_ID)}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>,
      )
    : "";

  const app = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );

  return template
    .replace("<!--page-head-->", () => head)
    .replace("<!--pixel-noscript-->", () => pixel)
    .replace('id="root"', `id="root" data-prerendered-path="${path}"`)
    .replace("<!--app-html-->", () => app);
}
