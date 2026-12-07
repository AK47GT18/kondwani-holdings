import type { HeroSlide } from "@/components/sections/HeroSection";
import type { SubsidiaryItem } from "@/components/sections/PortfolioSection";
import type { PresenceLocation } from "@/components/sections/PresenceSection";
import type { NavLink } from "@/components/ui/Navbar";
import type { TabItem } from "@/components/ui/TabSection";

export const SITE_INFO = {
  brandName: "Kondani Holdings Group",
  shortName: "Kondani Holdings",
  logoSrc: "/images/kondani-logo.jpg",
  logoAlt: "Kondani Holdings Group logo",
  headquarters: "Area 13, City Centre, Lilongwe, Malawi",
  cityShort: "Lilongwe, Malawi",
  email: "info@kondaniholdings.com",
  phone: "+265 (0) 999 480 240",
  hours: "Mon – Fri, 8:00 AM – 5:00 PM CAT",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
];

export const HERO_STATS = [
  { value: "6", label: "Subsidiary Companies" },
  { value: "6", label: "Industry Sectors" },
  { value: "100%", label: "Malawian Owned" },
  { value: "∞", label: "Growth Ambition" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Multisectoral Excellence — Malawi",
    headline: "Building Enduring Futures Across Six Industries.",
    description:
      "Powering technology, agriculture, real estate, construction, mobility, and trade across Malawi.",
    ctaLabel: "Explore Our Services",
    ctaHref: "/services",
    secondaryCtaLabel: "Discover Our Story",
    secondaryCtaHref: "/about",
  },
  {
    eyebrow: "Patient Capital & Operational Stewardship",
    headline: "Empowering Sector Leaders From Lilongwe to the Region.",
    description:
      "Uniting six majority-owned Malawian subsidiaries under shared governance and long-term capital.",
    ctaLabel: "View Six Pillars",
    ctaHref: "/services",
    secondaryCtaLabel: "Partner With Us",
    secondaryCtaHref: "/contact",
  },
];

export const COMPANY_TABS: TabItem[] = [
  {
    id: "who-we-are",
    label: "Who We Are",
    eyebrow: "Kondani Holdings Group",
    headline: "A group built on vision, discipline & diversity",
    description:
      "Kondani Holdings Group is a dynamic multisectoral parent company overseeing six subsidiary businesses operating across diverse, high-impact industries throughout Malawi and the wider region. We hold a majority stake in each subsidiary, providing strategic direction, capital, and shared expertise.",
    ctaLabel: "Read Our Story",
    ctaHref: "/about",
  },
  {
    id: "sectors",
    label: "Six Sectors",
    eyebrow: "Multisectoral Footprint",
    headline:
      "Technology, Agriculture, Real Estate, Transportation, Construction & General Trade",
    description:
      "By holding and growing businesses across complementary industries, we create synergies that uplift communities, drive economic development, and generate long-term value for all stakeholders.",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
  },
  {
    id: "mission",
    label: "Our Mission",
    eyebrow: "Purposeful Diversification",
    headline:
      "\"Delivering innovative solutions and exceptional value across industries — today, tomorrow, and beyond.\"",
    description:
      "At Kondani Holdings Group, we believe purposeful diversification is the foundation of resilience. Each operating company combines local market insight with institutional governance.",
    ctaLabel: "Partner With Us",
    ctaHref: "/contact",
  },
];

export interface ServiceDetail extends SubsidiaryItem {
  slug: string;
  highlights: string[];
  clientFocus: string;
  deliverables: string[];
}

