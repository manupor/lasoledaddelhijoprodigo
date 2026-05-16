import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ThemesSection from "./components/ThemesSection";
import QuoteSection from "./components/QuoteSection";
import AuthorSection from "./components/AuthorSection";
import ReflectionSection from "./components/ReflectionSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import SectionDivider from "./components/SectionDivider";

export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <SectionDivider label="El Libro" />
      <AboutSection />
      <SectionDivider label="Temas" />
      <ThemesSection />
      <SectionDivider label="Reflexión" />
      <QuoteSection />
      {/* <SectionDivider label="El Autor" />
      <AuthorSection /> */}
      <SectionDivider label="Meditación" />
      <ReflectionSection />
      <SectionDivider label="Obtener" />
      <CTASection />
      <Footer />
    </main>
  );
}
