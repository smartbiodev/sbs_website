export interface BlogSectionBlock {
  heading: string;
  body: string;
  benchmark?: string;
}

export interface BlogPost {
  slug: string;
  category:
    | "Biometrics"
    | "Access Architecture"
    | "Firmware & Security"
    | "Case Studies";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorRole: string;
  intro: string;
  sections: BlogSectionBlock[];
  nextSlug: string;
}

export const FEATURED_BLOG_POST: BlogPost = {
  slug: "offline-first-biometric-matching",
  category: "Access Architecture",
  date: "Dec 10, 2026",
  readTime: "6 min read",
  title: "Why Offline-First Biometric Matching Matters for Enterprise Uptime",
  excerpt:
    "Cloud-only access control fails when WAN links drop. Learn how encrypted local template caching and edge PoE+ controllers keep 50,000-user campuses running without interruption.",
  image: "/images/blog-featured.jpg",
  author: "VeroGate Systems Engineering",
  authorRole: "Hardware Architecture Group",
  intro:
    "When an enterprise campus relies on cloud-hosted credential verification, a single ISP outage or firewall misconfiguration can lock employees out of turnstiles, server rooms, and parking gates. Physical security hardware must treat network connectivity as an enhancement—never a single point of failure.",
  sections: [
    {
      heading: "1. Edge-Cached Biometric Templates",
      body: "Every VeroGate terminal—including the VeroFace Pro X1 and eSSL BioKey K90 Pro—stores AES-256 encrypted mathematical templates directly in onboard flash memory. Matching executes locally on the terminal NPU in under 0.2 seconds, eliminating round-trip latency and WAN dependency.",
      benchmark:
        "50,000 local templates • < 200 ms verification • 200,000 offline event buffer",
    },
    {
      heading: "2. Automatic Push-Sync Recovery",
      body: "During an outage, door events queue chronologically in non-volatile storage. Once the Ethernet or Wi-Fi uplink restores, VeroSync pushes missed timestamps, door-forced alarms, and anti-passback states to the central server without manual intervention.",
    },
    {
      heading: "3. Redundant PoE+ Power & Fail-Safe Relays",
      body: "Pairing CoreNode C400 controllers with battery-backed PoE+ switches ensures both readers and maglocks stay powered during building power dips while respecting fire-alarm fail-safe egress rules.",
    },
  ],
  nextSlug: "securing-rs485-osdp-v2",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "3d-infrared-liveness-anti-spoofing",
    category: "Biometrics",
    date: "Dec 04, 2026",
    readTime: "4 min",
    title: "How 3D Infrared Liveness Blocks Photo & Mask Spoofing",
    excerpt:
      "Comparing structured-light depth maps against standard 2D RGB cameras in bright lobby lighting.",
    image: "/images/news-1.jpg",
    author: "Biometric Optics Lab",
    authorRole: "Computer Vision Team",
    intro:
      "Standard 2D RGB facial recognition cameras can be fooled by high-resolution smartphone screens or printed photographs. Dual-spectrum 3D infrared liveness detection verifies real facial geometry and skin reflectance before unlocking any door.",
    sections: [
      {
        heading: "1. Dual-Spectrum Depth Mapping",
        body: "By projecting structured near-infrared patterns alongside visible-light frames, terminals reconstruct a sub-millimeter 3D depth map of the user's face in under 150 milliseconds.",
        benchmark:
          "99.94% spoof rejection • < 0.3s total match • Works in 0–50,000 lux lighting",
      },
      {
        heading: "2. Anti-Glare Lobby Performance",
        body: "Active IR illumination cuts through harsh afternoon sunlight and glass-atrium backlighting where traditional webcams fail to isolate facial landmarks.",
      },
      {
        heading: "3. Edge-Only Template Hashing",
        body: "Raw depth frames are discarded immediately after feature extraction; only irreversible AES-256 encrypted mathematical vectors are retained on the device.",
      },
    ],
    nextSlug: "high-throughput-speed-gates",
  },
  {
    slug: "high-throughput-speed-gates",
    category: "Access Architecture",
    date: "Nov 28, 2026",
    readTime: "5 min",
    title: "Designing High-Throughput Speed Gates for Modern Lobbies",
    excerpt:
      "Best practices for pairing optical turnstiles with mobile NFC credentials to eliminate morning bottlenecks.",
    image: "/images/news-2.jpg",
    author: "Perimeter Systems Group",
    authorRole: "Lobby Architecture Team",
    intro:
      "Morning rush-hour queues at corporate headquarters often stem from slow badge readers and mechanical turnstile delays. Combining brushless optical speed gates with sub-second biometric and mobile NFC verification unlocks 40+ passages per minute per lane.",
    sections: [
      {
        heading: "1. Lane Throughput & Sensor Placement",
        body: "Mounting facial terminals at a 15-degree approach angle lets pedestrians verify seamlessly while walking toward the optical barrier without stopping.",
        benchmark:
          "42 people/min per lane • 0.4s motorized glass swing • 16-beam tailgating array",
      },
      {
        heading: "2. Tailgating & Piggybacking Detection",
        body: "Multi-zone infrared curtains track each authorized credential across the lane and trigger silent security-desk alerts if a second person attempts to follow closely.",
      },
      {
        heading: "3. Fire-Alarm Fail-Safe Egress",
        body: "All speed gates wire directly into building fire-alarm dry contacts to drop barriers open automatically during emergency evacuations.",
      },
    ],
    nextSlug: "securing-rs485-osdp-v2",
  },
  {
    slug: "securing-rs485-osdp-v2",
    category: "Firmware & Security",
    date: "Nov 19, 2026",
    readTime: "6 min",
    title: "Securing RS-485 Reader Links with OSDP v2 AES-128",
    excerpt:
      "Replacing legacy plaintext Wiegand wiring with supervised bidirectional encryption on enterprise doors.",
    image: "/images/news-3.jpg",
    author: "Firmware Security Team",
    authorRole: "Embedded Systems Group",
    intro:
      "Legacy Wiegand reader wiring transmits card numbers in unencrypted plaintext pulses, making hallway junction boxes vulnerable to cheap replay sniffers. Migrating to SIA OSDP v2 over RS-485 secures every reader-to-controller link.",
    sections: [
      {
        heading: "1. End-to-End AES-128 Secure Channel",
        body: "OSDP v2 establishes mutual cryptographic session keys between each door reader and the CoreNode controller, preventing credential interception and man-in-the-middle spoofing.",
        benchmark:
          "AES-128 Secure Channel • Up to 1,200 m RS-485 run • Continuous tamper heartbeat",
      },
      {
        heading: "2. Supervised Line & Tamper Telemetry",
        body: "Unlike one-way Wiegand, OSDP polls readers continuously so disconnected cables or enclosure tampering generate instant alerts in the security console.",
      },
      {
        heading: "3. Drop-In Cable Compatibility",
        body: "Existing 4-conductor shielded twisted-pair Wiegand runs can be converted to OSDP v2 without pulling new conduit through concrete walls.",
      },
    ],
    nextSlug: "zero-trust-physical-security",
  },
  {
    slug: "zero-trust-physical-security",
    category: "Case Studies",
    date: "Nov 11, 2026",
    readTime: "5 min",
    title: "Zero-Trust Physical Security Across 40+ Regional Campuses",
    excerpt:
      "How a multi-site enterprise unified SSO identity providers with touchless biometric terminals.",
    image: "/images/news-1.jpg",
    author: "Enterprise Solutions",
    authorRole: "Deployment Engineering",
    intro:
      "Managing physical keycards separately from corporate identity directories creates orphaned badges whenever employees change roles or depart. Unifying Okta and Microsoft Entra ID with physical access controllers eliminates manual badge revocations.",
    sections: [
      {
        heading: "1. Automated SCIM Directory Sync",
        body: "When an employee is onboarded or offboarded in HRIS/SSO, door permissions update across all 40+ regional offices in under 3 seconds.",
        benchmark:
          "40+ global sites • < 3s badge revocation • 100% automated audit trail",
      },
      {
        heading: "2. Role-Based Zone Enforcement",
        body: "Server rooms, R&D labs, and executive floors require two-factor biometric + mobile credential verification aligned with SSO security groups.",
      },
    ],
    nextSlug: "poe-plus-power-budgeting",
  },
  {
    slug: "poe-plus-power-budgeting",
    category: "Biometrics",
    date: "Oct 30, 2026",
    readTime: "4 min",
    title: "PoE+ Power Budgeting for Multi-Door Access Controllers",
    excerpt:
      "Calculating wattage headroom for magnetic locks, electric strikes, and biometric terminals over Cat6.",
    image: "/images/news-2.jpg",
    author: "Hardware Architecture Group",
    authorRole: "Power & Cabling Team",
    intro:
      "Running dedicated AC power supplies to every door frame adds significant electrical labor cost. IEEE 802.3at PoE+ delivers both gigabit network connectivity and 25.5W+ of regulated DC power over a single Cat6 drop.",
    sections: [
      {
        heading: "1. Calculating Door Wattage Headroom",
        body: "A typical biometric terminal draws 6–9W under peak IR illumination, leaving ample budget for a 12V/24V fail-safe magnetic lock or electric strike on the same PoE+ port.",
        benchmark:
          "30W PSE / 25.5W PD • Single Cat6 drop • UPS-backed IDF switch",
      },
      {
        heading: "2. Centralized UPS Resilience",
        body: "Powering doors from IDF closet PoE+ switches means a single rack-mounted UPS protects every door on the floor during utility brownouts.",
      },
    ],
    nextSlug: "zero-image-biometric-gdpr",
  },
  {
    slug: "zero-image-biometric-gdpr",
    category: "Firmware & Security",
    date: "Oct 18, 2026",
    readTime: "5 min",
    title: "Zero-Image Biometric Storage & GDPR Compliance Guide",
    excerpt:
      "How irreversible AES-256 mathematical template hashing protects employee privacy at the edge.",
    image: "/images/news-3.jpg",
    author: "Compliance & Privacy Team",
    authorRole: "Security Governance",
    intro:
      "Global privacy frameworks like GDPR and India's DPDP Act place strict obligations on storing raw biometric photographs. Zero-image architectures convert facial and fingerprint features into irreversible mathematical hashes.",
    sections: [
      {
        heading: "1. Irreversible Mathematical Hashing",
        body: "A facial image cannot be reconstructed from a 512-byte encrypted template hash, dramatically reducing data-breach exposure and simplifying DPIA audits.",
        benchmark:
          "0 raw photos stored • AES-256 at rest • ISO/IEC 27001 aligned",
      },
      {
        heading: "2. Instant User Consent & Deletion",
        body: "Administrators can purge individual biometric templates across all connected terminals with a single API call when an employee opts out or departs.",
      },
    ],
    nextSlug: "offline-first-biometric-matching",
  },
];

export const ALL_BLOG_POSTS: BlogPost[] = [FEATURED_BLOG_POST, ...BLOG_POSTS];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((post) => post.slug === slug);
}
