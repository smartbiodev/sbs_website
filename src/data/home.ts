export interface ShowcaseCard {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  watermark?: string;
  image: string;
  bgClass: string;
  href: string;
  hasEmbeddedLabel?: boolean;
}

export interface FeaturedDevice {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
}

export interface CaseStudyRow {
  id: string;
  title: string;
  description: string;
  highlightLabel: string;
  tags: string[];
  links: { label: string; href: string }[];
  image: string;
  imageAlt: string;
  stats: [
    { value: string; label: string; caption: string; color: "blue" | "rose" },
    { value: string; label: string; caption: string; color: "blue" | "rose" }
  ];
}

export interface TestimonialItem {
  id: string;
  company: string;
  shortMark: string;
  tileBg: string;
  tileImage?: string;
  quote: string;
}

export interface BentoFeature {
  id: string;
  title?: string;
  description?: string;
  bgClass: string;
  radiusClass?: string;
  isVisualCenter?: boolean;
  image?: string;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  image: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const SITE_CONFIG = {
  brandName: "SBS Smart Biosecure Systems",
  announcementText: "Trusted by 500+ Businesses Across India",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Product", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/#contact" },
    { label: "Blogs", href: "/blogs" },
  ] as NavItem[],
};

export const HERO_DATA = {
  eyebrow: "Invite only",
  title: "Start. Scale. Grow.",
  subtitle:
    "AI-powered biometric and smart access solutions designed to secure workplaces, offices, and enterprises with advanced technology.",
  ctaLabel: "Explore Solutions",
  ctaHref: "/solutions",
};

export const PARTNER_LOGOS = [
  { name: "Ford", image: "/images/partners/ford.png", width: 64, height: 24 },
  { name: "Aakash", image: "/images/partners/aakash.png", width: 64.27, height: 25 },
  { name: "QPMS", image: "/images/partners/qpms.png", width: 73, height: 25 },
  { name: "Elite", image: "/images/partners/elite.png", width: 101.9, height: 20 },
  { name: "Corent", image: "/images/partners/corent.png", width: 81.45, height: 25 },
  { name: "SVCE", image: "/images/partners/svce.png", width: 67, height: 20 },
  { name: "Nippo", image: "/images/partners/nippo.png", width: 36, height: 25 },
  { name: "Casagrand", image: "/images/partners/casagrand.png", width: 93, height: 25 },
];

export const SHOWCASE_SECTION = {
  title: "Build Smarter Security\nInfrastructure",
  subtitle:
    "AI-powered biometric and smart access solutions designed to secure workplaces, offices, and enterprises with advanced technology.",
  ctaLabel: "Explore Solutions",
  ctaHref: "/solutions",
  cards: [
    {
      id: "biometric-systems",
      title: "BIOMETRIC SYSTEMS",
      subtitle: "Time & Attendance Terminals",
      image: "/images/showcase-biometric.jpg",
      bgClass: "from-[#0b071c] via-[#120b2e] to-[#060410]",
      href: "/solutions",
      hasEmbeddedLabel: true,
    },
    {
      id: "smart-locks",
      title: "SMART LOCKS",
      subtitle: "Biometric Mortise & Glass Locks",
      image: "/images/showcase-smart-locks.png",
      bgClass: "from-[#082423] via-[#0e3433] to-[#071415]",
      href: "/solutions",
      hasEmbeddedLabel: true,
    },
    {
      id: "access-control",
      title: "ACCESS CONTROL",
      subtitle: "Enterprise Door & Edge Controllers",
      image: "/images/showcase-access-control.png",
      bgClass: "from-[#14173a] via-[#1f2454] to-[#0c0e24]",
      href: "/solutions",
      hasEmbeddedLabel: true,
    },
    {
      id: "ai-cctv",
      title: "AI CCTV",
      subtitle: "Intelligent Edge Surveillance",
      image: "/images/showcase-cube.svg",
      bgClass: "from-[#111115] via-[#1b1c22] to-[#08080a]",
      href: "/solutions",
      hasEmbeddedLabel: false,
    },
  ] satisfies ShowcaseCard[],
};

