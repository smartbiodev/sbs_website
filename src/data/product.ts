export interface ProductGalleryItem {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: string;
  sku: string;
  power: string;
}

export const PRODUCT_HERO = {
  eyebrow: "New • Biometric Access Series",
  title: "eSSL BioKey\nK90 Pro",
  subtitle: "AI-Powered Biometric Attendance & Access Terminal",
  description:
    "Enterprise-grade facial, fingerprint, and RFID verification engineered for high-throughput lobbies, offices, and secure facilities.",
  primaryCta: "Request Free Quote",
  secondaryCta: "Download Datasheet",
  bgImage: "/images/products/hero-bg.jpg",
};

export const PRODUCT_GALLERY: ProductGalleryItem[] = [
  {
    id: "front",
    label: "Front View",
    image: "/images/device-mb20vl.png",
    caption: "2.8-inch TFT color display with dual-IR optics and tactile keypad",
  },
  {
    id: "lobby",
    label: "Lobby Banner",
    image: "/images/products/hero-bg.jpg",
    caption: "Flush anodized aluminum enclosure mounted in a corporate lobby",
  },
  {
    id: "back",
    label: "Back View",
    image: "/images/device-vf300pro.png",
    caption: "Multi-function keypad & optical fingerprint module",
  },
  {
    id: "side",
    label: "Right Side View",
    image: "/images/device-bioentryx.png",
    caption: "Slim side profile for glass and mullion door frames",
  },
];

export const PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: "desfire",
    name: "MIFARE DESFire",
    price: "$540",
    sku: "ESSL-K90-PRO",
    power: "13.56 MHz RFID",
  },
  {
    id: "em-prox",
    name: "125 kHz EM Prox",
    price: "$495",
    sku: "ESSL-K90-EM",
    power: "125 kHz RFID",
  },
];

export const PRODUCT_QUICK_SPECS = [
  { label: "Match Speed", value: "< 0.3 sec" },
  { label: "Fingerprint Cap.", value: "10,000" },
  { label: "Card Reader", value: "13.56 MHz RFID" },
  { label: "Uplink", value: "TCP/IP & RS-485" },
];

export const PRODUCT_FEATURES = [
  {
    id: "f1",
    title: "Encrypted Memory Store",
    icon: "/images/products/icon-fingerprint.png",
    description:
      "Biometric templates are hashed with AES-256 locally in flash memory so doors continue operating seamlessly even during network outages.",
  },
  {
    id: "f2",
    title: "Touchless & Hybrid Verification",
    icon: "/images/products/icon-keypad.png",
    description:
      "Combine 3D infrared facial recognition, optical fingerprint, 13.56MHz RFID, and PIN credentials for zero-bottleneck entry.",
  },
  {
    id: "f3",
    title: "Cloud & On-Premise Integration",
    icon: "/images/products/icon-network.png",
    description:
      "Sync real-time attendance, shift rules, and door alarms with your existing HRIS, HRMS, and third-party access panels.",
  },
];

export const PRODUCT_TECH_SPECS = [
  {
    label: "Biometric Capacity",
    value: "10,000 Faces • 10,000 Fingerprints • 10,000 RFID Cards",
  },
  {
    label: "Transaction Storage",
    value: "200,000 Offline Event Logs (Encrypted Flash Memory)",
  },
  {
    label: "Verification Methods",
    value: "3D Infrared Face, Optical Fingerprint, 13.56MHz Mifare/DESFire, PIN",
  },
  {
    label: "Communication",
    value: "TCP/IP, Dual-Band Wi-Fi, RS-485 (OSDP v2), Wiegand In/Out, USB Host",
  },
  {
    label: "Power & Operating",
    value: "DC 12V 2A / PoE+ (802.3at), -10°C to 55°C Operating Range",
  },
  {
    label: "Dimensions",
    value: "195 × 82 × 28 mm (Anodized Aluminum & Tempered Glass)",
  },
];

export const PRODUCT_USE_CASES = [
  {
    id: "uc1",
    title: "Seamless Door Access",
    description:
      "Connect directly to magnetic locks, electric strikes, and optical speed gates with sub-second relay actuation.",
    image: "/images/products/usecase-1.jpg",
  },
  {
    id: "uc2",
    title: "AI Anti-Spoofing",
    description:
      "Dual-spectrum infrared optics reject printed photos, phone screens, and 3D masks in bright lobby lighting.",
    image: "/images/products/usecase-2.jpg",
  },
  {
    id: "uc3",
    title: "Mobile & Cloud Sync",
    description:
      "Manage multi-site employee onboarding, visitor QR passes, and live attendance dashboards from anywhere.",
    image: "/images/products/usecase-3.png",
  },
];

export const PRODUCT_FAQS = [
  {
    id: "p-faq-1",
    question: "Everything You Need to Know.",
    answer:
      "Find answers to common questions about the eSSL BioKey K90 Pro and its applications.",
  },
  {
    id: "p-faq-2",
    question: "What services do you provide?",
    answer:
      "We provide end-to-end biometric hardware supply, on-site installation, access control integration, and ongoing enterprise technical maintenance.",
  },
  {
    id: "p-faq-3",
    question: "What is the eSSL BioKey K90 Pro?",
    answer:
      "The eSSL BioKey K90 Pro is an AI-powered biometric attendance and door access terminal featuring 3D infrared facial recognition, optical fingerprint, and RFID support.",
  },
  {
    id: "p-faq-4",
    question: "Can the device integrate with attendance software?",
    answer:
      "Yes. It integrates seamlessly with cloud HRMS, payroll, and third-party access control panels via TCP/IP, Wi-Fi, OSDP v2, Wiegand, and REST APIs.",
  },
];

export const PRODUCT_COMPARISON = {
  models: [
    {
      id: "mb20-vl",
      name: "eSSL MB20 VL",
      subtitle: "Compact Hybrid Terminal",
      image: "/images/device-mb20vl.png",
      price: "₹9,490",
      sensor: "Visible Light Face + Optical",
      capacity: "3,000 Users",
      speed: "< 0.5 sec",
      connectivity: "TCP/IP, USB",
      power: "DC 12V 1.5A",
    },
    {
      id: "biokey-k90",
      name: "eSSL BioKey K90 Pro",
      subtitle: "Enterprise Flagship",
      image: "/images/device-bioentryx.png",
      price: "₹14,990",
      sensor: "3D Infrared + Optical + RFID",
      capacity: "10,000 Users",
      speed: "< 0.3 sec",
      connectivity: "TCP/IP, Wi-Fi, OSDP v2",
      power: "DC 12V / PoE+ (802.3at)",
      featured: true,
    },
    {
      id: "vf300-pro",
      name: "eSSL VF300 Pro",
      subtitle: "High-Volume Attendance",
      image: "/images/device-vf300pro.png",
      price: "₹11,990",
      sensor: "Optical + 13.56MHz RFID",
      capacity: "5,000 Users",
      speed: "< 0.4 sec",
      connectivity: "TCP/IP, Wiegand, USB",
      power: "DC 12V 2A",
    },
  ],
};
