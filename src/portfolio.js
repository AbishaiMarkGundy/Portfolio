// All site content lives here. Edit this file to update the site.

export const site = {
  name: 'Abishai Mark Gundy',
  location: 'Austin, TX',
  email: 'abishai.markgundy@gmail.com',
  resume: '/Abishai_MarkGundy_Resume.pdf',
  headshot: '/images/headshot.jpg',
  github: 'https://github.com/AbishaiMarkGundy',
  linkedin: 'https://www.linkedin.com/in/abishaimg',
  twitch: 'https://www.twitch.tv/motolonghorn',
  instagram: 'https://www.instagram.com/motolonghorn/',
  handle: '@motolonghorn',
}

// Any `photo` below may be set to a path in /public (e.g. '/images/e36.jpg').
// While it is null, the illustration named by `art` is shown instead.

export const heroPanels = [
  {
    eyebrow: site.handle,
    title: ['High-Octane', 'Precision'],
    text: 'Two wheels, a Ninja 400, and a camera.',
    to: '/garage#ninja',
    art: 'tach',
    photo: null,
    accent: 'green',
  },
  {
    eyebrow: 'Engineer & MBA',
    title: ['Technical', 'Leadership'],
    text: 'Software at General Motors, business at McCombs.',
    to: '/about',
    art: 'stream',
    photo: null,
    accent: 'blue',
  },
  {
    eyebrow: 'E36 Restoration',
    title: ['Straight-Six', 'State of Mind'],
    text: 'A BMW E36, an M52, and hands-on problem solving.',
    to: '/garage#e36',
    art: 'inlineSix',
    photo: null,
    accent: 'amber',
  },
]

export const pillars = [
  {
    icon: 'stream',
    title: 'Connected Vehicles',
    text: 'Building Digital Twin software at General Motors that processes real-time data from over 20 million vehicles.',
  },
  {
    icon: 'chart',
    title: 'Business Strategy',
    text: 'MBA candidate at UT Austin’s McCombs School of Business, Class of 2027. Previously CFO of a luxury remodeling firm.',
  },
  {
    icon: 'wrench',
    title: 'Hands-On Builder',
    text: 'From operating system kernels and autonomous racecars to the E36 in the garage.',
  },
]

export const projects = [
  {
    name: 'PintOS',
    category: 'Operating Systems',
    description:
      'A full operating system built from Stanford’s PintOS shell code: virtual memory, a filesystem, threads, multi-threaded processes, user and kernel modes, and custom commands.',
    stack: ['C', 'x86 Assembly', 'Linux'],
    art: 'terminal',
    photo: null,
    sourceCode: null, // repo is private; set a URL here once it is public
  },
  {
    name: 'Web Spider & PageRank',
    category: 'Search',
    description:
      'Crawls a domain, builds a corpus of text documents, and serves a custom PageRank-based search engine over it.',
    stack: ['Java'],
    art: 'graph',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'F1Tenth Autonomous Car',
    category: 'Robotics',
    description:
      'A small-scale racecar that navigates any building it is placed in, with obstacle detection and avoidance, steering, and speed control.',
    stack: ['Java', 'Python', 'C++'],
    art: 'lidar',
    photo: null,
    sourceCode: null,
  },
]

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'C / C++', 'C#', 'JavaScript', 'SQL', 'HTML / CSS'] },
  { group: 'Frameworks', items: ['Spring / Spring Boot', 'Akka', 'Quarkus', 'Google Guice', 'Spark / PySpark', 'Flutter', 'React'] },
  { group: 'Cloud & Data', items: ['Microsoft Azure', 'Google Cloud', 'AWS', 'Kafka', 'MongoDB'] },
  { group: 'Tools', items: ['Maven', 'Gradle', 'Git', 'CADD'] },
]

export const experience = [
  {
    dates: '2022 to Present',
    role: 'Software Developer',
    company: 'General Motors',
    points: [
      'Engineered a Digital Twin application that ingests and processes real-time data from over 20 million vehicles for precise location tracking and vehicle identification.',
      'Earned the Director’s Award for leading a real-time battery drain monitoring platform across vehicle software updates, poised to save GM $5M per year.',
      'Architected data pipelines that turn raw vehicle data from Kafka streams into structured messages for analysts.',
      'Hosted weekly developer forums with 20+ software developers.',
    ],
    tags: ['Digital Twin', 'Kafka', 'Director’s Award'],
    icon: 'stream',
  },
  {
    dates: '2020 to 2022',
    role: 'Chief Financial Officer',
    company: 'Starlight Constructions, LLC',
    points: [
      'Directed financial operations and managed commercial contracts exceeding $1.5M at a luxury remodeling firm.',
      'Built a custom financial system for inventory, expenditure, and invoice tracking that increased working capital by 30%.',
      'Programmed a cost-optimization framework with executive leadership that cut unnecessary overhead by about 30%.',
      'Worked with building managers on Austin skyline projects, including 70 Rainey Street.',
    ],
    tags: ['Finance', 'Operations', 'Risk'],
    icon: 'chart',
  },
  {
    dates: '2020 to 2021',
    role: 'Founder, Quantitative Developer',
    company: 'Winter Haven Capital',
    points: [
      'Developed an SEC EDGAR scraping tool that identified and aggregated over 10 million Registered Investment Advisor data records.',
      'Built 10+ portfolio analysis tools and launched a social network for retail investment influencers.',
      'Led a team of developers implementing OWASP-based security defenses for the MVP.',
    ],
    tags: ['Founder', 'Fintech', 'Security'],
    icon: 'terminal',
  },
]

export const education = [
  {
    degree: 'Master of Business Administration',
    school: 'McCombs School of Business',
    detail: 'The University of Texas at Austin',
    date: 'May 2027',
  },
  {
    degree: 'B.S. Computer Science',
    school: 'College of Natural Sciences',
    detail: 'The University of Texas at Austin. Concentration in cybersecurity, minor in business.',
    date: 'May 2022',
  },
]

export const garage = [
  {
    id: 'e36',
    eyebrow: 'Four Wheels',
    name: 'BMW E36',
    text: 'The long-term project. Restoring a classic German machine takes the same patience as debugging a legacy codebase: understand how each component affects the whole system before you touch anything.',
    specs: [
      ['Chassis', 'E36'],
      ['Engine', 'M52 inline-six'],
      ['Firing order', '1-5-3-6-2-4'],
      ['Color', 'Silver'],
    ],
    art: 'inlineSix',
    photo: null,
    accent: 'amber',
  },
  {
    id: 'ninja',
    eyebrow: 'Two Wheels',
    name: '2022 Kawasaki Ninja 400',
    text: 'The fast way to clear my head. Black and graphite with green accents, green rim tape, and Kawasaki stickers. Follow along as @motolonghorn.',
    specs: [
      ['Model year', '2022'],
      ['Engine', '399cc parallel twin'],
      ['Color', 'Black / graphite'],
      ['Accents', 'Kawasaki green'],
    ],
    art: 'tach',
    photo: null,
    accent: 'green',
  },
]

export const postCategories = [
  { name: 'Tech', text: 'Systems, data, and what connected vehicles teach you about scale.' },
  { name: 'MBA', text: 'What business school changes about how an engineer sees a problem.' },
  { name: 'Automotive', text: 'The E36, the Ninja, and lessons from the garage.' },
]

// Newest first. Example:
// { slug: 'first-post', title: '...', date: '2026-12-01', category: 'Tech',
//   summary: '...', body: ['Paragraph one.', 'Paragraph two.'] }
export const posts = []
