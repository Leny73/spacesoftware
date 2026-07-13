export interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  awards?: string[];
  description: string;
  features: string[];
  metrics?: string[];
  techStack: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  specifications: { label: string; value: string }[];
}

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  serviceInterest: string;
  timestamp: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  company: string;
  message: string;
  serviceInterest: string;
}
