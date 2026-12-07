import {
  CAREER_OPENINGS,
  COMPANY_TABS,
  CORE_VALUES,
  FEATURED_PROJECTS,
  HERO_SLIDES,
  HERO_STATS,
  PRESENCE_LOCATIONS,
  SITE_INFO,
  SUBSIDIARIES,
} from "./kondani-data";

export type CmsPageId =
  | "overview"
  | "home"
  | "about"
  | "services"
  | "careers"
  | "locations"
  | "media"
  | "settings"
  | "users";

export type CmsStatus = "Published" | "Draft";

export interface CmsItem {
  id: string;
  page: "home" | "about" | "services" | "careers" | "locations";
  sectionTab: string;
  title: string;
  subtitle: string;
  locationOrScope: string;
  description: string;
  image?: string;
  imageAlt?: string;
  status: CmsStatus;
  updatedAt: string;
  extraList?: string[];
}

export interface CmsMediaAsset {
  id: string;
  name: string;
  src: string;
  alt: string;
  usedIn: string;
  dimensions: string;
}

export interface CmsUser {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "HR Manager" | "Content Editor";
  twoFactorEnabled: boolean;
  status: "Active" | "Invited";
  lastActive: string;
}

export interface CmsApplication {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  roleTitle: string;
  subsidiary: string;
  submittedAt: string;
  documents: string[];
  stage: "New" | "Shortlisted" | "Interview" | "Archived";
}

export interface CmsSiteSettings {
  brandName: string;
  email: string;
  phone: string;
  headquarters: string;
  hours: string;
  linkedinUrl: string;
  xUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  maintenanceMode: boolean;
}

export const PAGE_TABS: Record<
  "home" | "about" | "services" | "careers" | "locations",
  string[]
> = {
  home: ["Hero Slides", "Key Stats", "Who We Are Tabs"],
  about: ["Vision & Mission", "Featured Projects", "Core Values"],
  services: ["Six Subsidiaries", "Delivery Framework", "FAQs"],
  careers: ["Job Listings", "Applications"],
  locations: ["Regional Hubs"],
};

const SERVICE_IMAGES: Record<string, string> = {
  Technology: "/images/service-technology.jpg",
  "General Trade": "/images/service-trade.jpg",
  "Real Estate": "/images/service-realestate.jpg",
  Transportation: "/images/service-carhire.jpg",
  Agriculture: "/images/service-farms.jpg",
  Construction: "/images/service-construction.jpg",
};

