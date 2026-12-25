import expoPosterAsset from "@/assets/events/poster-2.jpeg.asset.json";
import expo1Asset from "@/assets/events/photo1-3.jpeg.asset.json";
import expo2Asset from "@/assets/events/photo2-3.jpeg.asset.json";
import expo3Asset from "@/assets/events/photo3-3.jpeg.asset.json";
import expo4Asset from "@/assets/events/photo4-3.jpeg.asset.json";
import expo5Asset from "@/assets/events/photo5-2.jpeg.asset.json";
import expo6Asset from "@/assets/events/photo6.jpeg.asset.json";
import expo7Asset from "@/assets/events/photo7.jpeg.asset.json";
import ws1Asset from "@/assets/events/photo1-4.jpeg.asset.json";
import ws2Asset from "@/assets/events/photo2-4.jpeg.asset.json";
import ws3Asset from "@/assets/events/photo3-4.jpeg.asset.json";
import ws4Asset from "@/assets/events/photo4-4.jpeg.asset.json";
import ws5Asset from "@/assets/events/photo5-3.jpeg.asset.json";
import badge1Asset from "@/assets/events/photo1-2.jpeg.asset.json";
import badge2Asset from "@/assets/events/photo2-2.jpeg.asset.json";
import badge3Asset from "@/assets/events/photo3-2.jpeg.asset.json";
import badge4Asset from "@/assets/events/photo4-2.jpeg.asset.json";
import gitgo1Asset from "@/assets/events/photo1.jpeg.asset.json";
import gitgo2Asset from "@/assets/events/photo2.jpeg.asset.json";
import gitgo3Asset from "@/assets/events/photo3.jpeg.asset.json";
import gitgo4Asset from "@/assets/events/photo4.jpeg.asset.json";
import gitgo5Asset from "@/assets/events/photo5.jpeg.asset.json";
import gitgoPosterAsset from "@/assets/events/poster.jpeg.asset.json";
import codingPosterAsset from "@/assets/events/coding-contest-poster.jpeg.asset.json";

export type EventCategory =
  | "Coding"
  | "Competition"
  | "Workshop"
  | "Project Expo"
  | "Community";

export type EventPhoto = {
  /** Image URL. Leave the list empty until real photographs are added. */
  src: string;
  alt: string;
};

export type EventSection = {
  heading: string;
  items: string[];
};

export type MlscEvent = {
  slug: string;
  title: string;
  category: EventCategory;
  date?: string;
  /** Sortable ISO-ish key, newest first. */
  sortKey?: string;
  venue?: string;
  organizer: string;
  context?: string;
  summary: string;
  description: string;
  tagline?: string;
  collaboration?: string;
  registrationFee?: string;
  prizes?: { place: string; reward: string }[];
  participantBenefit?: string;
  /** Poster / cover image URL. When absent a branded cover is rendered. */
  cover?: string;
  poster?: string;
  details?: EventSection[];
  facts?: { label: string; value: string }[];
  gallery: EventPhoto[];
  galleryNote?: string;
  registrationNote?: string;
};

const eventAsset = (filename: string) => `${import.meta.env.BASE_URL}assets/events/${filename}`;