export const FEATURED_DEVICES_SECTION = {
  title: "Advanced Security Products",
  subtitle: "",
  devices: [
    {
      id: "mb20-vl",
      name: "MB20 VL",
      description:
        "Smart biometric attendance system.\nFace and fingerprint verification with fast access control.",
      image: "/images/device-mb20vl.png",
      href: "/products",
    },
    {
      id: "vf300-pro",
      name: "VF300 Pro",
      description:
        "RFID & fingerprint attendance device.\nSmart access control with biometric security.",
      image: "/images/device-vf300pro.png",
      href: "/products",
    },
    {
      id: "bio-entry-x",
      name: "Bio Entry X",
      description:
        "Compact biometric access solution.\nReliable verification with secure attendance management.",
      image: "/images/device-bioentryx.png",
      href: "/products",
    },
  ] satisfies FeaturedDevice[],
};

export const VIDEO_SECTION = {
  title: "BIOMETRIC ATTENDANCE SYSTEM",
  duration: "20:01",
  thumbnail: "/images/video-banner.png",
  embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
};

export const IMPACT_SECTION = {
  title: "Smart Workplace Security",
  subtitle:
    "Advanced biometric and AI-powered security solutions for modern businesses, offices, and smart infrastructure.",
  rows: [
    {
      id: "biometric-solutions",
      title: "Intelligent Biometric Solutions for Modern Businesses",
      description:
        "We help organizations secure offices, industries, and commercial spaces with advanced biometric attendance, smart access control, and AI-powered security systems. Our technology delivers fast verification, real-time monitoring, and secure identity management for modern infrastructure.",
      highlightLabel: "Key Capabilities",
      tags: ["Real-Time Monitoring", "AI Verification", "Smart Integration"],
      links: [
        { label: "Read Case Study →", href: "#resources" },
        { label: "Explore Solution →", href: "#solutions" },
      ],
      image: "/images/impact-1.png",
      imageAlt: "Employee verifying access at smart biometric wall terminal",
      stats: [
        {
          value: "500+",
          label: "Successful Installations",
          caption: "Trusted biometric deployments across businesses and enterprises.",
          color: "blue",
        },
        {
          value: "300K+",
          label: "Daily Verifications",
          caption: "Trusted biometric deployments across businesses and enterprises.",
          color: "rose",
        },
      ],
    },
    {
      id: "secure-environments",
      title: "Advanced Protection for Secure Environments",
      description:
        "Our biometric access control systems provide secure entry management for offices, factories, apartments, and enterprise facilities. Every access event is verified, monitored, and securely recorded with intelligent authentication systems.",
      highlightLabel: "Operational Scale",
      tags: ["Secure Authentication", "Cloud Connected", "Fast Verification"],
      links: [
        { label: "Read Case Study →", href: "#resources" },
        { label: "View Architecture →", href: "#solutions" },
      ],
      image: "/images/impact-2.svg",
      imageAlt: "Enterprise security command view across global sites",
      stats: [
        {
          value: "3M+",
          label: "Access Logs Processed",
          caption: "Real-time monitoring and secure access tracking.",
          color: "blue",
        },
        {
          value: "800K+",
          label: "Identity Records",
          caption: "Advanced biometric identity management system.",
          color: "rose",
        },
      ],
    },
    {
      id: "smart-infrastructure",
      title: "Intelligent Monitoring for Smart Infrastructure",
      description:
        "Advanced AI-powered CCTV and surveillance systems designed for continuous monitoring, threat detection, and real-time security management across business environments.",
      highlightLabel: "Platform Reliability",
      tags: ["Smart Detection", "Mobile Access", "High Security"],
      links: [
        { label: "Read Case Study →", href: "#resources" },
        { label: "Mobile App →", href: "#solutions" },
      ],
      image: "/images/impact-3.png",
      imageAlt: "Hand holding smartphone controlling smart building access",
      stats: [
        {
          value: "100+",
          label: "Commercial Deployments",
          caption: "Trusted biometric deployments across businesses and enterprises.",
          color: "blue",
        },
        {
          value: "99%",
          label: "Detection Accuracy",
          caption: "Trusted biometric deployments across businesses and enterprises.",
          color: "rose",
        },
      ],
    },
  ] satisfies CaseStudyRow[],
};

