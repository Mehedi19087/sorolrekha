import { useParams } from "react-router";
import { getCourseBySlug } from "@/data/site";
import { CourseLandingClient } from "@/components/CourseLandingClient";
import { NotFoundPage } from "./NotFoundPage";

export default function CourseDetailPage() {
  const { slug } = useParams();
  const course = slug ? getCourseBySlug(slug) : undefined;

  if (!course) {
    return <NotFoundPage />;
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
      <CourseLandingClient key={course.slug} course={course} />
    </>
  );
}
