import { useEffect } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { MetaPixel } from "@/components/MetaPixel";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import CourseDetailPage from "@/pages/CourseDetailPage";
import CoursesPage from "@/pages/CoursesPage";
import HomePage from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getPageMetadata, organizationJsonLd } from "@/lib/site-metadata";

function NavigationEffects() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const { title, names, properties } = getPageMetadata(pathname);
    document.title = title;

    for (const [attribute, tags] of [["name", names], ["property", properties]] as const) {
      for (const [key, content] of Object.entries(tags)) {
        const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
        const meta = existing ?? document.createElement("meta");
        meta.setAttribute(attribute, key);
        meta.content = content;
        if (!existing) document.head.appendChild(meta);
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigationType]);

  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <NavigationEffects />
      <MetaPixel />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LanguageProvider>
  );
}
