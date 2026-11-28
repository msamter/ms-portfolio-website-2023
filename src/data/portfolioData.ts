export interface UxSkill {
  index: string;
  title: string;
  description: string;
}

export interface PrototypeIteration {
  index: string;
  title: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudyNavLink {
  to: string;
  label: string;
  ariaLabel: string;
  direction?: 'prev' | 'next';
}

export interface CaseStudy {
  id: 'casestudy1' | 'casestudy2' | 'casestudy3';
  slug: string;
  pageTitle: string;
  metaDescription: string;
  kicker: string;
  homeTitle: string;
  title: string;
  homeDescription: string;
  workDescription: string;
  lead: string;
  homeButtonAriaLabel: string;
  workButtonAriaLabel: string;
  heroImage: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  problemStatement: string;
  solution: string;
  myRole: string;
  iterations?: PrototypeIteration[];
  prototypeDescription: string;
  prototypeIframeTitle: string;
  prototypeEmbedUrl: string;
  tools: string[];
  prevLink: CaseStudyNavLink;
  nextLink: CaseStudyNavLink;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  ariaLabel: string;
  title?: string;
  external: boolean;
}

export interface SitemapEntry {
  to: string;
  title: string;
  description: string;
  ariaLabel?: string;
  isExternalFile?: boolean;
}

export const SITE_EMAIL = 'micah.samter@proton.me';

export const HOME_UX_SKILLS: UxSkill[] = [
  {
    index: '01',
    title: 'User Research',
    description:
      'Qualitative & quantitative research methodologies inform my design decisions and improve the user experience.',
  },
  {
    index: '02',
    title: 'User-Centered Design',
    description:
      'My approach takes into consideration all aspects of the people using products I design.',
  },
  {
    index: '03',
    title: 'Wireframing & Prototyping',
    description:
      'I create wireframes and prototypes to quickly and efficiently test and iterate on design concepts.',
  },
  {
    index: '04',
    title: 'Figma',
    description:
      'Huge fan of Figma and FigJam for collaborating on research and designs.',
  },
];

export const ABOUT_UX_SKILLS: UxSkill[] = [
  {
    index: '01',
    title: 'User Research',
    description:
      'Qualitative & quantitative research methodologies inform my design decisions and improve the user experience.',
  },
  {
    index: '02',
    title: 'User-Centered Design',
    description:
      'My approach takes into consideration all aspects of the people using the products I design.',
  },
  {
    index: '03',
    title: 'Wireframing & Prototyping',
    description:
      'I create wireframes and prototypes to quickly and efficiently test and iterate on design concepts.',
  },
  {
    index: '04',
    title: 'Figma',
    description:
      'Huge fan of Figma and FigJam for collaborating on research synthesis, wireframes, and interactive designs.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'casestudy1',
    slug: '/casestudy1',
    pageTitle: 'WellRead Case Study — Micah Samter | UX Portfolio',
    metaDescription:
      'WellRead mobile app UX case study by Micah Samter — user research, wireframes, prototype iterations, and interactive Figma demo.',
    kicker: 'Mobile App Case Study Team Project',
    homeTitle: 'WellRead',
    title: 'WellRead',
    homeDescription:
      'WellRead provides a curated list of top-rated books and allows users to find books in their local communities for book swaps and book clubs.',
    workDescription:
      'WellRead provides a curated list of top-rated books and allows users to find books in their local communities for book swaps and book clubs.',
    lead: 'WellRead provides a curated list of top-rated books and allows users to find books in their local communities for book swaps and book clubs.',
    homeButtonAriaLabel: 'View WellRead mobile app case study',
    workButtonAriaLabel: 'View WellRead mobile app case study',
    heroImage: '/images/wellread.svg',
    heroAlt:
      'WellRead mobile app UI mockup displaying curated book discovery and local reading community screens',
    heroWidth: 492,
    heroHeight: 256,
    problemStatement:
      'Users want to read more but do not know where to begin finding their particular taste in books as well as local book-reading communities.',
    solution:
      'WellRead provides a curated list of top-rated books and allows users to find books in their local communities, book swaps, book clubs, and independent book stores.',
    myRole:
      'I played multiple roles at times on the project. At times I was a product manager and organized our deliverables and timelines to ensure we met deadlines. I conducted a range of research including a survey, social science research on the population, a user research plan, and usability testing. I sketched and designed Figma wireframes for onboarding and individual book detail screens, and contributed to the mid- and high-fidelity prototypes and branding for the app.',
    iterations: [
      {
        index: '01',
        title: 'Low Fidelity Prototype',
        image: '/images/prototype-l.jpg',
        alt: 'WellRead low-fidelity wireframe prototype showing initial mobile screen layouts and onboarding flow',
        width: 1427,
        height: 591,
      },
      {
        index: '02',
        title: 'Mid Fidelity Prototype',
        image: '/images/prototype-m.jpg',
        alt: 'WellRead mid-fidelity wireframe prototype detailing book discovery, local book swaps, and detail views',
        width: 1023,
        height: 768,
      },
      {
        index: '03',
        title: 'High Fidelity Prototype',
        image: '/images/prototype-h.jpg',
        alt: 'WellRead high-fidelity visual mobile prototype featuring final branding, typography, and book detail screens',
        width: 875,
        height: 804,
      },
    ],
    prototypeDescription:
      'Demo of the interactive Figma prototype for the WellRead mobile app.',
    prototypeIframeTitle: 'WellRead Figma Clickable Prototype',
    prototypeEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FiQQcBf5bsWWrC2NGzIGBcy%2FM5-%257C-GP1-%257C-Wireframe-Prototype%3Fpage-id%3D2%253A3%26node-id%3D159%253A2064%26viewport%3D352%252C529%252C0.07%26scaling%3Dmin-zoom%26starting-point-node-id%3D159%253A2062',
    tools: ['Figma', 'FigJam', 'Miro', 'Trello', 'Google Workspace'],
    prevLink: {
      to: '/work',
      label: 'View All Projects',
      ariaLabel: 'View all UX projects',
      direction: 'prev',
    },
    nextLink: {
      to: '/casestudy2',
      label: 'Next: Backpack Buddies',
      ariaLabel: 'Next case study: Backpack Buddies',
      direction: 'next',
    },
  },
  {
    id: 'casestudy2',
    slug: '/casestudy2',
    pageTitle: 'Backpack Buddies Case Study — Micah Samter | UX Portfolio',
    metaDescription:
      'Backpack Buddies non-profit website UI redesign case study by Micah Samter — accessibility research, branding, and Figma prototype.',
    kicker: 'Non-profit Website UI Redesign Team Project',
    homeTitle: 'Backpack Buddies',
    title: 'Backpack Buddies',
    homeDescription:
      'A great organization that helps children get meals on the weekends.',
    workDescription:
      'Great organization that helps children get meals on the weekends.',
    lead: 'A great organization that helps children get meals on the weekends.',
    homeButtonAriaLabel: 'View Backpack Buddies website redesign case study',
    workButtonAriaLabel: 'View Backpack Buddies website redesign case study',
    heroImage: '/images/backpackbuddies.svg',
    heroAlt:
      'Backpack Buddies non-profit responsive website redesign mockup shown on desktop and mobile devices',
    heroWidth: 512,
    heroHeight: 256,
    problemStatement:
      'Small, nonprofit organizations do not usually have time or skill sets to develop clear websites to promote their mission and gain volunteers and donations.',
    solution:
      'A simple redesign will help to make the website more understandable with clearer verbiage and better placement of buttons.',
    myRole:
      'My role was as a UX/UI designer. I played a large part in developing our color palette, typography, and branding. I designed the sketches of our navigation header and footer and wireframed them in Figma, contributed to the interactive prototype, and conducted academic research into accessibility for UI design to present to my team.',
    prototypeDescription:
      'Demo of the interactive Figma prototype for the redesigned Backpack Buddies website.',
    prototypeIframeTitle: 'Backpack Buddies Figma Clickable Prototype',
    prototypeEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F7vVJPZRcPHFa3sE9Pr8Oyc%2FGP2-%257C-Presentation-File%3Fpage-id%3D0%253A1%26type%3Ddesign%26node-id%3D1-914%26viewport%3D728%252C132%252C0.09%26scaling%3Dmin-zoom%26starting-point-node-id%3D1%253A914%26show-proto-sidebar%3D1',
    tools: ['Figma', 'FigJam', 'Miro', 'Trello', 'Google Workspace'],
    prevLink: {
      to: '/casestudy1',
      label: 'Previous: WellRead',
      ariaLabel: 'Previous case study: WellRead',
      direction: 'prev',
    },
    nextLink: {
      to: '/casestudy3',
      label: 'Next: Department of Energy',
      ariaLabel: 'Next case study: Department of Energy',
      direction: 'next',
    },
  },
  {
    id: 'casestudy3',
    slug: '/casestudy3',
    pageTitle: 'Department of Energy Case Study — Micah Samter | UX Portfolio',
    metaDescription:
      'Department of Energy (Energy.gov) website UI redesign case study by Micah Samter focused on user experience and accessibility.',
    kicker: 'Government Agency Website UI Redesign',
    homeTitle: 'Energy.gov',
    title: 'Department of Energy',
    homeDescription:
      "The redesign of the government agency's website is a step towards improving user experience and accessibility, and the agency should continue to explore new and innovative ways to enhance its services and support users.",
    workDescription:
      "The redesign of the government agency's website is a step towards improving user experience and accessibility.",
    lead: "The redesign of the government agency's website is a step towards improving user experience and accessibility, and the agency should continue to explore new and innovative ways to enhance its services and support users.",
    homeButtonAriaLabel: 'View Energy.gov website redesign case study',
    workButtonAriaLabel: 'View Department of Energy website redesign case study',
    heroImage: '/images/energy.svg',
    heroAlt:
      'Department of Energy (Energy.gov) responsive website redesign mockup shown on desktop and mobile devices',
    heroWidth: 512,
    heroHeight: 256,
    problemStatement:
      "The government agency's website was outdated and difficult to navigate, resulting in low user engagement and satisfaction.",
    solution:
      'Redesign the website, incorporating user-centered design principles and adhering to the latest design standards and accessibility guidelines. The goal was to create a user-friendly and accessible website that streamlined the user journey and enhanced user satisfaction and engagement.',
    myRole:
      "I was responsible for the design of the website's user interface, ensuring that the design adhered to the latest design standards and accessibility guidelines. I worked independently, using my design skills to create a visually appealing and user-friendly website.",
    prototypeDescription:
      'Demo of the interactive Figma prototype for the redesigned Energy.gov experience.',
    prototypeIframeTitle: 'Department of Energy Figma Clickable Prototype',
    prototypeEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FBsfb2IotVOBfHmi5eN6PNG%2FModule-11-12-Challenge-Design-File%3Fpage-id%3D0%253A1%26type%3Ddesign%26node-id%3D39-3492%26viewport%3D902%252C249%252C0.09%26scaling%3Dmin-zoom%26starting-point-node-id%3D39%253A3492%26show-proto-sidebar%3D1',
    tools: ['Figma', 'FigJam', 'InVision', 'Adobe Color', 'Google Workspace'],
    prevLink: {
      to: '/casestudy2',
      label: 'Previous: Backpack Buddies',
      ariaLabel: 'Previous case study: Backpack Buddies',
      direction: 'prev',
    },
    nextLink: {
      to: '/work',
      label: 'View All Projects',
      ariaLabel: 'View all UX projects',
    },
  },
];

export const CASE_STUDIES_BY_ID: Record<CaseStudy['id'], CaseStudy> = {
  casestudy1: CASE_STUDIES[0],
  casestudy2: CASE_STUDIES[1],
  casestudy3: CASE_STUDIES[2],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Email',
    href: `mailto:${SITE_EMAIL}`,
    icon: '/images/mail.svg',
    ariaLabel: `Email Micah Samter at ${SITE_EMAIL}`,
    title: SITE_EMAIL,
    external: false,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/micahsamter/',
    icon: '/images/linkedin.svg',
    ariaLabel: 'Visit Micah Samter on LinkedIn (opens in a new tab)',
    external: true,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/msamter',
    icon: '/images/github.svg',
    ariaLabel: 'Visit Micah Samter on GitHub (opens in a new tab)',
    external: true,
  },
];

export const SITEMAP_PRIMARY_PAGES: SitemapEntry[] = [
  {
    to: '/',
    title: 'Home',
    description: 'Portfolio overview, UX skills, and featured projects.',
  },
  {
    to: '/work',
    title: 'Work',
    description:
      'Selected UX research, mobile app, and web redesign case studies.',
  },
  {
    to: '/about',
    title: 'About',
    description: 'Background, UX philosophy, and core design capabilities.',
  },
  {
    to: '/contact',
    title: 'Contact',
    description: 'Get in touch to discuss UX research and product design.',
  },
];

export const SITEMAP_RESOURCES: SitemapEntry[] = [
  {
    to: '/casestudy1',
    title: 'WellRead',
    description: 'Mobile App Case Study Team Project',
  },
  {
    to: '/casestudy2',
    title: 'Backpack Buddies',
    description: 'Non-profit Website UI Redesign Team Project',
  },
  {
    to: '/casestudy3',
    title: 'Department of Energy',
    description: 'Government Agency Website UI Redesign',
  },
  {
    to: '/sitemap.xml',
    title: 'XML Sitemap',
    description: 'Machine-readable sitemap for search engines.',
    ariaLabel: 'Open XML Sitemap for search engines',
    isExternalFile: true,
  },
];