export const SUBSIDIARIES: ServiceDetail[] = [
  {
    slug: "techgenius-systems",
    number: "01",
    name: "Techgenius Systems Ltd",
    sector: "Technology",
    description:
      "Cutting-edge software development, digital transformation, and technology solutions for businesses and institutions.",
    href: "/services#techgenius-systems",
    clientFocus: "Banks, NGOs, Ministries & Growing Enterprises",
    highlights: [
      "Custom web, mobile & enterprise software engineering",
      "Cloud migration, ERP integration & workflow automation",
      "Cybersecurity audits & managed IT infrastructure",
    ],
    deliverables: [
      "Enterprise Resource Systems",
      "Digital Payments & Portals",
      "24/7 Infrastructure Support",
    ],
  },
  {
    slug: "kondani-tradings",
    number: "02",
    name: "Kondani Tradings & General Dealers",
    sector: "General Trade",
    description:
      "A versatile trading and dealership enterprise providing wide-ranging goods and services with reliability and scale.",
    href: "/services#kondani-tradings",
    clientFocus: "Institutional Buyers, Retailers & Industrial Clients",
    highlights: [
      "Wholesale procurement & institutional supply contracts",
      "Fast-moving commercial goods & industrial equipment",
      "Nationwide logistics & distribution coordination",
    ],
    deliverables: [
      "Bulk Commercial Supply",
      "Vendor & Tender Fulfillment",
      "Regional Sourcing",
    ],
  },
  {
    slug: "kondani-real-estate",
    number: "03",
    name: "Kondani Real Estate",
    sector: "Real Estate",
    description:
      "Developing, managing, and investing in premium residential and commercial properties across high-growth corridors.",
    href: "/services#kondani-real-estate",
    clientFocus: "Corporate Tenants, Homeowners & Institutional Investors",
    highlights: [
      "Turnkey residential estates & commercial office parks",
      "Property management, leasing & facility maintenance",
      "Strategic urban land acquisition & valuation advisory",
    ],
    deliverables: [
      "Commercial Leasing",
      "Residential Estates",
      "Asset Management",
    ],
  },
  {
    slug: "kondani-car-hire",
    number: "04",
    name: "Kondani Car Hire",
    sector: "Transportation",
    description:
      "Premier vehicle rental services with a modern fleet for corporate clients, tourists, and personal travel throughout Malawi.",
    href: "/services#kondani-car-hire",
    clientFocus: "Diplomatic Missions, Corporates & Leisure Travelers",
    highlights: [
      "Long-term corporate fleet leasing & executive chauffeurs",
      "All-terrain 4x4 SUVs & safari-ready vehicles",
      "Airport transfers & 24-hour nationwide roadside assistance",
    ],
    deliverables: [
      "Executive Transfers",
      "4x4 Fleet Rentals",
      "Corporate Mobility",
    ],
  },
  {
    slug: "kondani-farms",
    number: "05",
    name: "Kondani Farms",
    sector: "Agriculture",
    description:
      "Modern farming techniques and sustainable practices producing high-quality agricultural commodities for local and export markets.",
    href: "/services#kondani-farms",
    clientFocus: "Agro-Processors, Export Buyers & Domestic Markets",
    highlights: [
      "Mechanized commercial crop & legume cultivation",
      "Precision irrigation & climate-resilient agronomy",
      "Out-grower partnerships & quality-graded storage",
    ],
    deliverables: [
      "Export-Grade Commodities",
      "Commercial Horticulture",
      "Supply Chain Traceability",
    ],
  },
  {
    slug: "kondani-construction",
    number: "06",
    name: "Kondani Construction & Tiyeni Ltd",
    sector: "Construction",
    description:
      "Experienced construction and engineering delivering residential, commercial, and infrastructure projects with precision.",
    href: "/services#kondani-construction",
    clientFocus: "Public Infrastructure, Commercial Developers & Private Clients",
    highlights: [
      "Commercial buildings, warehouses & civil works",
      "Structural engineering & turnkey project delivery",
      "Strict safety compliance, scheduling & cost control",
    ],
    deliverables: [
      "Civil & Structural Works",
      "Commercial Turnkey Builds",
      "Infrastructure Upgrades",
    ],
  },
];

