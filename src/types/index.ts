export interface CaseStudyCard {
  company: string;
  tagline: string;
  image: string;
  status: "coming-soon" | "live";
  number: string;
}

export interface ChapterItem {
  text: string;
}

export interface Chapter {
  number: string;
  title: string;
  description: string;
  items: ChapterItem[];
  ctaText: string;
  ctaHref: string;
  bgColor: string;
  videoSrc: string;
}

export interface QuoteData {
  quote: string;
  name: string;
  title: string;
  company: string;
  image: string;
}

export interface PartnerLogo {
  name: string;
  svgPath: string;
  viewBox?: string;
}

export interface StatItem {
  value: string;
  label: string;
}
