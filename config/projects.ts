import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Work",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

export const projectsConfig: Project[] = [
  {
    id: "coinlect-academy",
    title: "Coinlect Academy",
    tagline: "Crypto and Web3 education for Francophone Africa",
    description:
      "A learning platform that teaches crypto, blockchain and Web3 to Francophone African communities.",
    content:
      "Coinlect Academy is the education arm of Coinlect, built for learners across Senegal, Côte d'Ivoire, Benin, Togo, Gabon, Congo, Burkina Faso and beyond. The platform brings courses, community events and practical crypto guides into one French-first experience.\n\nThe site is built with Next.js and Tailwind CSS, with a fast, responsive layout for desktop and mobile.",
    image: "/projects/coinlect-academy.jpg",
    imageAlt: "Coinlect Academy website preview",
    imageTone: "dark",
    liveUrl: "https://coinlect.org",
    githubUrl: "https://github.com/hkrene/coinlect-",
    tags: ["Next.js", "Tailwind CSS", "EdTech", "Web3"],
    year: 2025,
    status: "shipped",
    category: "EdTech",
    order: 1,
    enabled: true,
  },
  {
    id: "j26-multiservices",
    title: "J26 Multiservices",
    tagline: "Travel and administrative assistance",
    description:
      "A travel agency site for visas, travel support and administrative paperwork.",
    content:
      "J26 Multiservices helps clients plan travel and handle administrative procedures from one place. The site presents the agency's services, answers common questions and makes it easy to get in touch.\n\nBuilt as a fast static site with Tailwind CSS and a small JavaScript layer for contact and interactions.",
    image: "/projects/j26-multiservices.png",
    imageAlt: "J26 Multiservices website preview",
    imageTone: "light",
    liveUrl: "https://www.j26-multiservices.com/",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    year: 2026,
    status: "shipped",
    category: "Services",
    order: 2,
    enabled: true,
  },
  {
    id: "berakah-business",
    title: "Berakah Business",
    tagline: "Agricultural transformation across Africa",
    description:
      "A business site for Berakah, an agribusiness focused on transforming agriculture in Africa.",
    content:
      "Berakah Business connects agricultural ambition with practical support for growers and partners. The site introduces the company, its services and its vision for a stronger agricultural sector.\n\nBuilt with Vite and Tailwind CSS, with a responsive layout and a clean visual story.",
    image: "/projects/berakah-business.png",
    imageAlt: "Berakah Business website preview",
    imageTone: "light",
    liveUrl: "https://berakah-business.com/",
    tags: ["Vite", "Tailwind CSS", "Agribusiness", "Landing page"],
    year: 2026,
    status: "shipped",
    category: "Agribusiness",
    order: 3,
    enabled: true,
  },
  {
    id: "clea",
    title: "Clea",
    tagline: "School management SaaS in DR Congo",
    description:
      "A school management platform that helps schools in DR Congo handle students, classes, staff and daily operations from one place.",
    content:
      "Clea is a school management SaaS built for schools in the DR Congo. It brings student records, class organisation, staff coordination and everyday school administration into a single web app, so school teams spend less time on paperwork and more time with learners.\n\nThe product runs as a hosted web app and is available at clea.up.railway.app.",
    image: "/images/project-favicons/clea-app.png",
    imageAlt: "Clea school management dashboard preview",
    imageTone: "light",
    liveUrl: "https://clea.up.railway.app/",
    tags: ["SaaS", "School management", "EdTech", "Web app"],
    year: 2026,
    status: "shipped",
    category: "EdTech",
    order: 4,
    enabled: true,
  },
  {
    id: "pauvin-eats",
    title: "Pauvin Eats",
    tagline: "Food ordering and delivery in Katanga",
    description:
      "A mobile app for ordering food and tracking delivery across Katanga, DR Congo.",
    content:
      "Pauvin Eats is a mobile-first ordering experience for local restaurants and delivery customers. It covers browsing menus, placing an order and following the delivery from the kitchen to the door.\n\nBuilt with React Native and Expo, with a cloud-backed flow for orders and updates.",
    image: "/projects/pauvin-eats.png",
    imageAlt: "Pauvin Eats mobile app preview",
    imageTone: "light",
    tags: ["React Native", "Expo", "Mobile", "Delivery"],
    year: 2026,
    status: "building",
    category: "Mobile",
    order: 5,
    enabled: true,
  },
  {
    id: "debora-kayembe",
    title: "Débora Kayembe Portfolio",
    tagline: "Official portfolio for a human rights lawyer",
    description:
      "A personal portfolio for Débora Kayembe, sharing her work as a lawyer, linguist and activist.",
    content:
      "A profile site for Débora Kayembe that brings her biography, achievements and public work into a single, readable portfolio. The layout puts the writing and milestones first, with a calm visual rhythm on every screen size.\n\nBuilt with React, Tailwind CSS and deployed on Netlify.",
    image: "/projects/debora-kayembe.png",
    imageAlt: "Débora Kayembe portfolio website preview",
    imageTone: "dark",
    liveUrl: "https://deborakayembe.netlify.app/",
    tags: ["React", "Tailwind CSS", "Netlify", "Portfolio"],
    year: 2025,
    status: "shipped",
    category: "Portfolio",
    order: 6,
    enabled: true,
  },
];
