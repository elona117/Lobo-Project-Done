export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
  detailedDescription?: string;
  benefits?: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  sector: string;
  image: string;
  challenge: string;
  approach: string;
  result: string;
  quote?: {
    text: string;
    author: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  company: string;
}
