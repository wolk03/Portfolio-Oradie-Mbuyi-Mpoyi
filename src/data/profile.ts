export const profile = {
  name: 'Oradie Mbuyi',
  role: 'Ingénieur logiciel',
  city: 'Lubumbashi',
  country: 'RDC',
  motto: 'Build. Innovate. Inspire.',
};

export const links = {
  email: 'oraclembuyi51@gmail.com',
  github: 'https://github.com/wolk03',
  linkedin: 'https://www.linkedin.com/in/oracle-mbuyi-65243633b/',
  whatsapp: 'https://wa.me/243842488528',
  cv: '/cv-oradie-mbuyi.pdf',
  omnicom: 'https://omnicom-nt.com',
};

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  focus?: string;
}

export interface Project {
  image?: Photo;
  title: string;
  kind: string;
  period?: string;
  summary: string;
  details: string[];
  stack: string[];
  status?: string;
  url?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    title: 'DiagIA',
    kind: 'Santé, deep learning',
    image: {
      src: '/images/diagia-presentation.jpg',
      alt: "Oradie présente DiagIA devant l'écran affichant un rapport de diagnostic",
      width: 1080,
      height: 720,
    },
    summary:
      "Aide au diagnostic sur radiographies thoraciques. Le modèle classe chaque radio en trois catégories : pneumonie, COVID-19 ou normale.",
    details: [
      'Classification par transfer learning sur DenseNet121 (TensorFlow / Keras)',
      'API FastAPI, interface React + TypeScript, base PostgreSQL, déploiement Docker',
      'Gestion des médecins et des patients, historique des examens, rapports',
    ],
    stack: ['Python', 'TensorFlow', 'FastAPI', 'React', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Lona Universe ERP',
    kind: 'Logiciel de gestion',
    period: '2025 – 2026',
    image: {
      src: '/images/lona-erp-code.jpg',
      alt: 'Ordinateur portable affichant le code du projet Lona',
      width: 810,
      height: 1080,
      focus: '50% 52%',
    },
    summary:
      "ERP construit pendant mon stage à la Fondation LONA, à Kinshasa, pour sortir la gestion administrative et budgétaire des tableurs et du papier.",
    details: [
      'Analyse des besoins avec les équipes, puis modélisation UML du système',
      'Back-end Java / Spring Boot, API REST, migrations de base avec Flyway',
      'Modules budget, finances, centralisation des données et reporting',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Flyway'],
  },
  {
    title: 'UPL-Bot',
    kind: 'Chatbot, IA générative',
    period: '2024 – 2025',
    summary:
      "Assistant conversationnel pour les étudiants de l'Université Protestante de Lubumbashi : inscriptions, frais, organisation, questions fréquentes. Projet de fin d'année de Bac 3.",
    details: [
      "Version web Flask : réponses par RAG (LangChain, index FAISS, Gemini) sur une base de connaissances de l'université",
      'Comptes utilisateurs, confirmation par email, historique des conversations',
      "Première version mobile en React Native (Expo) avec une API Express / TypeORM / MySQL et authentification JWT",
    ],
    stack: ['Python', 'Flask', 'LangChain', 'Gemini', 'React Native', 'Node.js', 'MySQL'],
    repo: 'https://github.com/wolk03/dernier-minute',
  },
  {
    title: 'Student Connect',
    kind: 'Plateforme EdTech',
    status: 'en conception',
    summary:
      'Une plateforme qui met en relation étudiants, établissements et opportunités (stages, projets), avec un assistant basé sur Gemini.',
    details: ['Prévue en Next.js, Node.js et MongoDB'],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Gemini'],
  },
  {
    title: 'Wolk Vision',
    kind: 'Studio créatif',
    image: {
      src: '/images/wolk-vision-montage.jpg',
      alt: 'Poste de montage vidéo avec deux ordinateurs et un écran de timeline',
      width: 607,
      height: 1080,
      focus: '60% 36%',
    },
    summary:
      "Mon activité de création à côté du développement : identités visuelles, affiches, montage vidéo et petits sites vitrines.",
    details: [],
    stack: ['Figma', 'Montage vidéo', 'Identité visuelle'],
  },
];

export const gallery: Photo[] = [
  {
    src: '/images/diagia-oral.jpg',
    alt: 'Oradie prend la parole derrière un pupitre',
    width: 862,
    height: 1080,
    caption: 'Présentation de DiagIA à l’UPL',
  },
  {
    src: '/images/diagia-demo.jpg',
    alt: "Oradie se retourne vers l'écran pendant la démonstration",
    width: 1080,
    height: 720,
    caption: 'Démonstration en direct',
  },
  {
    src: '/images/excellentia-equipe.jpg',
    alt: "Bénévoles d'Excellentia RDC travaillant sur des ordinateurs sous une tente",
    width: 1080,
    height: 721,
    caption: 'Bénévolat avec Excellentia RDC',
  },
  {
    src: '/images/excellentia-stand.jpg',
    alt: "Stand d'accueil d'Excellentia RDC sous une tente",
    width: 1080,
    height: 721,
    caption: 'Accueil des participants, Excellentia RDC',
  },
];

export interface Experience {
  period: string;
  role: string;
  org: string;
  place?: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    period: '2025 – 2026',
    role: 'Stagiaire développeur ERP',
    org: 'Fondation LONA',
    place: 'Kinshasa',
    points: [
      "Conception et développement d'un ERP pour la gestion interne de la fondation",
      'Analyse des besoins, proposition de la solution et modélisation du système',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'IT Support & Infrastructure',
    org: 'Université Protestante de Lubumbashi',
    place: 'Lubumbashi',
    points: [
      'Mise en place et optimisation du réseau Internet sur le campus',
      'Installation et maintenance de la vidéosurveillance IP',
      'Diagnostic des pannes matérielles et logicielles, support aux utilisateurs',
    ],
  },
  {
    period: '2023 – 2024',
    role: 'Formation CCTV',
    org: 'Hikvision',
    points: ['Caméras IP, paramétrage DVR / NVR, configuration réseau et accès à distance'],
  },
  {
    period: 'Bénévolat',
    role: 'Bénévole',
    org: 'Excellentia RDC',
    points: ['Programmes éducatifs et communautaires pour les jeunes'],
  },
];

export const education = {
  period: '2022 – 2026',
  degree: 'Bac+4 en génie logiciel',
  school: 'Université Protestante de Lubumbashi',
};

export const skills: { label: string; items: string[] }[] = [
  { label: 'Langages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'PHP', 'SQL'] },
  { label: 'Web & mobile', items: ['React', 'Next.js', 'React Native', 'Flutter', 'Tailwind CSS'] },
  { label: 'Back-end', items: ['Node.js', 'FastAPI', 'Spring Boot', 'API REST'] },
  { label: 'Données', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { label: 'IA', items: ['TensorFlow / Keras', 'Computer vision', 'OpenCV', 'Chatbots', 'RAG'] },
  { label: 'Outils & infra', items: ['Git', 'Docker', 'Linux', 'Nginx', 'Réseaux', 'CCTV Hikvision'] },
  { label: 'Conception', items: ['UML', 'Modélisation orientée objet', 'Figma'] },
];

export const languages = ['Français (courant)', 'Lingala', 'Swahili', 'Anglais (en progression)'];
