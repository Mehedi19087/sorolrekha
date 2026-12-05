import { getCourseBySlug, SITE_CONFIG } from "@/data/site";

export const siteUrl = (
  import.meta.env.VITE_SITE_URL || "https://sorolrekhaacademy.com"
).replace(/\/+$/, "");

const siteName = "Sorolrekha Academy";
const logoUrl = `${siteUrl}/logo.jpg`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteName,
  alternateName: "সরলরেখা একাডেমি",
  url: siteUrl,
  logo: logoUrl,
  foundingDate: SITE_CONFIG.foundedYear,
  description: SITE_CONFIG.tagline.en,
  email: SITE_CONFIG.contact.email,
  telephone: `+${SITE_CONFIG.contact.phoneRaw}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandpur",
    addressCountry: "BD",
  },
  sameAs: [
    SITE_CONFIG.contact.facebookUrl,
    SITE_CONFIG.contact.youtubeUrl,
    SITE_CONFIG.contact.playStoreUrl,
  ],
};

export function getPageMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const slug = /^\/courses\/([^/]+)$/i.exec(path)?.[1];
  const course = slug ? getCourseBySlug(slug) : undefined;
  const notFound = !course && !["/", "/courses", "/about", "/contact"].includes(path.toLowerCase());
  const title = course
    ? `${course.title.bn} | ${course.title.en} | ${siteName}`
    : notFound
      ? `${slug ? "Course Not Found" : "Page Not Found"} | ${siteName}`
      : `${siteName} | জাতীয় বিশ্ববিদ্যালয় অনার্স গণিত কোর্স (১ম–৪র্থ বর্ষ)`;

  const description = course
    ? `${course.subtitle.bn} — ${course.description.en}`
    : "Sorolrekha Academy (সরলরেখা একাডেমি) — National University Honours Mathematics (1st to 4th Year) online courses. Learn Calculus, Real Analysis, Linear Algebra, ODE & Applied Math conceptually.";

  return {
    title,
    names: {
      description,
      keywords: "Sorolrekha Academy, সরলরেখা একাডেমি, National University Honours Mathematics, NU Math Online Course, অনার্স গণিত কোর্স, Real Analysis NU, Calculus 1 NU, Honours Math Suggestion Bangladesh",
      robots: notFound ? "noindex" : "index, follow",
      "twitter:card": "summary_large_image",
      "twitter:title": course ? title : `${siteName} | NU Honours Mathematics`,
      "twitter:description": course
        ? description
        : "National University Honours Mathematics 1st to 4th Year conceptual online courses.",
      "twitter:image": logoUrl,
    },
    properties: {
      "og:type": "website",
      "og:locale": "bn_BD",
      "og:locale:alternate": "en_US",
      "og:url": `${siteUrl}${path === "/" ? "" : path}`,
      "og:site_name": siteName,
      "og:title": course
        ? `${course.title.bn} — ${siteName}`
        : `${siteName} | NU Honours Mathematics (1st–4th Year)`,
      "og:description": course
        ? course.subtitle.bn
        : "অনার্স গণিত বিভাগের ১ম থেকে ৪র্থ বর্ষের শিক্ষার্থীদের বিশ্বস্ত সঙ্গী। কনসেপ্ট বুঝে গণিত শিখুন।",
      "og:image": logoUrl,
      "og:image:width": "720",
      "og:image:height": "720",
      "og:image:alt": "Sorolrekha Academy Official Logo",
    },
  };
}
