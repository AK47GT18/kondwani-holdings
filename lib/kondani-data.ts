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
  { label: "Blog", href: "/blog" },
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

export const PRESENCE_LOCATIONS: (PresenceLocation & { detail: string })[] = [
  {
    city: "Lilongwe",
    role: "Group Headquarters · Capital City",
    isHeadquarters: true,
    detail:
      "Central executive governance, group capital allocation, technology operations, and corporate administration.",
  },
  {
    city: "Blantyre",
    role: "Commercial Hub · Southern Operations",
    detail:
      "Commercial trading, corporate fleet logistics, and institutional client partnerships across the Southern Region.",
  },
  {
    city: "Mzuzu",
    role: "Northern Region · Agriculture & Trade",
    detail:
      "Northern agricultural value chains, commodity aggregation, and general trade distribution.",
  },
  {
    city: "Zomba",
    role: "Former Capital · Real Estate & Education",
    detail:
      "Residential and institutional real estate development supporting academic and civic growth.",
  },
  {
    city: "Mangochi",
    role: "Lake Malawi Region · Farms & Tourism",
    detail:
      "Lakeshore agricultural production, hospitality mobility, and regional tourism infrastructure.",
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

export interface BlogPost {
  slug: string;
  title: string;
  category: "Technology" | "Agriculture" | "Real Estate" | "Infrastructure" | "Group News";
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "digital-transformation-malawi-enterprises",
    title: "Accelerating Digital Transformation Across Malawi's Enterprise Sector",
    category: "Technology",
    date: "November 18, 2025",
    readTime: "4 min read",
    author: "Kondani Editorial",
    authorRole: "Techgenius Systems Ltd",
    image: "/images/card-leadership.jpg",
    imageAlt: "Executives reviewing digital strategy in a sunlit boardroom",
    excerpt:
      "How Techgenius Systems Ltd is helping financial institutions, logistics operators, and mid-market firms modernize legacy workflows with reliable cloud software.",
    content: [
      "Across Malawi's commercial corridors in Lilongwe and Blantyre, mid-sized and institutional organizations are moving rapidly away from fragmented spreadsheets toward integrated digital platforms.",
      "Through Techgenius Systems Ltd, Kondani Holdings Group partners with leadership teams to design resilient web portals, automated inventory pipelines, and secure data reporting tools tailored to local connectivity realities.",
      "Our engineering philosophy prioritizes reliability, clean user interfaces, and long-term maintainability — ensuring technology becomes a measurable driver of operational margin rather than an overhead cost.",
    ],
  },
  {
    slug: "climate-resilient-commercial-agriculture",
    title: "Climate-Resilient Agronomy & Export Readiness at Kondani Farms",
    category: "Agriculture",
    date: "October 29, 2025",
    readTime: "5 min read",
    author: "Kondani Editorial",
    authorRole: "Kondani Farms",
    image: "/images/card-operations.jpg",
    imageAlt: "Modern sustainable agricultural and clean-energy infrastructure",
    excerpt:
      "Why precision irrigation, soil stewardship, and post-harvest grading are unlocking higher yields and regional export standards for Malawian agribusiness.",
    content: [
      "Agriculture remains the backbone of Malawi's economy, yet shifting rainfall patterns demand disciplined investment in water efficiency and modern agronomy.",
      "At Kondani Farms, we combine mechanized land preparation with targeted soil testing and structured post-harvest storage across our Central and Lakeshore operations.",
      "By bridging domestic food supply with export-grade quality controls, our agricultural pillar creates dependable value for both commercial off-takers and surrounding farming communities.",
    ],
  },
  {
    slug: "lilongwe-blantyre-commercial-corridors",
    title: "Designing High-Growth Commercial & Residential Corridors in Lilongwe",
    category: "Real Estate",
    date: "October 10, 2025",
    readTime: "4 min read",
    author: "Kondani Editorial",
    authorRole: "Kondani Real Estate",
    image: "/images/hero-enterprise.jpg",
    imageAlt: "Modern architectural glass headquarters overlooking green hills",
    excerpt:
      "Inside our joint approach between Kondani Real Estate and Kondani Construction & Tiyeni Ltd to deliver durable, energy-conscious commercial spaces.",
    content: [
      "Urban expansion in Lilongwe, Zomba, and Blantyre requires developments that balance architectural quality with long-term maintenance efficiency.",
      "Because Kondani Real Estate collaborates directly with Kondani Construction & Tiyeni Ltd, our projects benefit from unified design-build accountability from feasibility through handover.",
      "Every commercial and residential asset is engineered for natural light, structural longevity, and dependable utility resilience.",
    ],
  },
  {
    slug: "multisectoral-synergies-long-term-value",
    title: "Why Purposeful Diversification Builds Resilient Holding Groups",
    category: "Group News",
    date: "September 22, 2025",
    readTime: "3 min read",
    author: "Group Executive Desk",
    authorRole: "Kondani Holdings Group",
    image: "/images/card-leadership.jpg",
    imageAlt: "Kondani Holdings Group leadership reviewing strategic plans",
    excerpt:
      "How operating across six complementary sectors enables shared capital discipline, cross-sector execution, and steady growth across market cycles.",
    content: [
      "Single-sector businesses can be vulnerable to seasonal or macroeconomic swings. At Kondani Holdings Group, purposeful diversification is a deliberate strategic advantage.",
      "Our six subsidiaries share institutional governance, fleet mobility via Kondani Car Hire, procurement reach via Kondani Tradings, and digital systems via Techgenius Systems Ltd.",
      "This integrated ecosystem allows each company to stay focused on its core customers while drawing on the strength of the wider group.",
    ],
  },
];
