export interface NavLink {
  label: string;
  href: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
}

export interface ProjectInquiry {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  serviceType: string;
  budgetRange: string;
  timeline: string;
  message: string;
}