export const TESTIMONIALS_SECTION = {
  title: "Trusted by Businesses Across Industries",
  items: [
    {
      id: "t1",
      company: "QPMS",
      shortMark: "QPMS",
      tileBg: "#0F2752",
      tileImage: "/images/testimonial-qpms.png",
      quote:
        "“Deploying SBS Smart Biosecure across our facilities streamlined biometric attendance and cut badge provisioning time from days to seconds.”",
    },
    {
      id: "t2",
      company: "ELITE",
      shortMark: "ELITE",
      tileBg: "#E21B1B",
      tileImage: "/images/testimonial-elite.png",
      quote:
        "“Our compliance audits now take minutes thanks to instant, tamper-proof cloud access logs and real-time door monitoring.”",
    },
    {
      id: "t3",
      company: "Corent Technology",
      shortMark: "CORENT",
      tileBg: "#0F62FE",
      quote:
        "“Touchless facial recognition keeps restricted workplace zones fast, accurate, and seamless for employees and visitors.”",
    },
    {
      id: "t4",
      company: "Casagrand",
      shortMark: "CASA",
      tileBg: "#047857",
      quote:
        "“Residents and staff love unlocking turnstiles and smart doors directly with biometric verification and mobile credentials.”",
    },
  ] satisfies TestimonialItem[],
};

export const BENTO_SECTION = {
  title: "Smart Security Services",
  subtitle:
    "Professional biometric and smart security solutions for modern businesses, offices, industries, and enterprise environments.",
  cards: [
    {
      id: "bento-1",
      title: "Expert Installation\nSupport",
      description:
        "Professional biometric and smart security setup services for offices, industries, commercial spaces, and enterprise infrastructures with reliable technical support and seamless system integration.",
      bgClass: "bg-[#E9F3EB]",
      radiusClass: "rounded-tl-[48px] rounded-tr-[48px] rounded-bl-[48px] rounded-br-[6px]",
    },
    {
      id: "bento-center",
      bgClass: "bg-[#E9F0FD]",
      radiusClass: "rounded-tl-[48px] rounded-tr-[48px] rounded-b-[6px]",
      isVisualCenter: true,
      image: "/images/bento-phone.jpg",
    },
    {
      id: "bento-3",
      title: "Secure & Reliable\nProtection",
      description:
        "Our experts provide secure installation, real-time technical support, maintenance services, and seamless system integration for offices, industries, and enterprise environments across multiple locations.",
      bgClass: "bg-[#FDF4D7]",
      radiusClass: "rounded-tl-[48px] rounded-tr-[48px] rounded-br-[48px] rounded-bl-[6px]",
    },
    {
      id: "bento-4",
      title: "Smart Security\nServices",
      description:
        "Professional biometric and smart security setup services for offices, industries, commercial spaces, and enterprise infrastructures with reliable technical support and seamless system integration.",
      bgClass: "bg-[#ECF1F4]",
      radiusClass: "rounded-tl-[48px] rounded-bl-[48px] rounded-br-[48px] rounded-tr-[6px]",
    },
    {
      id: "bento-5",
      title: "Fast Service\nResponse",
      description:
        "Professional biometric and smart security setup services for offices, industries, commercial spaces, and enterprise infrastructures with reliable technical support and seamless system integration.",
      bgClass: "bg-[#F5ECFC]",
      radiusClass: "rounded-t-[6px] rounded-b-[48px]",
    },
    {
      id: "bento-6",
      title: "Cloud & Remote\nManagement",
      description:
        "Professional biometric and smart security setup services for offices, industries, commercial spaces, and enterprise infrastructures with reliable technical support and seamless system integration.",
      bgClass: "bg-[#CEE6F3]",
      radiusClass: "rounded-tr-[48px] rounded-bl-[48px] rounded-br-[48px] rounded-tl-[6px]",
    },
  ] satisfies BentoFeature[],
};