export const events: MlscEvent[] = [
  {
    slug: "codechef-session",
    title: "CodeChef Session",
    category: "Workshop",
    organizer: "MLSC @ VIEW",
    summary:
      "A technical learning session introducing students to CodeChef, competitive programming and coding practice.",
    description:
      "A technical learning session conducted to introduce students to CodeChef, competitive programming and coding practice.",
    facts: [{ label: "Format", value: "Technical learning session" }],
    details: [
      {
        heading: "Event Highlights & Key Takeaways",
        items: [
          "Introduction to the CodeChef platform.",
          "Introduction to competitive programming.",
          "Coding practice.",
        ],
      },
    ],
    gallery: [],
    galleryNote: "Session-specific photographs can be added when they are available.",
  },
  {
    slug: "techritz-2k26",
    title: "Coding Contest 2K26 – TechRitz",
    category: "Competition",
    date: "October 15 & 16, 2026",
    sortKey: "2026-10-16",
    organizer: "Microsoft Learn Student Community (MLSC)",
    summary: "A completed two-round coding competition conducted by MLSC in collaboration with CodeChef.",
    description:
      "Get ready for Coding Contest 2K26 – TechRitz, organized by MLSC in collaboration with CodeChef. Test your programming skills, sharpen your problem-solving abilities, and compete with fellow coders in an exciting coding competition. Challenge your logic, improve your coding skills, and showcase your programming abilities. Something BIG is cooking at MLSC! 🔥",
    tagline: "Think. Code. Compete. Conquer.",
    collaboration: "CodeChef",
    registrationFee: "₹50",
    prizes: [
      { place: "1st Place", reward: "CodeChef Pro" },
      { place: "2nd Place", reward: "CodeChef Pro" },
      { place: "3rd Place", reward: "CodeChef Pro" },
    ],
    participantBenefit: "50% OFF on CodeChef Pro",
    details: [
      {
        heading: "Competition format",
        items: ["The competition was conducted in two rounds."],
      },
    ],
    facts: [
      { label: "In collaboration with", value: "CodeChef" },
      { label: "Registration fee", value: "₹50" },
      { label: "Format", value: "Two rounds" },
    ],
    cover: eventAsset("techritz-2k26-lab-06.jpeg"),
    poster: eventAsset("techritz-2k26-poster.jpeg"),
    gallery: [
      { src: eventAsset("techritz-2k26-lab-01.jpeg"), alt: "Students taking part in the TechRitz 2K26 coding contest in the computer lab" },
      { src: eventAsset("techritz-2k26-lab-02.jpeg"), alt: "Contestants working at desktop computers during TechRitz 2K26" },
      { src: eventAsset("techritz-2k26-lab-03.jpeg"), alt: "Participants focused on their coding contest work in the lab" },
      { src: eventAsset("techritz-2k26-lab-04.jpeg"), alt: "Students speaking during the TechRitz 2K26 coding contest" },
      { src: eventAsset("techritz-2k26-lab-05.jpeg"), alt: "Participants working at their computers during the event" },
      { src: eventAsset("techritz-2k26-lab-06.jpeg"), alt: "Participants posing in the lab with TechRitz round information displayed on the screen" },
      { src: eventAsset("techritz-2k26-lab-07.jpeg"), alt: "Students reviewing paperwork during the coding contest" },
      { src: eventAsset("techritz-2k26-lab-09.jpeg"), alt: "View across the computer lab during TechRitz 2K26" },
      { src: eventAsset("techritz-2k26-lab-10.jpeg"), alt: "Participants working through the coding contest at their computers" },
      { src: eventAsset("techritz-2k26-poster.jpeg"), alt: "Official Coding Contest 2K26 – TechRitz poster" },
    ],
  },
  {
    slug: "techritz-2k26",
    title: "Coding Contest 2K26 – TechRitz",
    category: "Competition",
    date: "October 15 & 16, 2026",
    sortKey: "2026-10-16",
    organizer: "Microsoft Learn Student Community (MLSC)",
    summary:
      "A completed two-round coding competition conducted by MLSC in collaboration with CodeChef.",
    description:
      "Coding Contest 2K26 – TechRitz brought students together to test their programming skills, sharpen problem-solving abilities and compete with fellow coders. Organized by MLSC in collaboration with CodeChef, the competition challenged participants to think logically, practice coding and showcase their programming abilities.",
    tagline: "Think. Code. Compete. Conquer.",
    collaboration: "CodeChef",
    registrationFee: "₹50",
    prizes: [
      { place: "1st Place", reward: "CodeChef Pro" },
      { place: "2nd Place", reward: "CodeChef Pro" },
      { place: "3rd Place", reward: "CodeChef Pro" },
    ],
    participantBenefit: "50% OFF on CodeChef Pro",
    details: [
      {
        heading: "Competition format",
        items: ["The competition was conducted in two rounds."],
      },
      {
        heading: "Prizes & participant benefit",
        items: [
          "CodeChef Pro for 1st, 2nd and 3rd place.",
          "All participants receive 50% OFF on CodeChef Pro.",
        ],
      },
    ],
    facts: [
      { label: "In collaboration with", value: "CodeChef" },
      { label: "Registration fee", value: "₹50" },
      { label: "Format", value: "Two rounds" },
    ],
    cover: eventAsset("techritz-2k26-lab-06.jpeg"),
    poster: eventAsset("techritz-2k26-poster.jpeg"),
    gallery: [
      { src: eventAsset("techritz-2k26-lab-01.jpeg"), alt: "Students taking part in the TechRitz 2K26 coding contest in the computer lab" },
      { src: eventAsset("techritz-2k26-lab-02.jpeg"), alt: "Contestants working at desktop computers during TechRitz 2K26" },
      { src: eventAsset("techritz-2k26-lab-03.jpeg"), alt: "Participants focused on their coding contest work in the lab" },
      { src: eventAsset("techritz-2k26-lab-04.jpeg"), alt: "Students speaking during the TechRitz 2K26 coding contest" },
      { src: eventAsset("techritz-2k26-lab-05.jpeg"), alt: "Participants working at their computers during the event" },
      { src: eventAsset("techritz-2k26-lab-06.jpeg"), alt: "Participants posing in the lab with TechRitz round information displayed on the screen" },
      { src: eventAsset("techritz-2k26-lab-07.jpeg"), alt: "Students reviewing paperwork during the coding contest" },
      { src: eventAsset("techritz-2k26-lab-09.jpeg"), alt: "View across the computer lab during TechRitz 2K26" },
      { src: eventAsset("techritz-2k26-lab-10.jpeg"), alt: "Participants working through the coding contest at their computers" },
    ],
  },
  {
    slug: "codechef-session",
    title: "CodeChef Session",
    category: "Workshop",
    organizer: "MLSC @ VIEW",
    summary: "A technical learning session introducing students to CodeChef, competitive programming and coding practice.",
    description:
      "A technical learning session conducted to introduce students to CodeChef, competitive programming and coding practice.",
    facts: [{ label: "Format", value: "Technical learning session" }],
    details: [
      {
        heading: "Event Highlights & Key Takeaways",
        items: [
          "Introduction to the CodeChef platform.",
          "Introduction to competitive programming.",
          "Coding practice.",
        ],
      },
    ],
    gallery: [],
    galleryNote: "No session-specific photographs have been supplied yet.",
  },
  {
    slug: "ai-project-expo",
    title: "AI Project Expo",
    category: "Project Expo",
    date: "7–8 August 2026",
    sortKey: "2026-08-08",
    venue: "Vignan's Institute of Engineering for Women",
    organizer: "MLSC",
    summary:
      "A two-round project showcase where student projects were evaluated in the qualifying round and selected teams advanced to the final expo.",
    description:
      "A two-round project showcase where student projects were evaluated in the qualifying round and selected teams advanced to the final project expo.",
    details: [
      {
        heading: "Round 1 — Qualifying Round (7 August 2026)",
        items: [
          "Projects were examined by judges.",
          "Selected projects qualified for Round 2.",
        ],
      },
      {
        heading: "Round 2 — Project Expo Round (8 August 2026)",
        items: [
          "Qualified teams presented their projects in an expo.",
          "Projects were examined by the evaluators.",
          "Top 2–3 teams were announced.",
        ],
      },
      {
        heading: "Certificates & Awards",
        items: [
          "Participation certificate for students participating in Round 1.",
          "Merit certificate for students qualifying for Round 2.",
          "Prizes for winning teams.",
        ],
      },
      {
        heading: "Contest Rule",
        items: [
          "Projects could be working projects, including AI-generated or vibe-coded projects.",
          "Participants were required to use Microsoft Copilot for research, development or debugging.",
        ],
      },
    ],
    facts: [
      { label: "Team size", value: "3–5 members" },
      { label: "Participation fee", value: "₹20 per head" },
    ],
    cover: expoPosterAsset.url,
    gallery: [
      { src: expoPosterAsset.url, alt: "Official AI Project Expo poster by MLSC @ VIEW" },
      { src: expo1Asset.url, alt: "Judges reviewing a student team's AI project during the qualifying round" },
      { src: expo2Asset.url, alt: "Student team presenting their AI project on a laptop to an evaluator" },
      { src: expo3Asset.url, alt: "Students demonstrating their project to judges in the classroom" },
      { src: expo4Asset.url, alt: "A team explaining their AI project to faculty evaluators" },
      { src: expo5Asset.url, alt: "Group photograph of AI Project Expo participants and faculty" },
      { src: expo6Asset.url, alt: "Faculty observing project demonstrations during the expo round" },
      { src: expo7Asset.url, alt: "Students presenting their project to a faculty evaluator at the expo" },
    ],
  },
  {
    slug: "club-members-badge-distribution",
    title: "Club Members Badge Distribution",
    category: "Community",
    date: "August 2026",
    sortKey: "2026-08-20",
    venue: "Seminar Hall, Vignan's Institute of Engineering for Women",
    organizer: "MLSC",
    summary:
      "An official MLSC recognition event where club members received their community badges.",
    description:
      "An official MLSC recognition event where club members received their community badges.",
    cover: badge1Asset.url,
    gallery: [
      { src: badge1Asset.url, alt: "MLSC @ VIEW club members and faculty group photo at the badge distribution ceremony" },
      { src: badge2Asset.url, alt: "Faculty pinning an MLSC badge on a club member on stage" },
      { src: badge3Asset.url, alt: "MLSC members applauding on stage during the badge distribution ceremony" },
      { src: badge4Asset.url, alt: "A club member receiving her MLSC badge from faculty" },
    ],
  },
  {
    slug: "first-year-workshop",
    title: "Workshop for First-Year Students",
    category: "Workshop",
    date: "July 2026",
    sortKey: "2026-07-15",
    venue: "Vignan's Institute of Engineering for Women",
    organizer: "MLSC",
    summary:
      "An introductory workshop helping first-year students begin exploring Microsoft tools and the wider technology ecosystem.",
    description:
      "An introductory workshop designed to introduce first-year students to various Microsoft tools and technologies and help them begin exploring the technology ecosystem.",
    cover: ws1Asset.url,
    gallery: [
      { src: ws1Asset.url, alt: "MLSC members introducing Microsoft PowerPoint to first-year students" },
      { src: ws2Asset.url, alt: "Session on GitHub during the first-year workshop" },
      { src: ws3Asset.url, alt: "Microsoft Word session for first-year students" },
      { src: ws4Asset.url, alt: "Students attending an interactive session during the workshop" },
      { src: ws5Asset.url, alt: "Debug Arena session at the first-year workshop" },
    ],
  },
  {
    slug: "git-and-go-contest",
    title: "Git & Go Contest",
    category: "Competition",
    date: "16–17 June 2026",
    sortKey: "2026-06-17",
    venue: "Vignan's Institute of Engineering for Women",
    organizer: "MLSC",
    summary:
      "A contest on using Git and GitHub effectively — collaborating through version control and deploying projects.",
    description:
      "A competition among participants to effectively use Git and GitHub, collaborate through version control, and deploy their projects.",
    details: [
      {
        heading: "Themes",
        items: ["Code", "Collaborate", "Commit", "Conquer"],
      },
      {
        heading: "Certificates & Prizes",
        items: [
          "Certificates provided to all participants.",
          "Prizes for the top 3 teams.",
        ],
      },
    ],
    facts: [
      { label: "Team size", value: "2–4 members" },
      { label: "Participation fee", value: "₹20 per head" },
    ],
    poster: gitgoPosterAsset.url,
    cover: gitgoPosterAsset.url,
    gallery: [
      { src: gitgoPosterAsset.url, alt: "Official Git & Go contest poster" },
      { src: gitgo5Asset.url, alt: "Session on GitHub fundamentals and collaborative development during Git & Go" },
      { src: gitgo1Asset.url, alt: "Ribbon-cutting inauguration of the Git & Go contest" },
      { src: gitgo2Asset.url, alt: "Participants working at the computer lab during the Git & Go contest" },
      { src: gitgo3Asset.url, alt: "Team collaborating around a workstation during the Git & Go contest" },
      { src: gitgo4Asset.url, alt: "Wide view of the lab filled with Git & Go contest participants" },
    ],
  },
  {
    slug: "coding-contest-techritz-2k25",
    title: "Coding Contest",
    category: "Coding",
    date: "10th – 11th October 2025",
    sortKey: "2025-10-11",
    venue: "Offline at Vignan's Institute of Engineering for Women",
    organizer: "Microsoft Learn Student Community (MLSC)",
    context: "Techritz 2K25",
    summary:
      "A national-level women-focused coding contest conducted as part of Techritz 2K25.",
    description:
      "Welcome to the Coding Contest organized by the Microsoft Learn Student Community (MLSC) of the CSE Department as a part of Techritz 2K25 – A National-level Women TechFest happening on 10th – 11th October 2025.",
    details: [
      {
        heading: "Event Details",
        items: [
          "Eligibility: Exclusively for Girls (Women Participants Only) 👩‍💻",
          "Mode: Offline at Vignan's Institute of Engineering for Women",
          "Registration Fee: ₹50/- per person",
          "Date: 10th – 11th October 2025",
        ],
      },
      {
        heading: "Rounds",
        items: [
          "Round 1 — focused on understanding skills and basic programming.",
          "Round 2 — focused on problem-solving skills.",
          "Round 3 — focused on time, accuracy and problem-solving ability.",
        ],
      },
      {
        heading: "Prizes & Rewards",
        items: [
          "🏆 Top 3 Winners will get CodeChef Pro subscription for FREE 🎁",
          "🏅 Many more exciting prizes for the winners!",
        ],
      },
    ],
    facts: [
      { label: "Eligibility", value: "Women participants only" },
      { label: "Mode", value: "Offline — VIEW campus" },
      { label: "Registration fee", value: "₹50/- per person" },
      { label: "Organized by", value: "MLSC, Dept. of CSE" },
    ],
    poster: codingPosterAsset.url,
    cover: codingPosterAsset.url,
    registrationNote:
      "Make sure to register through the given QR code / form before the deadline.",
    gallery: [
      {
        src: codingPosterAsset.url,
        alt: "Official Coding Contest poster for Techritz 2K25 with registration QR code",
      },
    ],
  },
];

