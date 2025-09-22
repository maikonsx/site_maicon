
export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  challenge: string;
  solution: string;
  gallery: string[];
}

export interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SocialLink {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}