export const PRESENCE_LOCATIONS: (PresenceLocation & {
  detail: string;
  keyAdvantage: string;
  corridorFocus: string;
  highlightMetric: string;
})[] = [
  {
    city: "Lilongwe",
    role: "Group Headquarters · Capital City",
    isHeadquarters: true,
    highlightMetric: "Central Executive & Governance Hub",
    keyAdvantage: "Unified Group Governance & Oversight",
    corridorFocus: "National & Institutional Partnerships",
    detail:
      "Home to our corporate headquarters, overseeing group strategy, institutional partnerships, and nationwide project delivery.",
  },
  {
    city: "Blantyre",
    role: "Commercial Hub · Southern Operations",
    highlightMetric: "Southern Commercial Gateway",
    keyAdvantage: "Rapid Southern Logistics & Dispatch",
    corridorFocus: "Industrial Trade & Corporate Mobility",
    detail:
      "Serving Malawi's primary commercial and industrial corridor with rapid logistics, wholesale distribution, and executive fleet services.",
  },
  {
    city: "Mzuzu",
    role: "Northern Region · Agriculture & Trade",
    highlightMetric: "Northern Growth Corridor",
    keyAdvantage: "Direct Out-Grower & Producer Sourcing",
    corridorFocus: "Agro-Commodities & Regional Distribution",
    detail:
      "Connecting northern agricultural producers and commercial buyers through reliable supply chains and regional trade infrastructure.",
  },
  {
    city: "Zomba",
    role: "Former Capital · Real Estate & Education",
    highlightMetric: "Civic & Residential Corridor",
    keyAdvantage: "Turnkey Residential & Civic Delivery",
    corridorFocus: "Residential & Institutional Development",
    detail:
      "Supporting urban housing, civic infrastructure, and long-term property stewardship in one of Malawi's historic university cities.",
  },
  {
    city: "Mangochi",
    role: "Lake Malawi Region · Farms & Tourism",
    highlightMetric: "Lakeshore Agro & Hospitality Hub",
    keyAdvantage: "All-Season Precision Irrigation",
    corridorFocus: "Precision Farming & Tourism Travel",
    detail:
      "Combining climate-resilient irrigated farming with 4x4 tourism mobility along Malawi's premier lakeshore destination.",
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Institutional Integrity",
    description:
      "Transparent governance, ethical procurement, and accountable financial stewardship across all six operating companies.",
  },
  {
    number: "02",
    title: "Operational Excellence",
    description:
      "We pair experienced local management teams with modern digital workflows and measurable quality benchmarks.",
  },
  {
    number: "03",
    title: "Purposeful Diversification",
    description:
      "Complementary industries reinforce one another — construction supports real estate, while technology modernizes trade and farms.",
  },
  {
    number: "04",
    title: "Malawian Ownership & Impact",
    description:
      "Rooted in Lilongwe with nationwide reach, we invest in local talent, skills transfer, and long-term community prosperity.",
  },
];

