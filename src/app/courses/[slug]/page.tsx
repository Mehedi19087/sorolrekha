import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/site";
import { CourseLandingClient } from "@/components/CourseLandingClient";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }

  return {
    title: `${course.title.bn} | ${course.title.en}`,
    description: `${course.subtitle.bn} — ${course.description.en}`,
    openGraph: {
      title: `${course.title.bn} — Sorolrekha Academy`,
      description: course.subtitle.bn,
      images: ["/logo.jpg"],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title.en,
    description: course.description.en,
    courseCode: course.code,
    provider: {
      "@type": "EducationalOrganization",
      name: "Sorolrekha Academy",
    },
    offers: {
      "@type": "Offer",
      price: course.price,
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <CourseLandingClient course={course} />
    </>
  );
}
