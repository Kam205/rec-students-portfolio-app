export interface PortfolioLink {
  id: string;
  label: string;
  url: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface PortfolioData {
  fullName: string;
  headline: string;
  bio: string;
  email: string;
  links: PortfolioLink[];
  skills: string[];
  projects: PortfolioProject[];
}
