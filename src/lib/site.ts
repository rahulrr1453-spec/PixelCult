export const SITE_URL = "https://pixelcult.net";

export const BUSINESS_PROFILE = {
  name: "PixelCult",
  legalName: "PixelCult",
  alternateName: ["PixelCult Collective", "NextSkills powered by PixelCult"],
  url: SITE_URL,
  logo: `${SITE_URL}/bglogo.png`,
  ogImage: `${SITE_URL}/projects/apex1.png`,
  email: "info.pixelcult@gmail.com",
  phoneDisplay: "+91 63616 76632",
  phoneHref: "tel:+916361676632",
  phoneE164: "+91-63616-76632",
  whatsappUrl: "https://wa.me/6361676632",
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  locationLabel: "Bengaluru, India · Operating Globally",
  description:
    "PixelCult is a software engineering collective in Bengaluru building custom websites, full-stack web apps, 3D WebGL experiences, native Android applications, AI integrations, and technical training via NextSkills.",
  sameAs: [
    "https://www.instagram.com/pixelcult_in/",
    "https://x.com/PixelCult_in",
  ],
  servicesSummary: [
    "Custom Website & Web App Development",
    "Immersive 3D WebGL Interfaces",
    "Native Android Application Development",
    "AI Integrations & Offline LLM Systems",
    "Linux Server Maintenance & Cloud Hosting",
    "NextSkills Technical Training & Certification",
    "Final Year College Project Mentorship & Internships",
  ],
} as const;

export const PORTFOLIO_PROJECTS = [
  {
    id: "apex",
    index: "001",
    title: "Apex Sports Academy",
    category: "Sports Academy Platform",
    shortDescription:
      "A comprehensive digital platform built for Bangalore's premier volleyball academy, featuring tournament registrations, coaching programs, and venue booking.",
    description:
      "A high-performance digital sports platform built for Bangalore's premier volleyball academy. Features automated tournament registrations, online coaching program enrollments, court and venue booking management, and integrated digital player agreements.",
    link: "https://apex-sports-academy.onrender.com",
    local: false,
    color: "text-sky-400",
    screenshots: [
      "/projects/apex1.png",
      "/projects/apex2.png",
      "/projects/apex3.png",
      "/projects/apex4.png",
      "/projects/apex5.png",
      "/projects/apex6.png",
    ],
  },
  {
    id: "tyedits",
    index: "002",
    title: "TYzEN Edits",
    category: "Video & Graphic Design",
    shortDescription:
      "A highly dynamic, cinematic portfolio showcase built for a professional video editing and graphic design YouTube channel.",
    description:
      "A highly dynamic, cinematic portfolio showcase for a professional video editing and graphic design YouTube channel. Built with immersive scroll-driven animations, a custom cursor, and a deeply cinematic dark aesthetic designed to keep visitors engaged.",
    link: "https://tyzenedits.netlify.app",
    local: false,
    color: "text-violet-400",
    screenshots: [
      "/projects/tyedits1.png",
      "/projects/tyedits2.png",
      "/projects/tyedits3.png",
      "/projects/tyedits4.png",
      "/projects/tyedits5.png",
    ],
  },
  {
    id: "phc",
    index: "003",
    title: "Padmini Homeo Clinic",
    category: "Healthcare UI/UX",
    shortDescription:
      "An accessible, user-friendly static webpage built for a homeopathic clinic to provide clear information and easy patient scheduling.",
    description:
      "A clean, accessible healthcare website built for a homeopathic clinic to help patients find information and schedule appointments with ease. Features a calm visual language, clear navigation, and a fully responsive design across all devices.",
    link: "#",
    local: true,
    color: "text-emerald-400",
    screenshots: [
      "/projects/phc1.png",
      "/projects/phc2.png",
      "/projects/phc3.png",
      "/projects/phc4.png",
      "/projects/phc5.png",
    ],
  },
  {
    id: "ysc",
    index: "004",
    title: "YSC Throwball Club",
    category: "Full-Stack Webapp",
    shortDescription:
      "A complete full-stack web application designed for a sports club to manage memberships, events, and community updates seamlessly.",
    description:
      "A complete web application for a sports club enabling members to track events, manage memberships, and stay connected with the community. Features a real-time dashboard, mobile-first design, and a clean administrative interface.",
    link: "https://youngsters-sports-club.netlify.app/",
    local: false,
    color: "text-brand-accent",
    screenshots: [
      "/projects/ysc1.png",
      "/projects/ysc2.png",
      "/projects/ysc3.png",
      "/projects/ysc4.png",
      "/projects/ysc5.png",
    ],
  },
] as const;
