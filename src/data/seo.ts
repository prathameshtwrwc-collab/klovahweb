// Single source for page titles and descriptions. Also read by vite.config.ts
// to write one HTML file per route and sitemap.xml, so use relative imports only.
import { SITE } from './site';
import { SERVICES } from './services';
import { CASES } from './cases';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
}

const page = (path: string, name: string, description: string): RouteSeo =>
  ({ path, title: `${name} | ${SITE.seoSuffix}`, description });

export const ROUTE_SEO: RouteSeo[] = [
  { path: '/', title: SITE.seoTitle, description: SITE.seoDescription },
  page('/works', 'Works', 'Selected work by Klovah: brand, software and data systems built to create measurable movement.'),
  page('/cases', 'Cases', 'Outcome-driven case studies and proof in practice from Klovah.'),
  page('/capabilities', 'Capabilities', 'Custom software, mobile app, website and web app development, ERP and CRM systems, SaaS and PaaS products.'),
  page('/process', 'Process', 'How Klovah works: no black box and no big reveal. You see the work and you shape the work.'),
  page('/about', 'About', 'Klovah is a full-stack team building brands, websites, software and data systems for businesses ready to move with clarity.'),
  page('/contact', 'Contact', `Tell us what you are building or improving. Email ${SITE.email} or call ${SITE.phone}.`),
  page('/privacy', 'Privacy Policy', 'Klovah privacy policy.'),
  page('/terms', 'Terms of Service', 'Klovah terms of service.'),
  ...SERVICES.map(s => ({ path: `/services/${s.slug}`, title: s.seoTitle, description: s.description })),
  ...CASES.map(c => page(`/cases/${c.slug}`, c.title, c.summary)),
];
