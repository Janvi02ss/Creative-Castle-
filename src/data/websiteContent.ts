export type ServiceId =
  | 'logo-design'
  | 'brand-identity'
  | 'ui-ux-design'
  | 'website-design'
  | 'social-media'
  | 'print-design';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  name: string;
  description: string;
  cardTheme: 'pink-soft' | 'lemon' | 'pink-bold' | 'cream-pink' | 'lemon-soft' | 'pink-lemon';
}

export interface CommunityPillarItem {
  id: string;
  number: string;
  title: string;
  detail: string;
  accent: string;
}

export interface CollaborationOption {
  id: string;
  prompt: string;
  ctaLabel: string;
  subjectPreset: string;
  audience: string;
  tone: 'pink' | 'lemon' | 'blush';
}

export const BRAND_CONFIG = {
  brandName: 'Creative Castle',
  founder: 'Janvi Gupta',
  positioning: 'An emerging, community-driven creative design studio.',
  brandVision:
    'Build a creative community where designers, founders and curious minds can connect, exchange ideas, collaborate and grow together.',
  behanceUrl: 'https://www.behance.net/janvigupta4',
  palette: {
    primaryPink: '#E65AA6',
    deepPink: '#B2477F',
    lemonYellow: '#F4F16A',
    warmCream: '#FFF9F2',
    charcoal: '#29252B',
    white: '#FFFFFF',
    softBlush: '#F7E5EF',
  },
} as const;

export const NAVIGATION_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'community', label: 'Community' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'A CREATIVE SPACE FOR IDEAS',
  headline: 'Ideas deserve to be designed differently.',
  description:
    'We turn ideas into meaningful visual experiences through design, creativity and collaboration.',
  primaryCta: 'Explore our work',
  secondaryCta: "Let's collaborate",
  brandLine: 'DESIGN. PEOPLE. EXPERIENCES.',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About the Founder',
  heading: 'Meet the mind behind Creative Castle.',
  name: 'Janvi Gupta',
  role: 'Founder & Aspiring UI/UX Designer',
  education: "Pursuing a Master's in Visual Experimental Design at Karnavati University.",
  body: "Hey, I'm Janvi Gupta! I'm an aspiring UI/UX designer currently pursuing my Master's in Visual Experimental Design at Karnavati University. An ambivert by nature, I enjoy exploring ideas, experimenting with visuals and connecting with people. Before design, I once dreamed of becoming a pilot—and though life steered me onto a new runway, I now let my career take flight through design. My interests lie in graphic design, brand identity, UI/UX design and creating meaningful digital experiences. Beyond designing, I have a bigger vision: to build a creative community where designers, founders and curious minds can connect, exchange ideas, collaborate on projects and grow together. Creative Castle is my first step towards turning that vision into reality. I'm open to exciting projects, creative collaborations and opportunities to connect with like-minded people.",
} as const;

export const SERVICES_CONTENT = {
  eyebrow: 'Services',
  heading: 'What can we create together?',
  intro: 'Crafting bold visual identities, thoughtful interfaces, and digital stories.',
  items: [
    {
      id: 'logo-design',
      number: '01',
      name: 'Logo Design',
      description: 'Distinctive logos that give brands a recognisable identity.',
      cardTheme: 'pink-soft',
    },
    {
      id: 'brand-identity',
      number: '02',
      name: 'Brand Identity',
      description: 'Visual systems, brand guidelines and brand collaterals.',
      cardTheme: 'lemon',
    },
    {
      id: 'ui-ux-design',
      number: '03',
      name: 'UI/UX Design',
      description: 'Thoughtful interfaces and user-focused digital experiences.',
      cardTheme: 'cream-pink',
    },
    {
      id: 'website-design',
      number: '04',
      name: 'Website Design',
      description: 'Aesthetic, functional and responsive website experiences.',
      cardTheme: 'pink-lemon',
    },
    {
      id: 'social-media',
      number: '05',
      name: 'Social Media Design & Marketing',
      description: 'Social media creatives and visual communication for digital platforms.',
      cardTheme: 'lemon-soft',
    },
    {
      id: 'print-design',
      number: '06',
      name: 'Print Design',
      description: 'Business cards, brochures, packaging and other printed collaterals.',
      cardTheme: 'pink-bold',
    },
  ] satisfies ServiceItem[],
} as const;

export const WORK_CONTENT = {
  eyebrow: 'Selected Work',
  heading: 'A little creativity, a lot of possibilities.',
  behanceUrl: 'https://www.behance.net/janvigupta4',
  behanceLabel: 'behance.net/janvigupta4',
  behanceCta: 'Open on Behance',
} as const;

export const COMMUNITY_CONTENT = {
  eyebrow: 'Community Vision',
  heading: 'More than a design studio. A community of creators.',
  body: 'We believe creativity grows when people come together. Creative Castle aims to bring designers, founders and creative thinkers under one roof to share ideas, collaborate on projects and build meaningful connections.',
  pillars: [
    {
      id: 'designers',
      number: '01',
      title: 'Connect with designers',
      detail: 'Meet fellow visual thinkers, share critiques, and build friendships around craft.',
      accent: '#E65AA6',
    },
    {
      id: 'founders',
      number: '02',
      title: 'Meet founders and startups',
      detail: 'Bridge bold early-stage ideas with thoughtful design execution from day one.',
      accent: '#F4F16A',
    },
    {
      id: 'collaborate',
      number: '03',
      title: 'Collaborate on creative projects',
      detail: 'Team up across branding, UI/UX, web, and print to make fresh concepts real.',
      accent: '#E65AA6',
    },
    {
      id: 'exchange',
      number: '04',
      title: 'Exchange ideas and knowledge',
      detail: 'Swap insights, workflows, experiments, and creative perspectives openly.',
      accent: '#F4F16A',
    },
    {
      id: 'grow',
      number: '05',
      title: 'Grow together',
      detail: 'Evolve as creators and builders within a supportive, curiosity-driven studio culture.',
      accent: '#E65AA6',
    },
  ] satisfies CommunityPillarItem[],
} as const;

export const COLLABORATE_CONTENT = {
  eyebrow: 'Collaborate',
  heading: "Have an idea? Let's make it happen.",
  options: [
    {
      id: 'project',
      prompt: "Have a project? Let's work together.",
      ctaLabel: 'Start a project inquiry',
      subjectPreset: 'Project Inquiry — Creative Castle',
      audience: 'Brands & Businesses',
      tone: 'pink',
    },
    {
      id: 'designer',
      prompt: "Are you a designer? Let's collaborate.",
      ctaLabel: 'Connect as a designer',
      subjectPreset: 'Designer Collaboration — Creative Castle',
      audience: 'Designers & Creatives',
      tone: 'lemon',
    },
    {
      id: 'founder',
      prompt: "Are you a founder? Let's build something.",
      ctaLabel: 'Build with us',
      subjectPreset: 'Founder Collaboration — Creative Castle',
      audience: 'Founders & Startups',
      tone: 'blush',
    },
  ] satisfies CollaborationOption[],
} as const;

export const CONTACT_CONTENT = {
  eyebrow: 'Contact',
  heading: "Let's get connected!",
  intro: "Have a project, collaboration or just want to say hello? I'd love to hear from you.",
  closing: "Let's build a community. Let's get connected.",
  instagramHandleFromQr: '@creativecastle2_',
  formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '',
} as const;

export const FOOTER_CONTENT = {
  tagline: 'Designed with creativity, built with connections.',
  copyright: '© 2026 Creative Castle. All Rights Reserved.',
  brandLine: 'DESIGN. PEOPLE. EXPERIENCES.',
} as const;
