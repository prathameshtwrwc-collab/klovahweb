export interface Service {
  slug: string;
  name: string;
  heading: [string, string];
  seoTitle: string;
  description: string;
  intro: string;
  overview: string;
  includes: string[];
  fit: { title: string; body: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    heading: ['CUSTOM', 'SOFTWARE.'],
    seoTitle: 'Custom Software Development Company | Klovah',
    description: 'Custom software development for businesses of all types: internal tools, portals, automation and integrations built around how you work.',
    intro: 'Software built around how your business actually works.',
    overview: 'Off-the-shelf tools make you change your process to suit them. Custom software does the opposite. We study how your team takes orders, approves work, tracks stock or serves customers, then design and build a system that fits those steps and connects to the tools you already depend on.',
    includes: ['Requirement discovery and planning', 'Internal tools and business portals', 'Workflow and process automation', 'APIs and third-party integrations', 'Data migration from spreadsheets or older systems', 'Testing, launch and team handover'],
    fit: [
      { title: 'Manual work is slowing you', body: 'Your team copies the same data between spreadsheets, chats and emails every day.' },
      { title: 'Ready-made tools fall short', body: 'You pay for several products and still cannot do the one thing your business needs.' },
      { title: 'You are ready to grow', body: 'What worked for a small team now causes delays, errors and lost information.' },
    ],
  },
  {
    slug: 'software-management',
    name: 'Software Management Services',
    heading: ['SOFTWARE', 'MANAGEMENT.'],
    seoTitle: 'Software Management & Maintenance Services | Klovah',
    description: 'Software management services: maintenance, bug fixing, updates, monitoring, backups and new features for your website, app or business system.',
    intro: 'We keep your software working, secure and improving after launch.',
    overview: 'Software needs care once people rely on it. Libraries go out of date, traffic changes and your business asks for new things. We take over day-to-day technical ownership of your website, app or system, including software that another team originally built, after first reviewing its code and hosting.',
    includes: ['Bug fixing and technical support', 'Security and dependency updates', 'Server, hosting and uptime monitoring', 'Backup and recovery planning', 'Performance improvements', 'New features and iterations'],
    fit: [
      { title: 'No in-house developers', body: 'You need a dependable technical team without hiring one.' },
      { title: 'An inherited system', body: 'Your software exists, but the people who built it are no longer available.' },
      { title: 'A growing product', body: 'You want steady releases instead of emergency fixes.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    heading: ['MOBILE', 'APPS.'],
    seoTitle: 'Mobile App Development Company (Android & iOS) | Klovah',
    description: 'Mobile app development for Android and iOS: customer apps, staff apps, booking and ecommerce apps with secure backends and admin panels.',
    intro: 'Android and iOS apps your customers and staff will keep using.',
    overview: 'A good app does a few things very well. We help you decide what belongs in the first release, design the screens around real tasks, build the app with its backend and admin panel, and help you publish it to the Play Store and App Store.',
    includes: ['Product scoping and UI/UX design', 'Android and iOS app development', 'Backend, database and APIs', 'Admin panel for your team', 'Payments, notifications and sign-in', 'Store submission and later updates'],
    fit: [
      { title: 'Serving customers', body: 'Ordering, booking, loyalty and account apps that make repeat business easy.' },
      { title: 'Running field teams', body: 'Apps for sales, delivery, inspection and attendance that report back to the office.' },
      { title: 'Launching a product', body: 'A focused first version you can test with real users and then extend.' },
    ],
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    heading: ['WEBSITE', 'DEVELOPMENT.'],
    seoTitle: 'Website Design & Development Services | Klovah',
    description: 'Website design and development: business websites, ecommerce stores and campaign sites that load fast, work on every phone and are built for SEO.',
    intro: 'Websites that look like your business and work hard for it.',
    overview: 'Your website is often the first time someone meets your business. We plan the message, design a look that is yours, and build pages that load quickly, read well on a phone and give visitors an obvious next step. Search basics such as page titles, structure and speed are part of the build.',
    includes: ['Business and corporate websites', 'Ecommerce stores', 'Campaign and landing pages', 'Brand-led responsive design', 'Technical SEO setup', 'Content management and analytics'],
    fit: [
      { title: 'Starting out', body: 'You need a credible online presence that explains what you do.' },
      { title: 'Due for a rebuild', body: 'Your current site is slow, dated or hard to use on a phone.' },
      { title: 'Selling online', body: 'You want a store with smooth checkout and simple order management.' },
    ],
  },
  {
    slug: 'web-application-development',
    name: 'Web Application Development',
    heading: ['WEB', 'APPLICATIONS.'],
    seoTitle: 'Complex Web Application Development | Klovah',
    description: 'Complex web app development: dashboards, customer portals, marketplaces and booking platforms with roles, payments and integrations.',
    intro: 'Dashboards, portals and platforms that handle complicated work simply.',
    overview: 'When a website has to do real work, with accounts, permissions, payments and live data, it becomes an application. We design the data model and user journeys first, then build in visible stages so you can try each part before the next one begins.',
    includes: ['Customer and vendor portals', 'Marketplaces and booking platforms', 'Analytics dashboards and reporting', 'Role-based access and security', 'Payment and third-party integrations', 'Cloud deployment and scaling'],
    fit: [
      { title: 'Many kinds of users', body: 'Customers, staff, vendors and admins each need their own view.' },
      { title: 'Data you act on', body: 'You want current numbers on screen instead of month-end reports.' },
      { title: 'A platform business', body: 'The application itself is what you sell or run your service on.' },
    ],
  },
  {
    slug: 'erp-development',
    name: 'ERP Software Development',
    heading: ['ERP', 'SYSTEMS.'],
    seoTitle: 'Custom ERP Software Development | Klovah',
    description: 'Custom ERP development that joins inventory, purchase, sales, production, accounts and HR in one system designed for your type of business.',
    intro: 'One system for stock, sales, purchase, production and people.',
    overview: 'An ERP gives every department the same, current information. We build it in modules, starting where the pain is greatest, so your team can adopt it step by step. Manufacturers, distributors, retailers and service companies run differently, and the screens, approvals and reports should reflect that.',
    includes: ['Inventory and warehouse management', 'Purchase and vendor management', 'Sales, billing and order tracking', 'Production and job planning', 'HR, attendance and payroll workflows', 'Management reports and dashboards'],
    fit: [
      { title: 'Departments work apart', body: 'Sales, stores and accounts each keep separate records that disagree.' },
      { title: 'Stock surprises', body: 'You find out about shortages or excess after they have cost you.' },
      { title: 'Packaged ERP is too much', body: 'You want the modules you need, without paying for those you never open.' },
    ],
  },
  {
    slug: 'crm-development',
    name: 'CRM Software Development',
    heading: ['CRM', 'SYSTEMS.'],
    seoTitle: 'Custom CRM Software Development | Klovah',
    description: 'Custom CRM development for lead tracking, follow-ups, sales pipelines, quotations and customer support, shaped to your sales process.',
    intro: 'Never lose a lead or forget a follow-up.',
    overview: 'A CRM only helps if your sales team actually uses it. We build one around your stages, fields and habits, keep data entry short, and show each person what needs attention today. Owners get a clear view of the pipeline without asking for updates.',
    includes: ['Lead capture and assignment', 'Sales pipeline and follow-up reminders', 'Quotations and invoices', 'Customer history and support tickets', 'Email, WhatsApp and website integrations', 'Team performance reports'],
    fit: [
      { title: 'Leads slip away', body: 'Enquiries arrive from many places and nobody owns the next step.' },
      { title: 'Knowledge leaves with staff', body: 'Customer history lives in personal phones and notebooks.' },
      { title: 'No sales visibility', body: 'You cannot say what is likely to close this month.' },
    ],
  },
  {
    slug: 'saas-paas-development',
    name: 'SaaS & PaaS Development',
    heading: ['SAAS &', 'PAAS.'],
    seoTitle: 'SaaS & PaaS Product Development | Klovah',
    description: 'SaaS and PaaS development: multi-tenant architecture, subscriptions, billing, APIs and cloud infrastructure, from first version to scale.',
    intro: 'From a product idea to a platform people subscribe to.',
    overview: 'A software product has needs that a one-off project does not: separate data for each customer, plans and billing, onboarding, and releases that do not interrupt anyone. We help you shape a first version worth paying for and build a foundation that can grow with it.',
    includes: ['Product strategy and first-version scope', 'Multi-tenant architecture', 'Subscriptions and billing', 'Developer APIs and integrations', 'Cloud infrastructure and deployment', 'Usage analytics and iteration'],
    fit: [
      { title: 'Founders', body: 'You have a product idea and need a team to design and build it.' },
      { title: 'Service businesses', body: 'You want to turn an internal tool into something others can subscribe to.' },
      { title: 'Existing products', body: 'Your platform needs to support more customers reliably.' },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(s => s.slug === slug);
}
