// All site copy lives here. Edit text freely; components read from this file.

import icpcPhoto from "@/assets/awards/icpc.jpg";
import osuGeminiPhoto from "@/assets/awards/osu-gemini.jpg";
import insforgeQoderPhoto from "@/assets/awards/insforge-qoder.jpg";
import cvMetaPhoto from "@/assets/awards/cv-meta.jpg";
import echomarkLogo from "@/assets/echomark-logo.webp";
import graduationPhoto from "@/assets/wwu-graduation.jpg";

export type Tile = { title: string; caption: string };

/** A panel photo. Shown in place of the tile grid. `position` is a CSS object-position for the crop;
 * `aspect` (e.g. "4/3") overrides the default 16:9 frame for photos that would lose too much to it;
 * `maxWidth` (px) shrinks the frame below the default 650px, e.g. so a square photo isn't too tall;
 * `radius` is a CSS border-radius that rounds the frame (e.g. "22%" for a soft rounded square). */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  aspect?: string;
  maxWidth?: number;
  radius?: string;
};

/** A small mark that rises from behind the tile grid when the panel opens; `name` then sweeps out from behind it. */
export type Logo = { src: string; alt: string; width: number; height: number; name?: string };

/** A published paper. Shown in place of the tile grid. `self` is highlighted in the author list. */
export type Publication = {
  venue: string;
  kind: string;
  title: string;
  authors: string[];
  self: string;
  doi: string;
  href: string;
  linkLabel: string;
};

export type Row = {
  slug: string;
  number: string;
  title: string;
  date: string;
  meta: string[];
  summary: string;
  /** Four tiles in a row. With a `photo` too, they stack into a vertical column beside the photo. */
  tiles?: [Tile, Tile, Tile, Tile];
  logo?: Logo;
  photo?: Photo;
  publication?: Publication;
  bodyHeading: "The role" | "The work";
  body: string[];
  chips?: string[];
  link?: { label: string; href: string };
};

export const site = {
  name: "Israel Avendano Jr",
  nameLines: ["Israel", "Avendano Jr"] as const,
  // Set to the published address (e.g. "https://israel.lovable.app") so share cards, canonical and sitemap use absolute URLs.
  siteUrl: "",
  title: "Israel Avendano Jr — Software Engineer",
  topbarLeft: "Israel Avendano Jr — Portfolio ’27",
  status: "Open to connect · Bellevue, WA",
  tagline: "Passionate about making interdisciplinary software that helps real people.",
  /** `slug` is the Index row the role line links to (it opens that row and borrows its logo). */
  role: { before: "SWE", at: "@", after: "EchoMark", slug: "echomark" },
  email: "israelavendanojr@gmail.com",
  linkedin: "https://linkedin.com/in/israelavendanojr",
  github: "https://github.com/israelavendanojr",
  resume: "https://drive.google.com/file/d/1OLJd1--KuEGbTXogjpD7M8BWAYhQD-VP/view?usp=sharing",
  jobTitle: "Software Engineer",
  worksFor: "EchoMark",
  alumniOf: "Western Washington University",
};

export const labels = {
  skip: "Skip to content",
  index: "Index",
  expandAll: "Expand all",
  collapseAll: "Collapse all",
  workingWith: "Working with",
  stack: "Stack",
  sayHi: "Say hi",
  footerLine: "Open to connecting with folks in SWE, AI, robotics, and beyond.",
  letsTalk: "Let’s talk",
  linkedin: "LinkedIn",
  github: "GitHub",
  copyEmail: "Copy email",
  emailCopied: "Email copied",
  copied: "Copied",
  clockPrefix: "Pacific time",
  resume: "Resume",
  email: "Email",
  links: "Links",
  copyright: "© 2027 Israel Avendano Jr",
  backToTop: "Back to top",
  doi: "DOI",
  notFoundTitle: "Not in the index.",
  notFoundLink: "Back to the index",
};

export const stack = ["TypeScript", "Python", "C++", "C#", "React", "Express.js", ".NET", "FastAPI", "AWS", "ROS2", "PyTorch", "LLMs"];

