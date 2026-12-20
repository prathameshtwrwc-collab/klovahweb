export const SITE = {
  name: 'KLOVAH',
  url: 'https://www.klovah.in',
  tagline: 'Ideas, Made Real.',
  // Keep in sync with the static tags in index.html
  seoTitle: 'Custom Software, App, Web, ERP & CRM Development | Klovah',
  seoSuffix: 'Klovah — Custom Software & App Development',
  seoDescription: 'Klovah builds custom software, mobile apps, websites, complex web apps, ERP, CRM, SaaS and PaaS for every kind of business. Call +91 89995 90422.',
  description: 'Klovah builds brands, websites, software, ecommerce, data systems and AI-powered business solutions.',
  email: 'klovahindia@gmail.com',
  phone: '+91 89995 90422',
  phoneHref: 'tel:+918999590422',
  location: 'India',
  reach: 'Working Worldwide',
  social: {
    instagram: 'https://instagram.com/klovah.in',
    linkedin: 'https://linkedin.com',
  },
  // Legal copy requires professional legal review before production
  legalLastUpdated: 'January 2025',
} as const;

export const COLORS = {
  ink: '#0b0a09',
  paper: '#f7f0e5',
  vermilion: '#f32616',
  sun: '#ffd447',
  lavender: '#c9afe0',
  blue: '#159ce4',
  cobalt: '#315fd0',
  mutedLine: 'rgba(11, 10, 9, 0.28)',
} as const;

export const ROUTE_COLORS: Record<string, string> = {
  '/works': '#c9afe0',
  '/cases': '#ffd447',
  '/capabilities': '#f32616',
  '/process': '#159ce4',
  '/about': '#f32616',
  '/contact': '#f7f0e5',
};