export const eventCategories = [
  "All",
  "Competitions",
  "Workshops",
  "Expo",
  "Community",
] as const;

export type EventFilter = (typeof eventCategories)[number];

export const featuredCompletedEvents = events.filter(
  (event) => event.slug === "codechef-session" || event.slug === "techritz-2k26",
);

export const featuredCompletedEventSlugs = featuredCompletedEvents.map((event) => event.slug);

export const archivedEvents = events.filter(
  (event) => !featuredCompletedEventSlugs.includes(event.slug),
);

export function matchesFilter(event: MlscEvent, filter: EventFilter): boolean {
  switch (filter) {
    case "All":
      return true;
    case "Competitions":
      return event.category === "Competition" || event.category === "Coding";
    case "Workshops":
      return event.category === "Workshop";
    case "Expo":
      return event.category === "Project Expo";
    case "Community":
      return event.category === "Community";
    default:
      return true;
  }
}

export function getEvent(slug: string): MlscEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export const recentEvents = events.slice(0, 4);

export const timeline = [
  { period: "October 2025", title: "Coding Contest", slug: "coding-contest-techritz-2k25" },
  { period: "June 2026", title: "Git & Go Contest", slug: "git-and-go-contest" },
  { period: "July 2026", title: "First-Year Workshop", slug: "first-year-workshop" },
  { period: "August 2026", title: "AI Project Expo", slug: "ai-project-expo" },
  {
    period: "August 2026",
    title: "Club Members Badge Distribution",
    slug: "club-members-badge-distribution",
  },
];
