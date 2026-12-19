export const PROFILE = {
  firstName: "Mamadou",
  lastName: "Gaye",
  fullName: "Mamadou Gaye",
  monogram: "MG.",
  location: "Dakar, Sénégal",
  school: "Groupe SUPdeCO Dakar",
  status: "Disponible pour opportunités",
  email: "dudugaye24@gmail.com",
  phone: "+221780173490",
  phoneFormatted: "+221 78 017 34 90",
  whatsappUrl: "https://wa.me/221780173490",
  linkedinUrl: "https://www.linkedin.com/in/mamadou-gaye-260ab6453",
  linkedinLabel: "linkedin.com/in/mamadou-gaye-260ab6453",
  campusPhoto: "/images/supdeco-campus.jpg",
  roles: [
    "Développeur Full-Stack",
    "Designer UI/UX",
    "Créateur d'Expériences Web",
    "Étudiant à SUPdeCO Dakar",
  ],
  heroBio:
    "Je conçois des interfaces web modernes, rapides et immersives — de la maquette UI/UX au déploiement Full-Stack. Basé à Dakar, animé par l'exigence visuelle et le travail d'équipe.",
  aboutTitle: "Transformer des idées ambitieuses en expériences digitales mémorables.",
  aboutParagraphs: [
    "Étudiant au Groupe SUPdeCO Dakar et passionné par les technologies du web, j'allie sens esthétique et rigueur technique pour créer des applications fluides, expressives et utiles.",
    "Convaincu que les meilleurs projets naissent de la collaboration, j'apprécie particulièrement travailler en équipe, résoudre des problèmes concrets et apprendre continuellement au contact de nouveaux défis.",
  ],
};

export const HIGHLIGHTS = [
  {
    value: "SUPdeCO",
    label: "Formation",
    detail: "Groupe SUPdeCO Dakar",
    accent: "violet",
  },
  {
    value: "Full-Stack",
    label: "Spécialité",
    detail: "React • Node.js • TypeScript",
    accent: "cyan",
  },
  {
    value: "Dakar, SN",
    label: "Localisation",
    detail: "Présentiel & Télétravail",
    accent: "pink",
  },
];

export const MARQUEE_ITEMS = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "UI / UX Design",
  "Responsive Web",
  "API REST",
  "Figma",
  "Git & GitHub",
];

export interface SkillService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: "violet" | "cyan" | "pink" | "emerald";
}

export const SERVICES: SkillService[] = [
  {
    id: "frontend",
    index: "01",
    title: "Développement Frontend",
    subtitle: "Interfaces modernes & rapides",
    description:
      "Création d'applications web interactives, animées et parfaitement adaptatives (mobile, tablette, desktop) avec un code propre et maintenable.",
    tags: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    accent: "violet",
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Bases de données",
    subtitle: "Architectures fiables & APIs",
    description:
      "Conception de serveurs performants, d'APIs REST sécurisées et de modèles de données relationnels ou NoSQL pour alimenter vos applications.",
    tags: ["Node.js", "Express.js", "PHP", "MySQL", "MongoDB", "API REST"],
    accent: "cyan",
  },
  {
    id: "design",
    index: "03",
    title: "Design UI/UX & Motion",
    subtitle: "Esthétique & expérience fluide",
    description:
      "Élaboration d'identités visuelles fortes, de maquettes soignées et de micro-interactions qui rendent chaque produit intuitif et engageant.",
    tags: ["Figma", "UI Design", "UX Research", "Design Systems", "Animations"],
    accent: "pink",
  },
  {
    id: "solutions",
    index: "04",
    title: "Solutions Web & Collaboration",
    subtitle: "De l'idée à la mise en ligne",
    description:
      "Accompagnement complet sur les sites vitrines, plateformes étudiantes ou tableaux de bord métiers avec une méthode agile et orientée résultats.",
    tags: ["Performance", "SEO", "Travail d'équipe", "Git", "Déploiement"],
    accent: "emerald",
  },
];

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  badges: string[];
  active?: boolean;
}

export const TIMELINE: TimelineItem[] = [
  {
    period: "En cours",
    role: "Formation & Projets Collaboratifs",
    organization: "Groupe SUPdeCO Dakar",
    description:
      "Développement de compétences solides en informatique, gestion de projet et innovation digitale au sein d'une promotion dynamique et engagée à Dakar.",
    badges: ["Campus Dakar", "Travail d'équipe", "Projets"],
    active: true,
  },
  {
    period: "Pratique",
    role: "Développement Web Full-Stack",
    organization: "Auto-formation & Réalisations",
    description:
      "Création continue d'interfaces modernes, d'APIs REST et d'applications complètes autour de l'écosystème JavaScript/TypeScript, React, Next.js, Node.js et SQL/NoSQL.",
    badges: ["React", "TypeScript", "Node.js", "Databases"],
  },
  {
    period: "Ouvert",
    role: "Stages, Missions & Collaborations",
    organization: "Disponible immédiatement",
    description:
      "À la recherche d'opportunités stimulantes (stage, alternance, projet freelance ou collaboration tech) pour apporter créativité, énergie et rigueur à une équipe ambitieuse.",
    badges: ["Dakar", "Remote", "Disponible"],
  },
];

