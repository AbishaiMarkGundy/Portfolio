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

// `photo` replaces the illustration named by `art`; leave it null to keep the art.
// `hoverPhoto` keeps the illustration and fades to the photo on hover or focus.

const photos = { e36: '/images/e36.jpg', ninja: '/images/ninja-400.jpg' }

export const heroPanels = [
  {
    eyebrow: site.handle,
    title: ['High-Octane', 'Precision'],
    text: 'Two wheels and a Ninja 400.',
    to: '/garage#ninja',
    art: 'tach',
    hoverPhoto: photos.ninja,
    accent: 'green',
  },
  {
    eyebrow: 'Engineer & MBA',
    title: ['Technical', 'Leadership'],
    text: 'Software at General Motors, business at McCombs.',
    to: '/about',
    art: 'stream',
    hoverPhoto: null,
    accent: 'blue',
  },
  {
    eyebrow: 'BMW E36',
    title: ['Straight-Six', 'State of Mind'],
    text: 'From sitting on the farm to back on the road.',
    to: '/garage#e36',
    art: 'inlineSix',
    hoverPhoto: photos.e36,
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
    stack: ['Assembly', 'x86', 'Linux'],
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
    tags: ['Founder', 'Investing', 'Security'],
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
    text: 'From sitting on the farm I grew up on to running on the road.',
    specs: [
      ['Chassis', 'E36'],
      ['Engine', 'M52 inline-six'],
      ['Firing order', '1-5-3-6-2-4'],
      ['Color', 'Silver'],
    ],
    art: 'inlineSix',
    photo: photos.e36,
    accent: 'amber',
    storyTitle: 'Bringing It Back',
    story: [
      'This E36 was just sitting around on the farm I grew up on, with a warped engine head. Getting it back on the road meant going through it system by system.',
      'I rebuilt the engine, the coolant system, and the fuel system, including the fuel injectors and fuel pumps.',
      'The interior got the same treatment. I redid the leather seats and rebuilt the sunroof headliner.',
      'Today it’s running and back on the road.',
    ],
    work: [
      ['Engine', 'Rebuilt, after a warped head'],
      ['Coolant system', 'Rebuilt'],
      ['Fuel system', 'Rebuilt, including injectors and fuel pumps'],
      ['Leather seats', 'Redone'],
      ['Sunroof headliner', 'Rebuilt'],
      ['Status', 'Running and on the road'],
    ],
  },
  {
    id: 'ninja',
    eyebrow: 'Two Wheels',
    name: '2022 Kawasaki Ninja 400',
    text: 'Black, with green rim tape. Follow along at @motolonghorn.',
    specs: [
      ['Model year', '2022'],
      ['Engine', '399cc parallel twin'],
      ['Color', 'Black'],
      ['Rim tape', 'Green'],
    ],
    art: 'tach',
    photo: photos.ninja,
    accent: 'green',
    storyTitle: 'Making It Mine',
    story: [
      'Where the E36 was a rescue, the Ninja has been about making it look sportier. I replaced the exhaust and the windshield.',
      'At the back, I did a rear fender delete for a sportier look and fitted sportier rear lights to match.',
    ],
    work: [
      ['Exhaust', 'Replaced'],
      ['Windshield', 'Replaced'],
      ['Rear fender', 'Deleted for a sportier look'],
      ['Rear lights', 'Sportier replacements'],
    ],
  },
]

export const postCategories = [
  { name: 'Tech', text: 'Software, systems, and data.' },
  { name: 'MBA', text: 'Where business and engineering meet.' },
  { name: 'Automotive', text: 'The E36, the Ninja, and how machines work.' },
]

