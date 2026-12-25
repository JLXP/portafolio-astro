export interface Experience {
  role: string;
  company: string;
  period: string;
  achievement: string;
}

export interface Profile {
  headline: string;
  intro: string;
  about: string;
  technologies: string[];
  experience: Experience[];
}