export interface GroupProject {
  title: string;
  subsidiary: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const FEATURED_PROJECTS: GroupProject[] = [
  {
    title: "Enterprise Digital Modernization",
    subsidiary: "Techgenius Systems Ltd",
    location: "Lilongwe & Blantyre",
    description:
      "Designing and deploying custom cloud ERP platforms, automated reporting workflows, and secure institutional portals for Malawian organizations.",
    image: "/images/card-leadership.jpg",
    imageAlt: "Enterprise technology and software engineering team",
  },
  {
    title: "Commercial & Residential Corridor Builds",
    subsidiary: "Kondani Real Estate & Construction",
    location: "Lilongwe & Zomba",
    description:
      "Integrated design-build delivery of modern commercial office complexes and durable residential estates engineered for long-term energy efficiency.",
    image: "/images/hero-enterprise.jpg",
    imageAlt: "Modern commercial architecture in Lilongwe",
  },
  {
    title: "Climate-Resilient Commercial Agro-Hub",
    subsidiary: "Kondani Farms",
    location: "Mangochi & Mzuzu",
    description:
      "Mechanized crop production supported by precision irrigation and quality-graded post-harvest storage serving domestic and regional export buyers.",
    image: "/images/card-operations.jpg",
    imageAlt: "Sustainable commercial agriculture and solar infrastructure",
  },
  {
    title: "Nationwide Fleet & Supply Logistics",
    subsidiary: "Kondani Car Hire & General Dealers",
    location: "All 5 Regional Hubs",
    description:
      "Coordinated corporate 4x4 fleet mobility and institutional wholesale procurement connecting commercial hubs across Northern, Central, and Southern Malawi.",
    image: "/images/card-leadership.jpg",
    imageAlt: "Corporate logistics and executive operations",
  },
];

export interface CareerOpening {
  id: string;
  title: string;
  subsidiary: string;
  department: "Technology" | "Real Estate" | "Agriculture" | "Construction" | "Transportation" | "General Trade";
  location: string;
  type: "Full-time" | "Contract";
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "software-engineer-techgenius",
    title: "Full-Stack Software Engineer",
    subsidiary: "Techgenius Systems Ltd",
    department: "Technology",
    location: "Lilongwe, Malawi",
    type: "Full-time",
    summary:
      "Design, build, and maintain enterprise web applications, institutional portals, and cloud integrations for clients across Malawi.",
    responsibilities: [
      "Architect modern TypeScript, React, and backend API services",
      "Collaborate with enterprise clients on workflow automation",
      "Maintain high code quality, security, and uptime standards",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, Software Engineering, or equivalent experience",
      "3+ years building production TypeScript/React and Node.js or Python applications",
      "Strong understanding of relational databases, REST APIs, and OWASP security",
    ],
    benefits: [
      "Competitive salary and performance-linked annual bonus",
      "Medical cover and professional certification sponsorship",
      "Collaborative engineering culture at Area 13, Lilongwe",
    ],
  },
  {
    id: "civil-site-engineer",
    title: "Civil & Structural Site Engineer",
    subsidiary: "Kondani Construction & Tiyeni Ltd",
    department: "Construction",
    location: "Lilongwe & Blantyre",
    type: "Full-time",
    summary:
      "Oversee site execution, structural quality assurance, and subcontractor coordination for commercial and residential developments.",
    responsibilities: [
      "Supervise daily civil works and engineering drawings compliance",
      "Manage material scheduling, safety standards, and site inspections",
      "Coordinate progress reporting with project stakeholders",
    ],
    requirements: [
      "Bachelor's degree in Civil Engineering and registration with the Malawi Board of Engineers",
      "4+ years supervising commercial or multi-unit residential construction sites",
      "Proficiency in AutoCAD, project scheduling, and quantity surveying coordination",
    ],
    benefits: [
      "Competitive remuneration with site travel allowance",
      "Comprehensive health and safety insurance coverage",
      "Career progression into Senior Project Management across group builds",
    ],
  },
  {
    id: "agronomy-irrigation-lead",
    title: "Agronomy & Irrigation Operations Lead",
    subsidiary: "Kondani Farms",
    department: "Agriculture",
    location: "Mangochi, Malawi",
    type: "Full-time",
    summary:
      "Lead commercial crop planning, precision irrigation management, and post-harvest quality grading across our lakeshore farming operations.",
    responsibilities: [
      "Implement climate-resilient planting and soil health programs",
      "Manage irrigation schedules and mechanized field teams",
      "Ensure export-grade commodity storage and traceability",
    ],
    requirements: [
      "Degree in Agronomy, Agricultural Engineering, or Crop Science",
      "3+ years managing commercial irrigated farms or agribusiness operations",
      "Experience with soil diagnostics, crop protection, and export quality standards",
    ],
    benefits: [
      "On-site housing or housing allowance in Mangochi",
      "Performance incentives tied to seasonal yield and quality benchmarks",
      "Opportunities to lead regional agricultural expansion initiatives",
    ],
  },
  {
    id: "commercial-property-manager",
    title: "Commercial Property & Leasing Manager",
    subsidiary: "Kondani Real Estate",
    department: "Real Estate",
    location: "Lilongwe, Malawi",
    type: "Full-time",
    summary:
      "Manage commercial and residential portfolio assets, tenant relations, preventive maintenance, and new lease agreements.",
    responsibilities: [
      "Oversee tenant onboarding, renewals, and facility standards",
      "Coordinate maintenance teams and annual asset budgets",
      "Identify high-growth commercial corridor opportunities",
    ],
    requirements: [
      "Degree in Real Estate, Estate Management, Business Administration, or related field",
      "3+ years in commercial property management, leasing, or asset advisory",
      "Strong financial reporting, lease negotiation, and client relationship skills",
    ],
    benefits: [
      "Competitive base salary plus leasing performance commission",
      "Medical cover and corporate mobility support",
      "Direct exposure to group-wide real estate development projects",
    ],
  },
  {
    id: "fleet-operations-coordinator",
    title: "Fleet Operations & Logistics Coordinator",
    subsidiary: "Kondani Car Hire",
    department: "Transportation",
    location: "Blantyre, Malawi",
    type: "Full-time",
    summary:
      "Coordinate corporate vehicle dispatches, preventive maintenance schedules, and executive client transfers across Malawi.",
    responsibilities: [
      "Manage daily fleet availability and chauffeur assignments",
      "Track servicing intervals, safety checks, and compliance",
      "Deliver responsive support for corporate and tourism clients",
    ],
    requirements: [
      "Diploma or Degree in Logistics, Transport Management, or Business Operations",
      "2+ years coordinating commercial vehicle fleets or corporate transport",
      "Excellent organizational, communication, and fleet-tracking skills",
    ],
    benefits: [
      "Competitive compensation and shift/standby allowances",
      "Medical cover and group employee benefits",
      "Growth pathway into Regional Fleet Operations Management",
    ],
  },
];