export const rows: Row[] = [
  {
    slug: "echomark",
    number: "01",
    title: "Software Engineer, EchoMark",
    date: "Present",
    meta: ["Software Engineer", "Jun 2026 – Present", "Bellevue, WA"],
    summary:
      "I help build EchoMark’s watermarking platform — making it faster, easier to integrate, and ready for the enterprises that depend on it.",
    tiles: [
      { title: "APIs", caption: "The public API customers build on" },
      { title: "Scale", caption: "Proving the platform holds up for large clients" },
      { title: "Performance", caption: "Leaner, faster, cheaper to run" },
      { title: "Security", caption: "A desktop client that’s hard to tamper with" },
    ],
    logo: { src: echomarkLogo, alt: "EchoMark logo", width: 256, height: 256, name: "EchoMark" },
    bodyHeading: "The role",
    body: [
      "My work spans backend and cloud. I design endpoints that customers integrate with directly, build the infrastructure we use to test the product at enterprise scale, and chase down whatever slows it down. On the client side, I make sure watermarking stays on and can’t be switched off.",
      "It’s my first role out of school, and it’s been a crash course in owning systems end to end, from design doc to production.",
    ],
    chips: ["TypeScript", "Node / Express", "AWS", "Infrastructure as code", "C# / .NET"],
  },
  {
    slug: "wwu",
    number: "02",
    title: "B.S. Computer Science, WWU",
    date: "2026",
    meta: ["Western Washington University", "2023 – 2026", "Bellingham, WA"],
    summary:
      "I studied computer science with a minor in mathematics — and spent as much time in labs and contests as in lectures.",
    photo: {
      src: graduationPhoto,
      alt: "Israel in his graduation gown and leis, holding his Western Washington University diploma and a bouquet of flowers",
      width: 990,
      height: 990,
      aspect: "9/10",
      position: "80% center",
      maxWidth: 380,
      radius: "22%",
    },
    tiles: [
      { title: "Data Structures", caption: "The right shape for the data" },
      { title: "Algorithms", caption: "Proofs to contest-speed code" },
      { title: "System Design", caption: "How the pieces fit at scale" },
      { title: "Machine Learning", caption: "Models, from the math up" },
    ],
    bodyHeading: "The work",
    body: [
      "School gave me the fundamentals, but the part I value most happened around the coursework: joining research labs, working on autonomous vehicles and robotics, and co-authoring a published paper.",
      "On the side I competed in ICPC and hackathons, which taught me to think quickly, work well on a team, and ship something real under a deadline.",
    ],
    chips: ["Algorithms", "Systems", "Math", "C++", "Python"],
  },
  {
    slug: "huang-lab",
    number: "03",
    title: "Autonomous Vehicle Researcher, Huang Lab",
    date: "2025-26",
    meta: ["Researcher", "Sep 2025 – Jun 2026", "Bellingham, WA"],
    summary:
      "I researched how self-driving cars can learn from the moments a human takes over, so they can spot accident-prone situations early.",
    tiles: [
      { title: "Autonomy", caption: "Making self-driving systems safer" },
      { title: "Human factors", caption: "Learning from when people take the wheel" },
      { title: "Real-time systems", caption: "Tooling that captures takeovers as they happen" },
      { title: "Published", caption: "Work that became a peer-reviewed paper" },
    ],
    bodyHeading: "The work",
    body: [
      "When a human driver grabs the wheel, it’s a signal that something about the situation felt unsafe. I built real-time tooling that captures those takeovers, so the research could study them and teach a vehicle to recognise risky moments sooner.",
      "The work led to a paper published at IEEE SMC (see row 05).",
    ],
    chips: ["C++", "ROS2", "Autoware", "RViz", "PostgreSQL"],
  },
  {
    slug: "mrrp-lab",
    number: "04",
    title: "Robotics Researcher, MRRP Lab",
    date: "2025–26",
    meta: ["Researcher · Team lead", "Apr 2025 – Apr 2026", "Bellingham, WA"],
    summary:
      "I led a small team building a drone that carries out multi-step missions described in plain English.",
    tiles: [
      { title: "Language → action", caption: "From a sentence to a flight" },
      { title: "Team lead", caption: "Guiding a team of three" },
      { title: "Formal planning", caption: "Turning words into precise flight plans" },
      { title: "Simulation", caption: "Testing missions safely before they fly" },
    ],
    bodyHeading: "The work",
    body: [
      "The idea is simple to say and hard to build: tell a drone what you want in everyday language and have it plan and fly the whole mission. We turned instructions into formal flight plans and tested them in simulation.",
      "I fine-tuned a language model and wrapped it in an agent workflow, and led the three of us from early prototypes to working missions.",
    ],
    chips: ["Python", "LLMs", "LangGraph", "HuggingFace", "AWS SageMaker", "Gazebo"],
  },
  {
    slug: "ieee-smc",
    number: "05",
    title: "Co-author, published at IEEE SMC",
    date: "2026",
    meta: ["Second author", "IEEE SMC 2026", "IEEE International Conference on Systems, Man, and Cybernetics"],
    summary:
      "A paper on detecting accident-prone driving scenarios from very few examples, using an approach modelled on human-error theory.",
    publication: {
      venue: "IEEE SMC 2026",
      kind: "Conference paper",
      title: "Learning from Mistakes Like Humans: a Safety Mechanism for Autonomous Driving Systems",
      authors: ["Fuqun Huang", "Israel Avendano", "Daniel Venable", "Madisen Cordell", "Sophia Sloan", "Sam Bardsley"],
      self: "Israel Avendano",
      doi: "10.1109/SMC63593.2026.11788323",
      href: "https://ieeexplore.ieee.org/abstract/document/11788323",
      linkLabel: "Read on IEEE Xplore",
    },
    bodyHeading: "The work",
    body: [
      "Dangerous driving moments are rare, which makes them hard to learn from. This paper looks at spotting them from only a handful of examples, borrowing ideas from research on why humans make errors.",
      "It grew out of my work at Huang Lab, where I was second author.",
    ],
  },
  {
    slug: "icpc",
    number: "06",
    title: "Gold WA · Bronze PNW, ICPC",
    date: "Award",
    meta: ["International Collegiate Programming Contest", "Gold · Washington", "Bronze · Pacific Northwest"],
    summary:
      "Team-based algorithmic problem solving under time pressure — and medals at both the state and regional level.",
    photo: {
      src: icpcPhoto,
      alt: "ICPC competitors posing together in front of the giant W sculpture at UW Tacoma",
      width: 1280,
      height: 720,
    },
    bodyHeading: "The work",
    body: [
      "ICPC is a team contest: a set of tough algorithmic problems, a strict time limit, and a shared computer. Winning comes down to reading problems carefully, splitting work well, and trusting each other.",
      "Our team took gold in Washington and bronze in the Pacific Northwest regional.",
    ],
  },
  {
    slug: "verdict",
    number: "07",
    title: "2nd · OSU × Google Gemini Hackathon",
    date: "Award",
    meta: ["Hackathon · 2nd of 100+ teams", "May 2026", "Project: Verdict"],
    summary: "Verdict is a multimodal video generator that helps people tell stories about social issues.",
    photo: {
      src: osuGeminiPhoto,
      alt: "Our team on stage at BeaverHacks holding our prizes for second place",
      width: 800,
      height: 496,
      position: "center 35%",
    },
    bodyHeading: "The work",
    body: [
      "We wanted to make it easier to turn an important issue into a video people actually watch. Verdict takes an idea and generates a short multimodal video around it.",
      "We built it over a hackathon weekend and placed second out of more than 100 teams.",
    ],
    chips: ["React Native", "FastAPI", "Supabase", "Google Gemini API"],
  },
  {
    slug: "snag",
    number: "08",
    title: "2nd · Insforge × Qoder Hackathon",
    date: "Award",
    meta: ["Hackathon · 2nd of 30+ teams", "Mar 2026", "Project: Snag."],
    summary: "Snag. is an autonomous shopping agent that keeps an eye on prices so you don’t have to.",
    photo: {
      src: insforgeQoderPhoto,
      alt: "Our team holding the second-place trophy and medal at the Insforge × Qoder AI Agent Hackathon",
      width: 2400,
      height: 1350,
      position: "center 30%",
    },
    bodyHeading: "The work",
    body: [
      "Snag. takes the tedious part out of shopping: tell it what you want and it tracks prices on its own.",
      "We built it during the hackathon and placed second out of more than 30 teams.",
    ],
    chips: ["React Native", "FastAPI", "Claude API"],
  },
  {
    slug: "crowdvision",
    number: "09",
    title: "6th · Cerebral Valley × Meta Hackathon",
    date: "Award",
    meta: ["Hackathon · Top 6 of 300+ participants", "Jun 2025", "Project: CrowdVision"],
    summary: "CrowdVision is a crowd-safety platform built on LLaMA 4.",
    photo: {
      src: cvMetaPhoto,
      alt: "Finalists at the Cerebral Valley × Meta hackathon holding their LLaMA figurines",
      width: 800,
      height: 450,
    },
    bodyHeading: "The work",
    body: [
      "Crowds can turn dangerous quickly. CrowdVision explores how AI can help people watching over large gatherings stay ahead of problems.",
      "We built it on LLaMA 4 during the hackathon and finished in the top six of more than 300 participants.",
    ],
    chips: ["React", "Flask", "TypeScript", "Python", "LLaMA 4", "Roboflow"],
  },
];
