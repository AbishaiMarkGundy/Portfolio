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
      'The interior got the same treatment. I redid the leather seats and the sunroof headliner.',
      'Today it’s running and back on the road.',
    ],
    work: [
      ['Engine', 'Rebuilt, after a warped head'],
      ['Coolant system', 'Rebuilt'],
      ['Fuel system', 'Rebuilt, including injectors and fuel pumps'],
      ['Leather seats', 'Redone'],
      ['Sunroof headliner', 'Redone'],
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

// Newest first. In `body`, '## ' starts a heading and { quote, cite, url } is a
// block quote with a linked attribution.
// `sources` is an optional list of [label, url] pairs.
// `sample: true` shows a "Sample" label; delete that line once a post is yours.
export const posts = [
  {
    slug: 'www-ftp-and-ai',
    title: 'WWW, FTP, and the Server That Was Missing',
    date: '2026-11-30',
    category: 'Tech',
    summary: 'The Internet learned to name its servers after what they do. If AI had been there at the start, every organization would have one more.',
    body: [
      'Type www in front of a domain name and you are using a naming habit from the early Internet. A server was named for the job it did. If you wanted an organization’s files, you went to its FTP server. If you wanted its pages, you went to its WWW server. The name told you what was waiting on the other end.',
      '## Three universities and a research institute',
      'The story starts with ARPA, the Defense Department agency now called DARPA. In 1969 its experimental network, the ARPANET, connected its first four sites. Three were universities: UCLA, UC Santa Barbara, and the University of Utah. The fourth was the Stanford Research Institute.',
      'A network like that is only as useful as what you can reach on it. In April 1971, Abhay Bhushan of MIT published RFC 114, “A File Transfer Protocol.” It described moving files between very different machines without having to learn each one’s conventions. That was the file server’s job, and FTP became its name.',
      '## Then came the Web',
      'The Web arrived much later, and not from DARPA. Tim Berners-Lee proposed it at CERN, the physics laboratory in Switzerland, in March 1989, and settled on its name while writing the code in 1990. He is careful about the distinction himself. Told that he invented the Internet, he answered, “Sorry, not me! I was lucky enough to invent the Web at the time when the Internet already existed.”',
      'Asked about the name, he explained it this way:',
      {
        quote: 'Looking for a name for a global hypertext system, an essential element I wanted to stress was its decentralized form allowing anything to link to anything. This form is mathematically a graph, or web. It was designed to be global of course.',
        cite: 'Tim Berners-Lee, W3C FAQ',
        url: 'https://www.w3.org/People/Berners-Lee/FAQ.html',
      },
      'The runners-up were “Mine of Information,” whose initials spell “me” in French, “The Information Mine,” which spells TIM, and “Information Mesh,” which he thought sounded too much like “mess.”',
      '## Why there is a www at all',
      'The system that makes these names work is DNS, which Paul Mockapetris introduced in 1983. In an interview with Ryan Peterman, he was asked what the www is and why it is there:',
      {
        quote: 'Well, what happened was that there were different things. There was email, there was what was called File Transfer Protocol, and there is also the web. So the idea was that if you had an identity, let’s say we’re talking about Stanford, Stanford has Stanford.edu. Okay, well, they get to create names under that. And what we’re going to do is we’re going to say as a convention, if you want to talk to the web server for Stanford, you put a www in front of Stanford.edu.',
        cite: 'Paul Mockapetris, creator of DNS (watch at 10:22)',
        url: 'https://youtu.be/LT4iVeUoL18?t=622',
      },
      'Berners-Lee tells the same story from the Web’s side. He suggested www.foo.com as an alias “in line with existing Internet practice of ftp.foo.com for the FTP server and mail.foo.com for the smtp server.” One identity, one name per service, and each service could move to its own machine as it grew.',
      '## The server that was missing',
      'Now imagine AI had been developed back then, alongside file transfer and hypertext. I think the pattern would have held. Every organization with an online presence would have one more name under its identity: ftp.example.com for its files, mail.example.com for its messages, www.example.com for its pages, and ai.example.com for its answers.',
      'Maybe that last one would be si.example.com. Executive Order 14434, signed in September 2026, directs federal agencies to say “Super Intelligence” and “SI” in place of “Artificial Intelligence” and “AI.” It covers the executive branch, and for now it defines SI as the same technologies the law already calls artificial intelligence. Either way, the label names the service.',
      'The label matters less than what it implies. A file server hands you a document. A Web server hands you a page. An AI server would take your question and answer on the organization’s behalf, from its own information, at an address it controls. Today that usually happens inside someone else’s product. Giving it a hostname would make it one more service the organization runs, open to anyone with a client that speaks the protocol.',
      '## HTTP learned a new verb',
      'The protocol is already moving in a direction that would suit that server. In June 2026 the IETF published RFC 10008, which adds a QUERY method to HTTP alongside GET, POST, PUT, DELETE, and the rest.',
      'QUERY fills an old gap. GET is meant for reading, but the request has to fit in the URL, which is awkward for anything long and likely to end up in logs. POST can carry a large body, but it doesn’t tell anyone that the request is only a read. QUERY carries a body like POST while being declared safe and idempotent, so it can be retried automatically and its response can be cached.',
      'That is close to the shape of a question put to an AI: a long input, an answer in return, and no intent to change anything on the server. It isn’t a perfect fit. Idempotent means that repeating the request has no additional intended effect, not that you get the same words back. And a request that asks an agent to act on your behalf, such as booking a flight, still belongs in a method like POST. But asking and acting deserve different verbs, and now HTTP has a better one for asking.',
      '## Looking ahead',
      'RFC 10008 was not written for AI, and no standard says organizations should run an ai or si host. Conventions also fade. In the same interview, Mockapetris points out that pretty much all people do now is talk to Web servers, and that the idea of separate machines, with names like ftp in front, “kind of died out.” An ai name could go the same way and end up as one more thing the Web server does.',
      'I still think the idea behind the names is the part worth keeping. The early Internet grew because any organization could publish its own services under its own name, and anyone could reach them with an open protocol. We got file servers that way, and then Web servers.',
      'The next kind of server is being built right now. I would like it to have an address.',
    ],
    sources: [
      ['DARPA: ARPANET', 'https://www.darpa.mil/news/features/arpanet'],
      ['RFC 114: A File Transfer Protocol (1971)', 'https://www.rfc-editor.org/rfc/rfc114'],
      ['Video: The Story Behind Creating DNS, Paul Mockapetris with Ryan Peterman', 'https://youtu.be/LT4iVeUoL18?t=622'],
      ['Interview transcript', 'https://www.developing.dev/p/e071-paul-mockapetris'],
      ['RFC 882: Domain Names, Concepts and Facilities (1983)', 'https://www.rfc-editor.org/rfc/rfc882'],
      ['Tim Berners-Lee: the 1989 proposal', 'https://www.w3.org/History/1989/proposal.html'],
      ['Tim Berners-Lee: Frequently asked questions', 'https://www.w3.org/People/Berners-Lee/FAQ.html'],
      ['Tim Berners-Lee: Why “www.”?', 'https://www.w3.org/Provider/Style/www.html'],
      ['RFC 10008: The HTTP QUERY Method (2026)', 'https://www.rfc-editor.org/rfc/rfc10008.html'],
      ['Executive Order 14434', 'https://www.presidency.ucsb.edu/documents/executive-order-14434-inaugurating-the-era-super-intelligence'],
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
