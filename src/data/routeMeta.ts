export interface RouteMeta {
  route: string;
  title: string;
  description: string;
}

export const ROUTE_META = {
  home: {
    route: '',
    title: 'Micah Samter | UX Portfolio',
    description:
      'Micah Samter — UX Generalist based in Atlanta, Georgia. Designing intuitive, accessible digital experiences grounded in user research.',
  },
  work: {
    route: 'work',
    title: 'Work — Micah Samter | UX Portfolio',
    description:
      'Selected UX research, mobile app, and website redesign case studies by Micah Samter.',
  },
  about: {
    route: 'about',
    title: 'About — Micah Samter | UX Portfolio',
    description:
      'About Micah Samter, UX Generalist in Atlanta, Georgia focused on user research, accessibility, and user-centered design.',
  },
  contact: {
    route: 'contact',
    title: 'Contact — Micah Samter | UX Portfolio',
    description:
      'Get in touch with Micah Samter to discuss UX research, product design, and accessibility projects.',
  },
  casestudy1: {
    route: 'casestudy1',
    title: 'WellRead Case Study — Micah Samter | UX Portfolio',
    description:
      'WellRead mobile app UX case study by Micah Samter — user research, wireframes, prototype iterations, and interactive Figma demo.',
  },
  casestudy2: {
    route: 'casestudy2',
    title: 'Backpack Buddies Case Study — Micah Samter | UX Portfolio',
    description:
      'Backpack Buddies non-profit website UI redesign case study by Micah Samter — accessibility research, branding, and Figma prototype.',
  },
  casestudy3: {
    route: 'casestudy3',
    title: 'Department of Energy Case Study — Micah Samter | UX Portfolio',
    description:
      'Department of Energy (Energy.gov) website UI redesign case study by Micah Samter focused on user experience and accessibility.',
  },
  notFound: {
    route: '404',
    title: 'Page Not Found — Micah Samter | UX Portfolio',
    description:
      "The page you requested could not be found on Micah Samter's UX portfolio.",
  },
} as const satisfies Record<string, RouteMeta>;

export const STATIC_ROUTES: RouteMeta[] = [
  ROUTE_META.work,
  ROUTE_META.about,
  ROUTE_META.contact,
  ROUTE_META.casestudy1,
  ROUTE_META.casestudy2,
  ROUTE_META.casestudy3,
];