export const INITIAL_CMS_ITEMS: CmsItem[] = [
  // Home Page Sections
  ...HERO_SLIDES.map((slide, i) => ({
    id: `home-hero-${i + 1}`,
    page: "home" as const,
    sectionTab: "Hero Slides",
    title: slide.headline,
    subtitle: slide.eyebrow,
    locationOrScope: "Home Hero Banner",
    description: slide.description,
    image: "/images/hero-enterprise.jpg",
    imageAlt: "Kondani Holdings Group architectural headquarters",
    status: "Published" as const,
    updatedAt: "Today, 08:00",
  })),
  ...HERO_STATS.map((stat, i) => ({
    id: `home-stat-${i + 1}`,
    page: "home" as const,
    sectionTab: "Key Stats",
    title: `${stat.value} — ${stat.label}`,
    subtitle: "Hero Metric",
    locationOrScope: "Home Hero Bottom",
    description: `Displays "${stat.value}" for "${stat.label}" inside the hero image.`,
    status: "Published" as const,
    updatedAt: "Today, 08:00",
  })),
  ...COMPANY_TABS.map((tab) => ({
    id: `home-tab-${tab.id}`,
    page: "home" as const,
    sectionTab: "Who We Are Tabs",
    title: tab.label,
    subtitle: tab.eyebrow,
    locationOrScope: "Home Summary",
    description: tab.description,
    status: "Published" as const,
    updatedAt: "Yesterday",
  })),

  // About Page Sections
  {
    id: "about-vision",
    page: "about",
    sectionTab: "Vision & Mission",
    title: "Our Vision",
    subtitle: "Long-Term Direction",
    locationOrScope: "About Us (#vision-mission)",
    description:
      "To be Malawi's most trusted multisectoral holding group, scaling locally owned enterprises regionally.",
    image: "/images/card-leadership.jpg",
    imageAlt: "Kondani Holdings Group executive leadership",
    status: "Published",
    updatedAt: "2 days ago",
  },
  {
    id: "about-mission",
    page: "about",
    sectionTab: "Vision & Mission",
    title: "Our Mission",
    subtitle: "Daily Purpose",
    locationOrScope: "About Us (#vision-mission)",
    description:
      "Delivering innovative solutions and exceptional value across industries — today, tomorrow, and beyond.",
    image: "/images/card-operations.jpg",
    imageAlt: "Kondani Holdings Group operations",
    status: "Published",
    updatedAt: "2 days ago",
  },
  ...FEATURED_PROJECTS.map((proj, i) => ({
    id: `about-proj-${i + 1}`,
    page: "about" as const,
    sectionTab: "Featured Projects",
    title: proj.title,
    subtitle: proj.subsidiary,
    locationOrScope: proj.location,
    description: proj.description,
    image: proj.image,
    imageAlt: proj.imageAlt,
    status: "Published" as const,
    updatedAt: "2 days ago",
  })),
  ...CORE_VALUES.map((val) => ({
    id: `about-val-${val.number}`,
    page: "about" as const,
    sectionTab: "Core Values",
    title: val.title,
    subtitle: `Principle ${val.number}`,
    locationOrScope: "Group-Wide",
    description: val.description,
    status: "Published" as const,
    updatedAt: "Last week",
  })),

  // Services Page Sections
  ...SUBSIDIARIES.map((s) => ({
    id: `svc-${s.slug}`,
    page: "services" as const,
    sectionTab: "Six Subsidiaries",
    title: s.name,
    subtitle: `${s.number} · ${s.sector}`,
    locationOrScope: s.clientFocus,
    description: s.description,
    image: SERVICE_IMAGES[s.sector] ?? "/images/card-operations.jpg",
    imageAlt: `${s.name} — ${s.sector}`,
    status: "Published" as const,
    updatedAt: "Today, 09:30",
    extraList: s.highlights,
  })),
  {
    id: "svc-step-1",
    page: "services",
    sectionTab: "Delivery Framework",
    title: "01 · Discovery & Scoping",
    subtitle: "Delivery Step",
    locationOrScope: "All Subsidiaries",
    description:
      "We align with your leadership or procurement team to define technical specifications, compliance requirements, and delivery milestones.",
    status: "Published",
    updatedAt: "Last week",
  },
  {
    id: "svc-faq-1",
    page: "services",
    sectionTab: "FAQs",
    title: "Multi-Subsidiary Bundled Contracts",
    subtitle: "Procurement FAQ",
    locationOrScope: "Services Page",
    description:
      "Yes. Our group commercial desk frequently coordinates integrated packages across construction, real estate, IT, and fleet mobility.",
    status: "Published",
    updatedAt: "Last week",
  },

  // Careers Page — Job Listings
  ...CAREER_OPENINGS.map((j) => ({
    id: `job-${j.id}`,
    page: "careers" as const,
    sectionTab: "Job Listings",
    title: j.title,
    subtitle: `${j.subsidiary} · ${j.department}`,
    locationOrScope: `${j.location} (${j.type})`,
    description: j.summary,
    status: "Published" as const,
    updatedAt: "Today, 10:15",
    extraList: j.responsibilities,
  })),

  // Locations
  ...PRESENCE_LOCATIONS.map((loc) => ({
    id: `loc-${loc.city.toLowerCase()}`,
    page: "locations" as const,
    sectionTab: "Regional Hubs",
    title: loc.city,
    subtitle: loc.role,
    locationOrScope: loc.corridorFocus,
    description: loc.detail,
    image: "/images/hero-enterprise.jpg",
    imageAlt: `${loc.city} operations`,
    status: "Published" as const,
    updatedAt: "Yesterday",
  })),
];

