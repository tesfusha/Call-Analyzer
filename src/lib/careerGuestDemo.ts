import type { CareerMessage, CareerProfile, CareerRatingRecord } from '@/src/types/call';

export const GUEST_DEMO_UID = 'guest-preview-user';

/**
 * Strictly in-memory temporary demo profiles for Guest Preview mode.
 * Never persisted to Firestore or localStorage — automatically cleared on sign-in.
 */
export function buildGuestCareerProfiles(now = Date.now()): CareerProfile[] {
  return [
    {
      uid: 'guest-demo-selam-design',
      name: 'Selamawit Bekele',
      title: 'Senior Graphic & Brand Designer',
      category: 'Design & Creative',
      bio: 'Crafting brand identities, packaging, and Amharic/English visual campaigns for startups and agencies across Addis Ababa.',
      location: 'Addis Ababa',
      skills: ['Adobe Illustrator', 'Photoshop', 'Brand Identity', 'Figma', 'Typography'],
      availability: 'available',
      workMode: 'hybrid',
      verified: true,
      portfolioLinks: ['https://behance.net/selam-design-demo'],
      experience: [
        {
          id: 'exp-s1',
          role: 'Lead Brand Designer',
          company: 'Zema Creative Studio',
          period: '2022 – Present',
          highlights: 'Led rebrands for 14 Ethiopian fintech and hospitality brands.',
        },
        {
          id: 'exp-s2',
          role: 'Visual Designer',
          company: 'Addis Digital Hub',
          period: '2019 – 2022',
        },
      ],
      contacts: {
        phone: '+251911000101',
        telegram: '@selam_design_demo',
        email: 'selam.demo@example.com',
      },
      published: true,
      ratingAvg: 4.9,
      ratingCount: 12,
      updatedAtMs: now - 1000 * 60 * 35,
    },
    {
      uid: 'guest-demo-dawit-tech',
      name: 'Dawit Tadesse',
      title: 'Full-Stack Mobile & Web Engineer',
      category: 'Software & Tech',
      bio: 'Building fast Android, React, and TypeScript apps tailored for low-bandwidth mobile networks in East Africa.',
      location: 'Addis Ababa',
      skills: ['React', 'TypeScript', 'Kotlin', 'Node.js', 'Firebase'],
      availability: 'freelance',
      workMode: 'remote',
      verified: true,
      portfolioLinks: ['https://github.com/dawit-dev-demo'],
      experience: [
        {
          id: 'exp-d1',
          role: 'Senior Frontend Engineer',
          company: 'Abyssinia Pay Systems',
          period: '2021 – Present',
          highlights: 'Architected mobile-first merchant dashboards and offline sync.',
        },
      ],
      contacts: {
        phone: '+251911000202',
        telegram: '@dawit_dev_demo',
        whatsapp: '+251911000202',
      },
      published: true,
      ratingAvg: 4.8,
      ratingCount: 9,
      updatedAtMs: now - 1000 * 60 * 90,
    },
    {
      uid: 'guest-demo-hanna-marketing',
      name: 'Hanna Mekonnen',
      title: 'Digital Marketing & Content Strategist',
      category: 'Marketing & Media',
      bio: 'Helping Ethiopian retail and SaaS teams grow through Telegram communities, TikTok video campaigns, and SEO.',
      location: 'Hawassa',
      skills: ['Social Media Marketing', 'Copywriting', 'SEO', 'Content Strategy'],
      availability: 'available',
      workMode: 'remote',
      verified: false,
      portfolioLinks: ['https://hanna-media-demo.example.com'],
      experience: [
        {
          id: 'exp-h1',
          role: 'Growth Strategist',
          company: 'Rift Valley Commerce',
          period: '2023 – Present',
        },
      ],
      contacts: {
        telegram: '@hanna_growth_demo',
        email: 'hanna.demo@example.com',
      },
      published: true,
      ratingAvg: 4.6,
      ratingCount: 5,
      updatedAtMs: now - 1000 * 60 * 240,
    },
    {
      uid: 'guest-demo-bereket-finance',
      name: 'Bereket Alemu',
      title: 'SME Financial & Tax Consultant',
      category: 'Business & Finance',
      bio: 'Supporting growing Ethiopian SMEs with IFRS accounting, payroll setup, and cash-flow forecasting.',
      location: 'Bahir Dar',
      skills: ['Financial Analysis', 'QuickBooks', 'Tax Compliance', 'Excel Modeling'],
      availability: 'busy',
      workMode: 'onsite',
      verified: true,
      portfolioLinks: [],
      experience: [
        {
          id: 'exp-b1',
          role: 'Principal Advisor',
          company: 'Tana Advisory Partners',
          period: '2020 – Present',
        },
      ],
      contacts: {
        phone: '+251911000404',
        email: 'bereket.demo@example.com',
      },
      published: true,
      ratingAvg: 4.7,
      ratingCount: 7,
      updatedAtMs: now - 1000 * 60 * 600,
    },
  ];
}

export function buildGuestCareerMessages(now = Date.now()): CareerMessage[] {
  return [
    {
      id: 'guest-msg-1',
      senderUid: 'guest-demo-selam-design',
      senderName: 'Selamawit Bekele',
      recipientUid: GUEST_DEMO_UID,
      recipientName: 'Guest Preview',
      subject: 'Direct chat',
      text: 'Selam! Thanks for checking out my branding portfolio. Are you looking for a logo refresh or full brand guide?',
      read: false,
      createdAtMs: now - 1000 * 60 * 12,
    },
    {
      id: 'guest-msg-2',
      senderUid: GUEST_DEMO_UID,
      senderName: 'Guest Preview',
      recipientUid: 'guest-demo-dawit-tech',
      recipientName: 'Dawit Tadesse',
      subject: 'Direct chat',
      text: 'Hi Dawit, are you available for a 2-week Android Capacitor optimization sprint next month?',
      read: true,
      createdAtMs: now - 1000 * 60 * 48,
    },
    {
      id: 'guest-msg-3',
      senderUid: 'guest-demo-dawit-tech',
      senderName: 'Dawit Tadesse',
      recipientUid: GUEST_DEMO_UID,
      recipientName: 'Guest Preview',
      subject: 'Direct chat',
      text: 'Yes, I have availability starting next Monday. Feel free to share your repo details here.',
      read: true,
      createdAtMs: now - 1000 * 60 * 30,
    },
  ];
}

export function buildGuestCareerRatings(now = Date.now()): Record<string, CareerRatingRecord[]> {
  return {
    'guest-demo-selam-design': [
      {
        raterUid: 'guest-demo-dawit-tech',
        profileUid: 'guest-demo-selam-design',
        rating: 5,
        review: 'Delivered crisp Illustrator brand assets ahead of schedule.',
        createdAtMs: now - 1000 * 60 * 60 * 24 * 3,
      },
    ],
    'guest-demo-dawit-tech': [
      {
        raterUid: 'guest-demo-selam-design',
        profileUid: 'guest-demo-dawit-tech',
        rating: 5,
        review: 'Very reliable mobile engineer with clean TypeScript code.',
        createdAtMs: now - 1000 * 60 * 60 * 24 * 5,
      },
    ],
  };
}
