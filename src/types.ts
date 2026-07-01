export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // name of Lucide icon to display
  basePrice: number;
  deliveryDays: number;
  tags: string[];
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  imagePath: string;
  category: 'saas' | 'ecommerce' | 'lms' | 'all';
  techStack: string[];
  metrics: { label: string; value: string }[];
  timeline: string;
  role: string;
  demoUrl?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  companyName: string;
  companyLogoUrl?: string;
  reviewText: string;
  rating: number; // e.g. 5
  avatarUrl?: string; // or fallback letter-badge
  projectType: string;
  verified: boolean;
  date: string;
}

export interface Profile {
  name: string;
  title: string;
  avatarUrl: string;
  bioIntro: string;
  fullBio: string;
  philosophy: string;
  experienceYears: number;
  completedProjects: number;
  clientSatisfaction: string;
  skills: { category: string; list: string[] }[];
  socials: { github?: string; twitter?: string; linkedin?: string; email?: string };
}

export interface TechPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  description: string;
  iconName: string;
  popular: boolean;
  features: string[];
  highlightedFeature?: string;
  color?: string;
}

export interface TechServiceProvider {
  title: string;
  tagline: string;
  description: string;
  plans: TechPlan[];
}