// Newest first. In `body`, a line starting with '## ' becomes a heading.
// `sample: true` shows a "Sample" label; delete that line once a post is yours.
export const posts = [
  {
    slug: 'designing-for-late-data',
    title: 'Late Data Is Normal Data',
    date: '2026-11-30',
    category: 'Tech',
    sample: true,
    summary: 'Events from moving things arrive late, twice, or out of order. Designing for that up front beats patching it later.',
    body: [
      'Anything that moves loses signal. It drives into a parking garage, crosses a dead zone, or goes to sleep. When it reconnects, it sends everything it missed. A pipeline that assumes events arrive once and in order will be wrong on an ordinary day.',
      '## Two clocks',
      'Every event has a time it happened and a time you received it. Mixing them up is one of the easiest mistakes to make in streaming. If a digital twin stores the latest location by arrival time, an old message that shows up late can move a vehicle backward. Comparing event times before overwriting state fixes that.',
      '## Ordering is local',
      'Kafka preserves order within a partition, not across a topic. Keying by the thing you are modeling, such as a vehicle identifier, keeps its messages on one partition while the partition count stays the same. That gives you order as sent, which still may not be order as it happened.',
      '## Make repeats harmless',
      'Retries mean duplicates. The simplest defense is an idempotent write: processing the same event twice leaves the same state as processing it once. Setting a value by key is naturally repeatable. Adding to a counter is not, so it needs a record of what has already been counted.',
      'None of this is exotic. It is a matter of deciding, before the first message arrives, what the system should do when the world does not cooperate.',
    ],
  },
  {
    slug: 'technical-debt-is-a-financing-decision',
    title: 'Technical Debt Is a Financing Decision',
    date: '2026-11-30',
    category: 'MBA',
    sample: true,
    summary: 'Engineers call it messy code. Finance has better questions: what did we borrow, at what rate, and what did it buy?',
    body: [
      'Technical debt is often described as a failure of discipline. The metaphor is more useful when taken literally. Borrowing is neither good nor bad. It depends on the terms and on what you do with the money.',
      '## Know the principal and the interest',
      'The principal is the cost of doing the work properly later. The interest is what the shortcut costs every week until then: slower changes, more incidents, longer onboarding. A shortcut in code nobody touches charges almost no interest. The same shortcut in a file everyone edits can be very expensive.',
      '## Ask what it bought',
      'Shipping early to learn whether customers want something can be a sound use of debt. If the answer is no, you throw the code away and never repay the principal. Taking on the same debt for a feature you already know is permanent is harder to justify.',
      '## Compare it with the alternatives',
      'Paying debt down competes with every other use of the team’s time. Asking for a cleanup because the code is ugly rarely wins. Estimating the hours lost each month, and the cost to stop losing them, turns it into an investment that can be compared with a new feature.',
      'The numbers will be rough. Writing them down still changes the conversation from taste to trade-offs.',
    ],
  },
  {
    slug: 'why-a-straight-six-is-smooth',
    title: 'Why a Straight-Six Is So Smooth',
    date: '2026-11-30',
    category: 'Automotive',
    sample: true,
    summary: 'The engine under the hood of an E36 owes its feel to geometry. Here is what the animation on the home page is showing.',
    body: [
      'Look at the straight-six animation on the home page and you will notice the pistons move in pairs: 1 with 6, 2 with 5, and 3 with 4. That symmetry is the reason the layout has its reputation.',
      '## Forces that cancel',
      'A moving piston has to be stopped and turned around twice every revolution, which shakes the engine. In a straight-six, the three pairs of crank throws are spaced 120 degrees apart. Add up the forces, both at crank speed (primary) and at twice crank speed (secondary), and they sum to zero.',
      'The rocking motions cancel too, because the front half of the crankshaft mirrors the back half. A typical inline-four is left with a secondary vibration, which is why many larger ones carry balance shafts.',
      '## Evenly spaced pulses',
      'A four-stroke cylinder fires once every two revolutions, or 720 degrees. Six cylinders divide that into one firing every 120 degrees. The M52 fires 1-5-3-6-2-4, so consecutive pulses never come from neighboring cylinders.',
      '## The trade-off',
      'All of this takes length. Six cylinders in a row need a long block and a long crankshaft, which is hard to package sideways in a front-wheel-drive car. In a rear-wheel-drive car with a long hood, it fits.',
    ],
  },
]
