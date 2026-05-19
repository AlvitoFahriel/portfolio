import {
  Database,
  Layers3,
  Mail,
  Server,
  TerminalSquare
} from "lucide-react";
import { LinkedInMark } from "@/components/linkedin-mark";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const storyFrames = [
  {
    eyebrow: "01 / Study",
    title: "Informatics student at Sebelas Maret University.",
    copy: "Currently in the 8th semester with a 3.66 GPA."
  },
  {
    eyebrow: "02 / Web",
    title: "Interested in web programming and frontend development.",
    copy: "I have worked with HTML, CSS, JavaScript, PHP, SQL, Laravel, and responsive web layouts."
  },
  {
    eyebrow: "03 / Machine Learning",
    title: "Also learning machine learning through Bangkit and capstone work.",
    copy: "My ML experience includes Python, TensorFlow, data preprocessing, model tuning, testing, and evaluation."
  },
  {
    eyebrow: "04 / Goal",
    title: "Looking for chances to keep growing through real projects.",
    copy: "I want to contribute as a web developer and AI enthusiast while continuing to improve my technical and problem-solving skills."
  }
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: Layers3,
    skills: [
      { name: "HTML", level: "Advanced" },
      { name: "CSS", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
      { name: "React", level: "Intermediate" },
      { name: "Tailwind CSS", level: "Intermediate" }
    ]
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Laravel", level: "Intermediate" },
      { name: "PHP", level: "Intermediate" },
      { name: "SQL", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" }
    ]
  },
  {
    title: "AI & Data",
    icon: Database,
    skills: [
      { name: "Python", level: "Intermediate" },
      { name: "TensorFlow", level: "Intermediate" },
      { name: "Machine Learning", level: "Intermediate" }
    ]
  },
  {
    title: "Tools",
    icon: TerminalSquare,
    skills: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "Google Colabs", level: "Intermediate" },
      { name: "Jupyter Notebook", level: "Intermediate" },
      { name: "VSCode", level: "Intermediate" },
      { name: "Figma", level: "Intermediate" },
      { name: "Trello", level: "Intermediate" },
    ]
  }
];

type Project = {
  title: string;
  description: string;
  stack: string[];
  role: string;
  accent: string;
  github: string;
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [

  {
    title: "Outdoor Equipment Rental Website",
    description:
      "A rental platform for outdoor equipment with product listings, booking flow, and rental details to help users reserve gear online.",
    stack: ["HTML", "CSS", "JavaScript", "Figma"],
    role: "Frontend & Documentation",
    accent: "from-stone-300/20 via-red-950/20 to-neutral-950",
    github: "https://github.com/ChofifatulH/RPL_tugas_besar",
    image: "/project-outdoor.png",
    imageAlt: "Outdoor equipment rental website preview"
  },
  {
    title: "Waste Classification ML Model",
    description:
      "A machine learning model that classifies waste types to support sorting and recycling workflows.",
    stack: ["Python", "TensorFlow", "Machine Learning"],
    role: "Machine Learning Developer",
    accent: "from-neutral-200/15 via-stone-700/20 to-black",
    github: "https://github.com/capstonec242ps168",
    image: "/project-refind.png",
    imageAlt: "Refind app preview"
  },
  {
    title: "Event Ticket Booking Website",
    description:
      "A ticket booking platform for events, enabling users to browse events, place orders, and manage ticket purchases online.",
    stack: ["Laravel", "PHP", "SQL", "JavaScript"],
    role: "Frontend Developer",
    accent: "from-zinc-100/15 via-red-900/15 to-stone-950",
    github: "https://github.com/agungbudisan/PPL-A_sistem_pemesanan_dan_pengelolaan_tiket_Event4U",
    image: "/project-event4u.png",
    imageAlt: "Event4U ticket booking preview"
  },
  {
    title: "Solo Technopark E-commerce Website",
    description:
      "An e-commerce storefront for Solo Technopark products with catalog browsing and shopping features.",
    stack: ["React", "JavaScript", "CSS", "E-commerce"],
    role: "Web Developer",
    accent: "from-stone-400/20 via-neutral-700/20 to-zinc-950",
    github: "https://github.com/septidwisupriati1/feecommerceidt",
    image: "/project-stpecom.png",
    imageAlt: "Solo Technopark e-commerce preview"
  },
  {
    title: "SignPdfQuick - Sign PDF Online Free",
    description:
      "Sign PDF Online Free. Upload, draw a signature, place it, and download in seconds. No login, no watermark, 100% private. Everything runs in your browser.",
    stack: ["JavaScript", "PDF", "Web App"],
    role: "Web Developer",
    accent: "from-zinc-100/15 via-red-900/15 to-stone-950",
    github: "https://github.com/AlvitoFahriel/signpdfquick",
    image: "/project-signpdfquick.png",
    imageAlt: "SignPdfQuick preview"
  },
  {
    title: "CIZO - Monochrome Classic Zone",
    description:
      "A monochrome fashion for a brand manifesto, gallery, and a minimal product showcase for quiet luxury.",
    stack: ["Next.js", "React", "TypeScript"],
    role: "Frontend Developer",
    accent: "from-neutral-200/15 via-zinc-800/25 to-black",
    github: "https://github.com/AlvitoFahriel/CIZO-MonochromeZone",
    image: "/project-cizo.png",
    imageAlt: "CIZO Monochrome Zone preview"
  }
];

export const experiences = [
  {
    year: "2022 - Present",
    badge: "UNS",
    role: "Informatics Student, Sebelas Maret University",
    description:
      "Faculty of Information Technology and Data Science, Surakarta. Current GPA 3.66 with coursework in programming, data structures, databases, software engineering, web programming, and machine learning."
  },
  {
    year: "August 2024 - January 2025",
    badge: "ML",
    role: "Independent Study, Bangkit Academy",
    description:
      "Joined the Machine Learning learning path, strengthening Python, TensorFlow, data preprocessing, model training, evaluation, and applied AI project development."
  },
  {
    year: "December 2025 - February 2026",
    badge: "STP",
    role: "Web Developer Intern, Solo Technopark",
    description:
      "Worked on an e-commerce website by designing and developing responsive frontend interfaces, integrating pages with backend APIs, and assisting functionality testing."
  }
];

export const contactLinks = [
  { label: "GitHub", href: "https://github.com/AlvitoFahriel" },
  { label: "Email", href: "mailto:alvitomuh@gmail.com", icon: Mail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alvito-fahriel", icon: LinkedInMark }
];
