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

// Projects: `size` is 'big' (two-thirds width) or 'small' (one-third). `featured` ones also show on the home page.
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
    name: 'Cymbal.com',
    size: 'big',
    featured: true,
    category: 'Marketplace',
    description:
      'Helps people interested in music equipment find the best deals. It tracks live used and B-stock listings for cymbals, drums, guitars, pedals and amps, scores each one against what that exact model has recently sold for, and includes an AI agent connection (MCP server) for shopping from chat.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'MCP'],
    art: 'cymbal',
    photo: null,
    sourceCode: null, // repo is private
    demo: 'https://cymbal-com.netlify.app',
  },
  {
    name: 'jetwall',
    size: 'big',
    featured: true,
    category: 'Developer Tools',
    description:
      'A free, open-source PR workspace for GitHub teams: a review inbox, a sprint board, a ranked merge queue, team insights, Slack nudges and daily digests that tag the right people, teams that own their repos, and shared team settings with approvals and a change history. It is built on GitHub’s GraphQL API with no database, and ships as a web app and a desktop app for macOS and Windows.',
    stack: ['TypeScript', 'Next.js', 'GraphQL', 'Electron'],
    art: 'terminal',
    photo: '/images/jetwall.jpg',
    sourceCode: 'https://github.com/AbishaiMarkGundy/jetwall',
    demo: 'https://jetwall-demo.netlify.app',
  },
  {
    name: 'PipeCraft',
    size: 'big',
    featured: true,
    category: 'Construction Tech',
    description:
      'A plumbing design app for plumbers and remodelers. Lay out a bathroom or kitchen in 3D with parts that fit together the way they do on the job, and get a parts list priced at Home Depot, Lowe’s and Menards. A Claude assistant designs and prices the job from one sentence: 3 free prompts a month with an account, more on Pro and Ultimate plans billed with Stripe subscriptions and metered usage.',
    stack: ['TypeScript', 'React', 'Three.js', 'Claude API', 'Stripe'],
    art: 'pipe',
    photo: '/images/pipecraft.jpg',
    video: '/videos/pipecraft-demo.mp4',
    sourceCode: null, // repo is private
    demo: 'https://pipecraft-demo.netlify.app',
  },
  {
    name: 'receipt-dle',
    size: 'big',
    featured: true,
    category: 'Daily Game',
    description:
      'A daily guessing game. Each day a receipt belongs to someone famous, from fairy tales, myth or history, and it prints one more line for every wrong guess until you name who it belongs to. Results copy as a shareable emoji grid. It is a static site with no accounts or backend.',
    stack: ['TypeScript', 'React', 'Vite'],
    art: 'receipt',
    photo: null,
    sourceCode: null, // repo is private
    demo: 'https://receipt-dle.netlify.app',
  },
  {
    name: 'PintOS',
    size: 'small',
    featured: true,
    category: 'Operating Systems',
    description:
      'A full operating system built from Stanford’s PintOS shell code: virtual memory, a filesystem, threads, multi-threaded processes, user and kernel modes, and custom commands.',
    stack: ['Assembly', 'x86', 'Linux'],
    art: 'terminal',
    photo: null,
    sourceCode: null, // repo is private; set a URL here once it is public
  },
  {
    name: 'F1Tenth Autonomous Car',
    size: 'small',
    featured: true,
    category: 'Robotics',
    description:
      'A small-scale racecar that navigates any building it is placed in, with obstacle detection and avoidance, steering, and speed control.',
    stack: ['Java', 'Python', 'C++'],
    art: 'lidar',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Web Spider & PageRank',
    size: 'small',
    featured: true,
    category: 'Search',
    description:
      'Crawls a domain, builds a corpus of text documents, and serves a custom PageRank-based search engine over it.',
    stack: ['Java'],
    art: 'graph',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Talos Prime',
    size: 'big',
    category: 'Startup',
    description:
      'The launch site for Talos Prime, a sealed, turnkey AI server that sits inside a healthcare or law office so private data never leaves the building. It has a countdown to the January 30, 2027 launch and a waitlist sign-up.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify Forms'],
    art: 'server',
    photo: null,
    sourceCode: null, // repo is private
    demo: 'https://talos-prime.netlify.app',
  },
  {
    name: 'TripTab',
    size: 'big',
    category: 'Travel',
    description:
      'A group expense tracker for international trips. Members join with a code, log expenses in any currency with live conversion, scan receipts with AI, split costs by adult, child, senior or veteran rates, cover each other as sponsors, and settle up through Venmo, PayPal or Zelle. It runs on the web, iOS and Android.',
    stack: ['TypeScript', 'React', 'Firebase', 'Gemini API', 'Capacitor'],
    art: 'globe',
    photo: null,
    sourceCode: null, // repo is private
  },
  {
    name: 'Huffman Encoder',
    size: 'small',
    category: 'Compression',
    description: 'A custom Huffman encoder that compresses both text documents and music files.',
    stack: ['Java'],
    art: 'tree',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Text Categorization',
    size: 'small',
    category: 'Machine Learning',
    description:
      'Sorts thousands of documents from any corpus or set of websites into categories with supervised learning, using k-nearest neighbours, Rocchio and naive Bayes classifiers.',
    stack: ['Java'],
    art: 'graph',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Relevance Feedback',
    size: 'small',
    category: 'Search',
    description:
      'Takes feedback from users on search and categorization results and uses it to classify documents more accurately.',
    stack: ['Java'],
    art: 'terminal',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Flutter Login Tool',
    size: 'small',
    category: 'Mobile',
    description: 'A sign-in flow for a mobile social media app, built in Flutter for iOS and Android.',
    stack: ['Dart', 'Flutter'],
    art: 'phone',
    photo: null,
    sourceCode: null,
  },
  {
    name: 'Cookies & Web Attacks Lab',
    size: 'small',
    category: 'Security',
    description:
      'A web server lab on how browser cookies work, and how cross-site scripting (XSS) and cross-site request forgery (CSRF) attacks abuse them.',
    stack: ['Python'],
    art: 'terminal',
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
// block quote with a linked attribution. Links: [label](https://url) or
// [label](/page).
// **bold** works in paragraphs.
// `sources` is an optional list of [label, url] pairs.
// `sample: true` shows a "Sample" label; delete that line once a post is yours.
export const posts = [
  {
    slug: 'ai-made-us-faster-who-reviews-it',
    title: 'AI Made Us Faster. Now Who Reviews It All?',
    date: '2026-12-04',
    category: 'Tech',
    summary: 'AI lets developers finish tasks far faster than before. Reviewing and validating that work still takes a person, and that is why I built jetwall.',
    body: [
      'AI coding tools have changed how fast developers can work. A task that used to take days, like adding a new endpoint, writing the tests for it, or cleaning up an old module, can now be done in a fraction of the time. That is a real gain.',
      'But writing the code was never the whole job.',
      'AI is like someone who says they can write 1,000 words per minute. Sure, but the person who needs to validate that claim still has to go through and check whether there really are 1,000 words written or not, and whether it’s the same word 1,000 times or if it means anything.',
      'Every change still has to be read, understood, checked, and approved before it ships. Someone has to make sure it does what it should and does not break anything else. AI made writing the code much faster. It did not make reviewing it any faster.',
      'In some ways, review got harder. When you write code by hand, you know every line because you typed it. When AI writes it, the author becomes a reviewer too. They have to validate code they did not write themselves, and then a teammate has to review it again.',
      'And there is more of it. When each developer can finish more tasks in a week, there are more pull requests waiting for review. The time it takes to write a change keeps shrinking. The time it takes to review one carefully does not.',
      '## Faster code, same number of reviewers',
      'This is easy to miss. We tend to measure how fast work gets done, and by that measure AI looks like a clear win. But the bottleneck has shifted from writing code to reviewing it. Pull requests wait for a reviewer. Comments go unanswered. A change that took an hour to write can sit for days before it merges.',
      'Skipping review is not the answer. Review is where mistakes get caught, and that matters even more when more of the code comes from AI. The answer is making review easier to keep up with.',
      '## Where I saw it',
      'I have seen this firsthand in my work as a software developer at General Motors. As AI sped up how quickly developers could complete tasks, the review and validation burden grew with it. That experience is what led me to build [jetwall](/projects).',
      '## What jetwall does',
      'jetwall is a free, open-source workspace for pull requests on GitHub. It puts the review work in one place, so you can see what needs your attention without hunting for it:',
      '**An inbox** of pull requests that need your review, have come back to you, are approved, or are waiting on someone else. You can view it for yourself or for a whole team.',
      '**A sprint board** built from the live state of each pull request, so it always matches GitHub.',
      '**A ranked merge queue** that lists what should merge next, in order. Anyone can move a pull request up, but they have to write down why, and the whole team sees the order and the reasons.',
      '**Team insights**, like how long it takes to get a first review and how long it takes to merge, so you can see where work is getting stuck.',
      '**Slack nudges** that remind reviewers about stale pull requests, tell authors about comments they have not addressed, and let reviewers know when an author replies. Each person adds their Slack ID once, and one message tags everyone who needs to look.',
      '**Teams that own their repos.** Each repository belongs to one team, so its pull requests show up in that team’s views and its Slack messages reach that team’s channel, even when the author works on several teams.',
      '**Shared team settings** with approvals and a change history. Two people editing the same team at once can never silently overwrite each other.',
      'None of this replaces a careful review. It makes sure the right person sees the right change at the right time, so nothing sits forgotten.',
      '## Why the name',
      'I named it jetwall because of Tron. In the Tron universe, a jetwall is the ribbon of light left behind by a light cycle. When I tried to picture what the lifetime of a pull request looks like, I envisioned streaks of light. Each one starts at its own moment, and there might be ten of them moving at once. They drift around in little, strange directions, but they keep moving forward.',
      {
        image: '/images/pr-light-streaks.svg',
        alt: 'Ten streaks of light, each starting at a different time on the left. They jog up and down but keep moving right, and most of them end at a vertical line labeled main.',
        caption: 'How I picture PR lifetimes: each pull request is a streak of light, moving forward until it merges into main.',
      },
      '## Who it is for',
      'I am hoping jetwall helps my own team at GM. I am also building it for the startups I am working on with other developers. Any team that uses AI to write code faster will run into the same problem sooner or later.',
      'It is free and open source. You can [try the live demo](https://jetwall-demo.netlify.app), which runs on sample data plus a read-only snapshot of real pull requests from well-known open-source projects, or find the code on [GitHub](https://github.com/AbishaiMarkGundy/jetwall).',
      'AI made writing code faster. Now reviewers have to keep up.',
    ],
  },
  {
    slug: 'www-ftp-and-ai',
    title: 'What Comes After WWW?',
    date: '2026-11-30',
    category: 'Tech',
    summary: 'The early Internet named its servers after what they did. If AI had been around back then, I think we would all have one more.',
    body: [
      'Ever wonder why web addresses start with WWW? It goes back to a simple habit: people named a server after the job it did. Need a file? Go to the FTP server. Need a web page? Go to the WWW server. The name told you what you would find there.',
      '## Where it started',
      'The story begins with ARPA, the Defense Department agency we now call DARPA. In 1969, its experimental network, the ARPANET, connected its first four sites. Three were universities: UCLA, UC Santa Barbara, and the University of Utah. The fourth was the Stanford Research Institute.',
      'Once computers could talk to each other, people needed a way to share files. The trouble was that every machine worked differently. In 1971, Abhay Bhushan of MIT proposed a fix called the File Transfer Protocol, or FTP. It let you move files between computers without learning how each one worked.',
      '## Then came the Web',
      'The Web came much later, and it did not come from DARPA. Tim Berners-Lee proposed it in 1989 at CERN, the physics lab in Switzerland. He picked the name in 1990 while writing the code.',
      'People often mix up the Web and the Internet. When told that he invented the Internet, he answered, “Sorry, not me! I was lucky enough to invent the Web at the time when the Internet already existed.”',
      'So why call it the World Wide Web? Here is how he explained it:',
      {
        quote: 'Looking for a name for a global hypertext system, an essential element I wanted to stress was its decentralized form allowing anything to link to anything. This form is mathematically a graph, or web. It was designed to be global of course.',
        cite: 'Tim Berners-Lee, W3C FAQ',
        url: 'https://www.w3.org/People/Berners-Lee/FAQ.html',
      },
      'In other words, anything could link to anything, anywhere in the world. He had a few other names in mind first. “Mine of Information” shortened to MOI, which is French for “me.” “The Information Mine” shortened to TIM, his own name. And “Information Mesh” sounded too much like “mess.”',
      '## Why put WWW in front?',
      'The names we type are looked up by a system called DNS, which Paul Mockapetris introduced in 1983. In an interview with Ryan Peterman, he was asked what the WWW is and why it is there:',
      {
        quote: 'Well, what happened was that there were different things. There was email, there was what was called File Transfer Protocol, and there is also the web. So the idea was that if you had an identity, let’s say we’re talking about Stanford, Stanford has Stanford.edu. Okay, well, they get to create names under that. And what we’re going to do is we’re going to say as a convention, if you want to talk to the web server for Stanford, you put a www in front of Stanford.edu.',
        cite: 'Paul Mockapetris, creator of DNS (watch at 10:22)',
        url: 'https://youtu.be/LT4iVeUoL18?t=622',
      },
      'Berners-Lee remembers it the same way. He suggested WWW to match names people were already using, like FTP for files and MAIL for email. One organization, with one name for each thing it offered.',
      '## What if AI had been there too?',
      'Now imagine AI had been invented back then. I think it would have gotten a name too. Every organization online would have four: FTP.example.com for files, MAIL.example.com for email, WWW.example.com for web pages, and AI.example.com for answers.',
      'Or maybe it would be SI.example.com. In September 2026, Executive Order 14434 told federal agencies to say “Super Intelligence,” or SI, instead of “Artificial Intelligence,” or AI. The order only covers the executive branch, and for now it uses SI to mean the same technology. AI or SI, the idea is the same.',
      'Think about what each server gives you. A file server gives you a file. A web server gives you a page. An AI server would give you an answer, straight from the organization, using its own information, at its own address. Today, you usually get that answer through some other company’s product.',
      '## HTTP just got a new way to ask',
      'HTTP is the language browsers and web servers use to talk. You may know its basic commands: GET to read something, POST to send something, PUT to replace it, and DELETE to remove it. In June 2026, it got a new one: QUERY.',
      'Why add another? With GET, your whole request usually goes in the web address, which is a bad fit for a long question. With POST, you can send as much as you need, but nothing says you are only asking and not changing anything. QUERY gives you both. You can send a long question and make it clear that you are only asking. That also makes it safe to retry if the connection drops, and the answer can be saved and reused.',
      'That sounds a lot like asking an AI a question. It is not a perfect match, since an AI can answer the same question differently each time. And if you want an AI to do something, like book a flight, that is still a job for a command like POST. But for asking, QUERY is a better fit than what we had before.',
      '## Where this could go',
      'To be fair, QUERY was not made for AI, and there is no rule that says anyone needs an AI or SI server. The old naming habit has faded too. In the same interview, Mockapetris says the idea of separate machines, with FTP in front of the name, “kind of died out.” These days, people mostly just talk to web servers. An AI server might end up as one more thing the web server does.',
      'But I think the original idea is worth keeping. The Internet grew because any organization could put its own services online, under its own name, for anyone to reach. First it was files. Then it was web pages.',
      'On its October 2026 earnings call, Google said its search revenue was still growing, but more slowly. One reason it gave was that more people are searching with AI Mode, which earns Google less money per search today. As more and more people rely on AI systems to query the internet on their behalf, we will likely need a protocol and interface that makes it more efficient for AI agents to communicate with webpages, gather the information they need, and report back to the users faster. Is that the form of MCPs or [UTCPs](https://www.utcp.io/) for every website? A ton of API calls listed out per website? A brand new protocol? I have absolutely no idea, but I’m excited to find out.',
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
      ['Alphabet Q3 2026 earnings call transcript', 'https://www.fool.com/earnings/call-transcripts/2026/10/29/alphabet-googl-q3-2026-earnings-call-transcript/'],
      ['Executive Order 14434', 'https://www.presidency.ucsb.edu/documents/executive-order-14434-inaugurating-the-era-super-intelligence'],
    ],
  },
  {
    slug: 'technical-debt-is-a-planning-decision',
    title: 'Technical Debt Is a Planning Decision',
    date: '2026-10-30',
    category: 'MBA',
    summary: 'You will deal with technical debt either way. The real choice is whether you do it on your schedule or on its schedule.',
    body: [
      'Every team has a list of things it will fix later. A workaround here, a hard-coded value there, a service everyone is afraid to touch. We call it technical debt and talk about it like a coding problem. I think it is a planning problem.',
      'The shortcut itself is rarely the mistake. Sometimes it is the right call to get something out the door. The mistake is not deciding when you will come back to it.',
      '## Nothing is more permanent than a short-term fix',
      'A short-term fix works, and that is the trouble. Once the pressure is off, there is always something more urgent to do. Then other code starts to depend on it. A new feature is built around it. The people who remember why it was done that way move on to other work.',
      'Before long, the temporary fix is part of the foundation. Nobody chose to make it permanent. Nobody planned to replace it, either, and that had the same result.',
      '## Timing decides the solution',
      'When you address technical debt shapes how well you can address it.',
      'Wait until something breaks, and you are working against the clock. You cannot rethink the design, because too much is built on top of it and people need it working now. So you shoehorn in whatever fits. It solves today’s problem, and it often becomes the next short-term fix.',
      'Plan for it early, and you have choices. You can ask what the system will need to do next year, not just this week. You can compare designs, test them, and move over in small steps. That is how you get a well-designed solution that lasts.',
      'It can be the same team working on the same problem. The difference is when they started.',
      '## Put it on the plan',
      'Treating technical debt as a planning decision can be simple:',
      '**Write it down.** When you take a shortcut, record what you did, why you did it, and what a proper fix would look like. Do it while you still remember.',
      '**Decide when.** Pick a date or a trigger, such as “before we add a second region” or “within 2 sprints’ time.” “Later, when we have more time” is not a plan.',
      '**Save room for it.** If every hour goes to new features, the fix only happens when something fails. Put it on the roadmap next to everything else.',
      '**Know what can wait.** Some debt sits in code that nobody touches. Leaving it alone can be a good decision, as long as it is one you actually made.',
      '## It comes due either way',
      'Skipping this planning can feel like saving time. You are really giving up control over when the work happens. The outage, the missed deadline, or the feature you can no longer build will choose the date for you, and it will not be a convenient one.',
      'Address it sooner, or it will be addressing you in the future.',
    ],
  },
  {
    slug: 'whats-next-for-the-e36',
    title: 'What’s Next for the E36?',
    date: '2026-09-30',
    category: 'Automotive',
    summary: 'The E36 is back on the road. Next up: motor mounts, coilovers, and individual throttle bodies.',
    body: [
      'My E36 went from sitting around on the farm I grew up on, with a warped engine head, to running on the road. Getting there meant rebuilding the engine, the coolant system, and the fuel system. You can read about that in [the garage](/garage#e36).',
      'So what’s next? Three things are on my list: motor mounts that need much love, upgraded coilovers, and the biggest job of the three, an individual throttle body kit.',
      '## Motor mounts: the one it needs',
      'Motor mounts hold the engine in place and soak up its vibration. They are not glamorous, but everything the engine does passes through them. When they wear out, the engine can move around more than it should, and you can get vibration and clunks in the cabin.',
      'Mine need replacing, so the real question is what to replace them with. Factory-style mounts keep the car comfortable. Stiffer polyurethane mounts hold the engine more firmly, but you feel more of it in the cabin. Solid mounts hold it firmest of all, and they make the most sense on a track car.',
      '## Coilovers: the one I’ll feel',
      'A coilover pairs the spring and the damper into one adjustable unit. Depending on the kit, you can set the ride height and change how firmly the car reacts to bumps and body roll.',
      'The E36 has a small twist. From the factory, the front uses a MacPherson strut with the spring around it, while the rear keeps the spring and the shock separate. So part of choosing an E36 kit is deciding whether to keep that rear layout or change it.',
      'Lower and stiffer is easy to buy. Better is harder. A good setup makes the car feel planted without punishing everyone inside, and it needs an alignment once the new parts are on.',
      '## Individual throttle bodies: the big one',
      'An M52 normally breathes through one throttle body that feeds all six cylinders. An individual throttle body kit, or ITBs, moves the throttles much closer to the cylinders, with a separate throat for each one.',
      'The appeal is response and sound. With less air sitting between the throttle and the engine, it can react faster to your right foot, and the intake noise is a big part of the fun. There is BMW history here too: the European E36 M3 came with individual throttle bodies from the factory.',
      'It is also the hardest job of the three. The throttles have to open together evenly. The engine management has to be retuned for a very different way of taking in air. Even the brakes are part of the plan, because the brake booster relies on engine vacuum, and ITBs change how much there is to work with.',
      '## Where to start',
      'The exciting order is throttle bodies first. The sensible order is the opposite.',
      'Motor mounts come first because mine need it, and it makes little sense to add a sharper throttle to an engine that can move around. Coilovers come next, so the car can make better use of what the engine does. The throttle bodies come last, when the rest of the car is ready for them.',
      'It took a lot of work to get this car back on the road. Now I get to make it even better.',
    ],
    sources: [
      ['FCP Euro: How to install E36 coilovers', 'https://www.fcpeuro.com/blog/how-to-install-bmw-e36-coilovers'],
      ['HP Academy: Factory-fitted ITB engines', 'https://hpacademy.com/blog/the-complete-list-of-factory-fitted-itb-engines'],
      ['Jenvey: BMW M52 throttle body kit', 'https://www.jenvey.co.uk/throttle-body-kits/bmw/bmw-m52-6-cly-tbp45-kit-ckb02-kit'],
      ['Turner Motorsport: E36 engine mounts', 'https://www.turnermotorsport.com/BMW-E36-Parts/c-537-bmw-engine-mounts'],
    ],
  },
]