export const INITIAL_MEDIA_ASSETS: CmsMediaAsset[] = [
  {
    id: "media-logo",
    name: "Kondani Holdings Group Logo",
    src: "/images/kondani-logo.jpg",
    alt: "Kondani Holdings Group official logo",
    usedIn: "Navbar, Footer, Favicon, CMS Login",
    dimensions: "512 × 512",
  },
  {
    id: "media-hero",
    name: "Hero Enterprise HQ",
    src: "/images/hero-enterprise.jpg",
    alt: "Kondani Holdings Group architectural headquarters overlooking green hills",
    usedIn: "Home Hero, CMS Login, Real Estate",
    dimensions: "1920 × 1080",
  },
  {
    id: "media-leadership",
    name: "Executive Leadership",
    src: "/images/card-leadership.jpg",
    alt: "Kondani Holdings Group executive leadership reviewing plans",
    usedIn: "About Page, Home Bento, Careers Hero",
    dimensions: "1600 × 1200",
  },
  {
    id: "media-operations",
    name: "Clean Infrastructure",
    src: "/images/card-operations.jpg",
    alt: "Modern sustainable clean-energy and industrial facility",
    usedIn: "About Page, Home Bento, Services Hero",
    dimensions: "1600 × 1200",
  },
  {
    id: "media-tech",
    name: "Technology Pillar",
    src: "/images/service-technology.jpg",
    alt: "Techgenius Systems Ltd software engineering",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
  {
    id: "media-trade",
    name: "General Trade Warehouse",
    src: "/images/service-trade.jpg",
    alt: "Kondani Tradings & General Dealers warehouse",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
  {
    id: "media-realestate",
    name: "Commercial Real Estate",
    src: "/images/service-realestate.jpg",
    alt: "Kondani Real Estate commercial complex",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
  {
    id: "media-carhire",
    name: "Executive 4x4 Fleet",
    src: "/images/service-carhire.jpg",
    alt: "Kondani Car Hire SUV fleet",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
  {
    id: "media-farms",
    name: "Commercial Agriculture",
    src: "/images/service-farms.jpg",
    alt: "Kondani Farms irrigated crop fields",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
  {
    id: "media-construction",
    name: "Civil Construction",
    src: "/images/service-construction.jpg",
    alt: "Kondani Construction & Tiyeni Ltd crane and site",
    usedIn: "Services & Home Summary",
    dimensions: "1280 × 853",
  },
];

export const INITIAL_CMS_USERS: CmsUser[] = [
  {
    id: "usr-1",
    name: "Kondani Admin",
    email: "admin@kondaniholdings.com",
    role: "Super Admin",
    twoFactorEnabled: true,
    status: "Active",
    lastActive: "Online now",
  },
  {
    id: "usr-2",
    name: "Thandiwe Phiri",
    email: "hr@kondaniholdings.com",
    role: "HR Manager",
    twoFactorEnabled: true,
    status: "Active",
    lastActive: "2 hours ago",
  },
  {
    id: "usr-3",
    name: "Chisomo Banda",
    email: "comms@kondaniholdings.com",
    role: "Content Editor",
    twoFactorEnabled: false,
    status: "Active",
    lastActive: "Yesterday",
  },
];

export const INITIAL_APPLICATIONS: CmsApplication[] = [
  {
    id: "app-1",
    applicantName: "Yamikani Mwale",
    email: "yamikani.mwale@example.mw",
    phone: "+265 999 214 880",
    roleTitle: "Full-Stack Software Engineer",
    subsidiary: "Techgenius Systems Ltd",
    submittedAt: "Today, 11:20",
    documents: ["CV.pdf", "CoverLetter.pdf", "BSc_CS_Cert.pdf"],
    stage: "Shortlisted",
  },
  {
    id: "app-2",
    applicantName: "Dalitso Kamanga",
    email: "d.kamanga@example.mw",
    phone: "+265 888 541 190",
    roleTitle: "Civil & Structural Site Engineer",
    subsidiary: "Kondani Construction & Tiyeni Ltd",
    submittedAt: "Yesterday",
    documents: ["CV.pdf", "CoverLetter.docx", "Eng_Reg_Cert.pdf"],
    stage: "New",
  },
  {
    id: "app-3",
    applicantName: "Tadala Nkhoma",
    email: "tadala.n@example.mw",
    phone: "+265 991 774 302",
    roleTitle: "Commercial Property & Leasing Manager",
    subsidiary: "Kondani Real Estate",
    submittedAt: "2 days ago",
    documents: ["CV.pdf", "CoverLetter.pdf", "Certificates.pdf"],
    stage: "Interview",
  },
];

export const INITIAL_SITE_SETTINGS: CmsSiteSettings = {
  brandName: SITE_INFO.brandName,
  email: SITE_INFO.email,
  phone: SITE_INFO.phone,
  headquarters: SITE_INFO.headquarters,
  hours: SITE_INFO.hours,
  linkedinUrl: "https://www.linkedin.com",
  xUrl: "https://x.com",
  facebookUrl: "https://www.facebook.com",
  instagramUrl: "https://www.instagram.com",
  maintenanceMode: false,
};
