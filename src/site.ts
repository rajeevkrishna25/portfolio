// Single source of truth for profile data. Edit here, not in components.
export const site = {
  name: 'Rajeev Krishna',
  firstName: 'Rajeev',
  alias: 'Radzhiv',
  role: 'Engineer',
  location: 'India',
  url: 'https://rajeevkrishna.pages.dev',
  // ~150 chars: what search results and link previews show.
  description:
    'Rajeev Krishna is an engineer who works across product, data and code: turning ambiguous problems into shipped, measurable outcomes.',
  keywords: [
    'Rajeev Krishna', 'Radzhiv', 'engineer', 'software engineer', 'product engineer',
    'product analyst', 'data analysis', 'full stack', 'portfolio',
  ],
  intro: 'Engineer working where product, data and code meet.',
  // Hero headline: plain parts in the display sans, `serif: true` parts in Instrument Serif italic.
  headline: [
    { text: 'An engineer who brings ' },
    { text: 'clarity to fuzzy problems', serif: true },
    { text: ', works across ' },
    { text: 'product, data and code', serif: true },
    { text: ', and ' },
    { text: 'ships what matters.', serif: true },
  ],
  about: [
    'I take fuzzy problems, find what actually matters to users and the business, and ship the smallest thing that moves the number.',
    'Comfortable across the stack: talking to users, digging into data, writing specs and building the product myself.',
  ],
  // Personality "stickers" in the hero. Placeholders: edit freely.
  traits: ['Product-minded', 'Data-curious', 'Ships end to end', 'Asks why first', 'Systems thinker', 'Clear writer'],
  // "Now" section.
  now: [
    { label: 'Building', text: 'PaperCue: teachers describe an exam in plain English and get a structured CBSE paper, ready to edit and export as DOCX.' },
    { label: 'Learning', text: 'Making LLM features dependable in production: structured outputs, validation and automatic retries.' },
    { label: 'Curious', text: 'New tech as it lands: AI agents and MCP, local models, and how they change the way products get built.' },
  ],
  knowsAbout: [
    'Software Engineering', 'Product Management', 'Data Analysis', 'Product Analytics', 'SQL',
    'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Supabase', 'Appwrite',
    'Python', 'TensorFlow', 'Figma', 'UI/UX Design',
  ],
  links: {
    email: 'mailto:rajeevkrishna.work@gmail.com',
    github: 'https://github.com/radzhiv25',
    linkedin: 'https://linkedin.com/in/rajeevkrishna25',
    x: 'https://x.com/RadzhivDev',
    calendly: 'https://calendly.com/radzhivkrishna/meet',
  },
  twitterHandle: '@RadzhivDev',
  // "Gear" section. `icon` names are drawn in src/components/GearIcon.astro.
  gear: [
    { kind: 'Laptop', name: 'MacBook Air M2', icon: 'laptop' },
    { kind: 'Phone', name: 'Samsung Galaxy S24 Ultra', icon: 'phone' },
    { kind: 'Monitor', name: 'Samsung Essential S3, 24"', icon: 'monitor' },
    { kind: 'Audio', name: 'AirPods (3rd gen)', icon: 'earbuds' },
  ],
  // "Credits": the people and projects this site learned from.
  credits: [
    {
      name: 'Kathyaini Chirrareddigari',
      href: 'https://kathyainicreddy.com',
      what: 'Design inspiration: graph-paper canvas, pixel sky, time-aware greeting, sticker labels, the Now section and the serif-meets-sans hero.',
    },
    {
      name: 'Wall of Portfolios',
      href: 'https://www.wallofportfolios.in',
      what: 'Where I found that portfolio, and a great place to study how others tell their story.',
    },
    {
      name: 'My first portfolio',
      what: 'My previous portfolio: the human/machine switch, llms.txt and the project data started there.',
    },
    {
      name: 'llms.txt',
      href: 'https://llmstxt.org',
      what: 'The proposal behind the machine-readable /llms.txt and /llms-full.txt files.',
    },
    {
      name: 'Bricolage Grotesque, Geist & Instrument Serif',
      href: 'https://fonts.google.com',
      what: 'Typefaces by the Bricolage Grotesque Project Authors, Vercel with basement.studio, and the Instrument Serif Project Authors (SIL OFL).',
    },
    {
      name: 'Astro & Tailwind CSS',
      href: 'https://astro.build',
      what: 'The static site framework and styling toolkit this is built with.',
    },
  ],
  // NOTE: the top three titles are generalised from the official ones (Frontend Developer /
  // Frontend Engineer / Frontend Developer Intern). Confirm these match what you'd say in an
  // interview or background check. `highlights` are verbatim from the old portfolio's
  // experienceData.js; the human timeline shows `summary` + `stack`, the machine view shows all of it.
  experience: [
    {
      company: 'Vidyayatan Technologies',
      title: 'Software Engineer',
      dates: 'Dec 2024 – Dec 2025',
      summary: 'Shipped 2 internal products and a mobile app to production; improved onboarding for 500+ users and cut manual steps by 10–15%.',
      stack: ['TypeScript', 'React', 'Next.js', 'Tailwind', 'Capacitor', 'Xcode', 'Android Studio'],
      highlights: [
        'Maintained and improved a Tenant Management web app with Next and Tailwind CSS.',
        'Drove 8–10% increase in tenant engagement across active users.',
        'Built and maintained mobile apps with Capacitor for App Store and PlayStore.',
        'Shipped 2 internal products to production.',
        "Supported launch of the company's LMS mobile app.",
        'Handled build, testing, and store submission across multiple release cycles.',
        'Improved onboarding flows for a Labour Management System (500+ users).',
        'Created admin dashboards and cut manual onboarding steps by 10–15%.',
        'Added analytics views, subscription tracking, and QR-based scanning.',
        'Supported QA to reduce recurring production issues by 10%.',
      ],
    },
    {
      company: 'Nexus',
      title: 'Software Engineer',
      dates: 'Jul 2024 – Dec 2025',
      summary: 'Built features for a developer IDE and integrated backend services end to end.',
      stack: ['JavaScript', 'React', 'Tailwind', 'Node.js', 'AWS', 'Git', 'Figma'],
      highlights: [
        'Integrated backend endpoints with the frontend.',
        'Enhanced UX across the product.',
        'Developed new features for the IDE.',
        'Improved UI and user flows.',
      ],
    },
    {
      company: 'Judix',
      title: 'Software Engineering Intern',
      dates: 'Jul 2024',
      summary: 'Built product UI with designers and made pages load faster on mobile.',
      stack: ['JavaScript', 'React', 'Next.js', 'Tailwind'],
      highlights: [
        'Built responsive UI components with React and Tailwind.',
        'Worked with designers for brand consistency.',
        'Optimized pages for faster mobile load times.',
      ],
    },
    {
      company: 'JoinDevOps',
      title: 'Web Developer Intern',
      dates: 'Mar 2024 – May 2024',
      summary: 'Helped launch the new company website and automated site updates.',
      stack: ['JavaScript', 'HTML', 'CSS', 'Webflow'],
      highlights: [
        'Managed website updates and automation.',
        'Helped launch the new company website.',
        'Implemented geolocation tagging with JavaScript.',
        'Added DOM manipulation and other front-end features.',
      ],
    },
    {
      company: 'Freelance',
      title: 'UI/UX Designer',
      dates: 'Sep 2023',
      summary: 'Designed a crypto news landing page end to end, from layout to a responsive build.',
      stack: ['Figma', 'Prototyping', 'User Research', 'Wireframing'],
      highlights: [
        'Designed a crypto landing page with clear visuals and navigation.',
        'Implemented visual elements and content layout for a crypto news site.',
        'Optimized UX to encourage exploration and engagement.',
        'Built a responsive layout for all devices.',
        'Delivered a polished intro experience for the platform.',
      ],
    },
    {
      company: 'Impetus',
      title: 'Intern',
      dates: 'Aug 2023 – Oct 2023',
      summary: 'Built 5+ web interfaces and lifted user engagement metrics by 18%.',
      stack: ['JavaScript', 'React', 'Tailwind', 'HTML', 'CSS', 'Git'],
      highlights: [
        'Developed 5+ responsive, user-friendly web interfaces.',
        'Increased user engagement metrics by 18%.',
        'Used Git for version control and collaboration.',
        'Resolved merge conflicts 2x faster and improved team productivity.',
        'Built modern UIs with React and Tailwind CSS.',
        'Reduced development time by 25% with utility-first CSS.',
      ],
    },
  ],
} as const;
