import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PartnersBar } from "@/components/PartnersBar";
import { InflectionSection } from "@/components/InflectionSection";
import { AboutSection } from "@/components/AboutSection";
import { QuoteSection } from "@/components/QuoteSection";
import { ChapterSection, toolsChapter, craftChapter, teamsChapter } from "@/components/ChapterSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { EmailSignupSection } from "@/components/EmailSignupSection";
import { MethodologySection } from "@/components/MethodologySection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PartnersBar />
        <InflectionSection />
        <AboutSection />
        <QuoteSection />
        <ChapterSection chapter={toolsChapter} />
        <ChapterSection chapter={craftChapter} />
        <ChapterSection chapter={teamsChapter} />
        <CaseStudiesSection />
        <EmailSignupSection />
        <MethodologySection />
      </main>
      <Footer />
    </>
  );
}
