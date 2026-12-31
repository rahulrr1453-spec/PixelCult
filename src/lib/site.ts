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
  whatsappUrl: "https://wa.me/916361676632",
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  locationLabel: "Bengaluru, India · Operating Globally",
  headline: "Custom websites, web apps, and mobile apps built in Bengaluru.",
  description:
    "PixelCult builds custom websites, full-stack web applications, native Android apps, and AI integrations for businesses and organizations in Bengaluru and beyond.",
  sameAs: [
    "https://www.instagram.com/pixelcult_in/",
    "https://x.com/PixelCult_in",
  ],
  servicesSummary: [
    "Static & Marketing Websites",
    "Dynamic Full-Stack Web Applications & Booking Portals",
    "3D Interactive Web Experiences",
    "Native Android Application Development",
    "AI Integrations & Offline LLM Systems",
    "Website Maintenance, Linux Server Management & Hosting",
  ],
} as const;

export interface ProjectReview {
  quote: string;
  author: string;
  role: string;
}

export interface PortfolioProject {
  id: "apex" | "tyedits" | "phc" | "ysc";
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  link: string;
  local: boolean;
  color: string;
  screenshots: readonly string[];
  review?: ProjectReview;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "apex",
    index: "001",
    title: "Apex Sports Academy",
    category: "Sports Academy Platform",
    shortDescription:
      "A digital platform for Bengaluru's volleyball academy featuring tournament registrations, coaching programs, and venue booking.",
    description:
      "A digital sports platform built for Bengaluru's volleyball academy, featuring tournament registrations, online coaching program enrollments, court and venue booking management, and digital player agreements.",
    problem:
      "The academy needed a central website where players and parents could explore coaching programs, register for tournaments, and book courts without manual back-and-forth.",
    solution:
      "Built an online registration and venue-booking web platform with dedicated flows for coaching programs, tournament sign-ups, court availability, and digital player agreements.",
    outcome:
      "Live online platform streamlining player onboarding, coaching enrollments, and tournament registrations for the academy.",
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
    review: {
      quote:
        "I really loved the website, and the amount of time taken was also very less, the team who developed also were very friendly and carefully listened to the requirements and fulfilled it.",
      author: "Nelson",
      role: "Founder, Apex Sports Academy",
    },
  },
  {
    id: "tyedits",
    index: "002",
    title: "TYzEN Edits",
    category: "Video & Graphic Design Portfolio",
    shortDescription:
      "A dynamic, scroll-driven portfolio showcase built for a video editing and graphic design YouTube channel.",
    description:
      "A dynamic portfolio website for a professional video editing and graphic design YouTube channel, featuring smooth scroll-driven transitions and a visual-first dark presentation.",
    problem:
      "A standard static link list could not convey the motion and visual style of a video editing and graphic design channel to potential clients and collaborators.",
    solution:
      "Designed and built an interactive portfolio experience with scroll-driven sections, dark visual framing, and responsive media showcases tailored to video and design work.",
    outcome:
      "Delivered a live interactive portfolio that presents the creator's visual work as a cohesive experience.",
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
    review: {
      quote:
        "I loved the modern UI design of my overall portfolio, instead of making a boring website i got an entire visual experience, absolutely loved it.",
      author: "TYzEN Edits",
      role: "YouTube Channel Owner",
    },
  },
  {
    id: "phc",
    index: "003",
    title: "Padmini Homeo Clinic",
    category: "Healthcare UI/UX",
    shortDescription:
      "An accessible, calm clinic website built for a homeopathic practice with treatment information and appointment scheduling.",
    description:
      "A clean, accessible healthcare website built for a homeopathic clinic to help patients find information and schedule appointments with ease. Features a calm visual language, clear navigation, and a responsive layout across devices.",
    problem:
      "Patients needed clear information on homeopathic treatments, clinic timings, and a simple way to request appointments across mobile and desktop.",
    solution:
      "Designed and built a calm, accessible clinic website with structured treatment sections, clinic details, and straightforward appointment scheduling.",
    outcome:
      "Completed clinic build hosted locally for the clinic; not yet published on a public web domain.",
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
      "A full-stack web application for a sports club to manage memberships, events, and community updates.",
    description:
      "A full-stack web application for a sports club enabling members to track events, manage memberships, and stay connected with the community through a mobile-first interface and administrative dashboard.",
    problem:
      "Club organizers needed a unified online hub to coordinate events, keep track of members, and share announcements across mobile and desktop.",
    solution:
      "Built a full-stack web application with member management, event tracking, community updates, and a responsive administrative interface.",
    outcome:
      "Live club portal helping organizers and players stay updated on events and memberships from any device.",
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