export type ProjectCategory = "Tous" | "Web App" | "Full-Stack" | "UI/UX";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "Tous">;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  tools: string[];
  gradient: string;
  accentColor: string;
  mockupType: "dashboard" | "campus" | "ecommerce" | "portfolio" | "chat" | "finance";
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "pulse-analytics",
    index: "01",
    title: "PulseBoard Analytics",
    category: "Full-Stack",
    badge: "Concept • Démo",
    tagline: "Tableau de bord décisionnel temps réel",
    description:
      "Interface d'analyse interactive pensée pour visualiser des indicateurs clés, suivre des objectifs mensuels et gérer des rapports d'équipe en un clin d'œil.",
    features: [
      "Graphiques dynamiques & filtres par période",
      "Mode sombre haute lisibilité",
      "Architecture API REST modulaire",
    ],
    tools: ["React", "TypeScript", "Node.js", "MongoDB"],
    gradient: "linear-gradient(135deg, #2e1065 0%, #4c1d95 45%, #0e7490 100%)",
    accentColor: "#a78bfa",
    mockupType: "dashboard",
  },
  {
    id: "campus-hub",
    index: "02",
    title: "CampusHub Dakar",
    category: "Web App",
    badge: "Projet concept",
    tagline: "Plateforme collaborative pour étudiants",
    description:
      "Espace centralisé permettant de partager des ressources, organiser les travaux de groupe, suivre les événements du campus et faciliter l'entraide entre promotions.",
    features: [
      "Espace groupes & partage de notes",
      "Calendrier d'événements et rappels",
      "Interface pensée mobile-first",
    ],
    tools: ["Next.js", "TypeScript", "Express.js", "MySQL"],
    gradient: "linear-gradient(135deg, #083344 0%, #155e75 50%, #3b0764 100%)",
    accentColor: "#22d3ee",
    mockupType: "campus",
  },
  {
    id: "teranga-shop",
    index: "03",
    title: "Teranga Market",
    category: "Full-Stack",
    badge: "Concept • E-commerce",
    tagline: "Expérience e-commerce moderne & locale",
    description:
      "Vitrine marchande rapide mettant en valeur les créateurs et produits locaux avec panier fluide, filtres intelligents et parcours d'achat simplifié.",
    features: [
      "Catalogue filtrable et recherche instantanée",
      "Gestion du panier & récapitulatif clair",
      "Design éditorial chaleureux",
    ],
    tools: ["React", "Node.js", "Express.js", "MongoDB"],
    gradient: "linear-gradient(135deg, #4a044e 0%, #86198f 48%, #312e81 100%)",
    accentColor: "#f472b6",
    mockupType: "ecommerce",
  },
  {
    id: "aurora-studio",
    index: "04",
    title: "Aurora UI System",
    category: "UI/UX",
    badge: "Design System",
    tagline: "Système de composants sombres & glassmorphiques",
    description:
      "Collection cohérente de boutons, cartes, formulaires, modales et tokens typographiques conçue pour accélérer le prototypage d'interfaces web haut de gamme.",
    features: [
      "Palette accessible & contrastes maîtrisés",
      "Composants réutilisables et documentés",
      "Micro-interactions fluides à 60 fps",
    ],
    tools: ["Figma", "CSS3", "React", "TypeScript"],
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #701a75 100%)",
    accentColor: "#c084fc",
    mockupType: "portfolio",
  },
  {
    id: "nexa-chat",
    index: "05",
    title: "NexaConnect",
    category: "Web App",
    badge: "Concept • Messagerie",
    tagline: "Messagerie d'équipe claire et réactive",
    description:
      "Application web d'échanges instantanés structurée par canaux thématiques, notifications discrètes et partage rapide de fichiers pour équipes projet.",
    features: [
      "Canaux organisés par projet",
      "Statuts en ligne & recherche rapide",
      "Ergonomie inspirée des meilleurs outils SaaS",
    ],
    tools: ["React", "TypeScript", "Node.js", "Express.js"],
    gradient: "linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #1e1b4b 100%)",
    accentColor: "#34d399",
    mockupType: "chat",
  },
  {
    id: "sunupay-ui",
    index: "06",
    title: "SunuFlow Mobile Web",
    category: "UI/UX",
    badge: "Maquette interactive",
    tagline: "Suivi budgétaire simple et intuitif",
    description:
      "Conception d'une interface claire de gestion des dépenses quotidiennes, d'objectifs d'épargne et de statistiques mensuelles lisibles sur smartphone.",
    features: [
      "Vue solde & objectifs visuels",
      "Catégorisation automatique des dépenses",
      "Parcours pensé pour une prise en main immédiate",
    ],
    tools: ["Figma", "UI/UX", "JavaScript", "React"],
    gradient: "linear-gradient(135deg, #172554 0%, #1d4ed8 45%, #581c87 100%)",
    accentColor: "#60a5fa",
    mockupType: "finance",
  },
];

export const TECH_STACK = [
  { name: "React", role: "Frontend UI", image: "/images/react2.webp", color: "#61dafb" },
  { name: "Next.js", role: "Framework React", image: "/images/next2.webp", color: "#e2e8f0" },
  { name: "TypeScript", role: "Typage & Qualité", image: "/images/typescript.webp", color: "#3b82f6" },
  { name: "JavaScript", role: "Logique Web", image: "/images/javascript.webp", color: "#facc15" },
  { name: "Node.js", role: "Runtime Backend", image: "/images/node2.webp", color: "#4ade80" },
  { name: "Express.js", role: "APIs REST", image: "/images/express.webp", color: "#cbd5e1" },
  { name: "MongoDB", role: "Base NoSQL", image: "/images/mongo.webp", color: "#22c55e" },
  { name: "MySQL", role: "Base SQL", image: "/images/mysql.webp", color: "#38bdf8" },
];