export const NEWS_SECTION = {
  title: "Latest Insights & Releases",
  subtitle:
    "Explore product announcements, security engineering guides, and deployment best practices from our team.",
  ctaLabel: "View All Resources",
  articles: [
    {
      id: "a1",
      category: "Biometrics",
      date: "Dec 04, 2026",
      title: "How 3D Infrared Liveness Blocks Photo & Mask Spoofing",
      excerpt:
        "Comparing structured-light depth maps against standard 2D RGB cameras in bright lobby lighting.",
      tag: "Read More",
      readTime: "4 min",
      image: "/images/news-1.jpg",
      href: "/blogs/3d-infrared-liveness-anti-spoofing",
    },
    {
      id: "a2",
      category: "Architecture",
      date: "Nov 18, 2026",
      title: "Designing High-Throughput Speed Gates for Modern Lobbies",
      excerpt:
        "Best practices for pairing optical turnstiles with mobile NFC credentials to eliminate morning bottlenecks.",
      tag: "Read More",
      readTime: "5 min",
      image: "/images/news-2.jpg",
      href: "/blogs/high-throughput-speed-gates",
    },
    {
      id: "a3",
      category: "Platform",
      date: "Oct 29, 2026",
      title: "Zero-Trust Physical Security: Bridging Identity and Doors",
      excerpt:
        "Why unifying SSO identity providers with physical access control eliminates orphaned credentials.",
      tag: "Read More",
      readTime: "6 min",
      image: "/images/news-3.jpg",
      href: "/blogs/zero-trust-physical-security",
    },
  ] satisfies NewsArticle[],
};

export const FAQ_SECTION = {
  title: "Frequently Asked Questions",
  subtitle:
    "Answers on biometric privacy, offline operation, PoE+ power budgets, and software integration.",
  items: [
    {
      id: "faq-1",
      question: "Do VeroGate & eSSL terminals work if the network goes offline?",
      answer:
        "Yes. All biometric templates and up to 200,000 event logs are stored locally in encrypted flash memory. Doors continue authenticating normally and sync automatically once connectivity returns.",
    },
    {
      id: "faq-2",
      question: "Are OSDP v2 and Wiegand supported for third-party panels?",
      answer:
        "Yes. All access controllers and readers support both encrypted OSDP v2 (RS-485) and legacy Wiegand interfaces for seamless integration with third-party panels.",
    },
    {
      id: "faq-3",
      question: "What is the standard hardware warranty?",
      answer:
        "Every biometric terminal, smart lock, and controller includes a standard 2-year hardware warranty with optional extended multi-year enterprise SLA coverage.",
    },
    {
      id: "faq-4",
      question: "How is biometric template data protected?",
      answer:
        "All biometric templates are stored as irreversible AES-256 encrypted mathematical hashes, and end-to-end TLS 1.3 + OSDP Secure Channel encryption protects every device communication.",
    },
  ] satisfies FaqItem[],
};

export const BOTTOM_CTA = {
  title: "Upgrade Your Company Security",
  subtitle:
    "Schedule a tailored walkthrough with our security architects and see how fast you can modernize access across every facility.",
  ctaLabel: "Request a Demo",
  ctaHref:
    "https://wa.me/919840000000?text=Hello%20SBS%20Smart%20Biosecure%20Systems%2C%20I%20would%20like%20to%20request%20a%20product%20demo.",
};

export const FOOTER_DATA = {
  tagline: "Enterprise smart access & biometric security.",
  columns: [
    {
      heading: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Solutions", href: "/#solutions" },
        { label: "Services", href: "/#solutions" },
      ],
    },
    {
      heading: "Products",
      links: [
        { label: "Biometric Systems", href: "/products" },
        { label: "Smart Door Locks", href: "/#products" },
        { label: "Access Control", href: "/#devices" },
        { label: "Boom Barriers", href: "/#devices" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Installation Support", href: "/#solutions" },
        { label: "Technical Maintenance", href: "/#faq" },
        { label: "Cloud Integration", href: "/#solutions" },
      ],
    },
  ],
};
