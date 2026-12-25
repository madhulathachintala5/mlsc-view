export type UpcomingEventStatus = "Coming Soon" | "Registration Open";

export type UpcomingEvent = {
  id: string;
  title: string;
  category: string;
  status: UpcomingEventStatus;
  description: string;
  tagline?: string;
  highlight?: string;
  image?: string;
  registrationQr?: string;
  detailsUrl?: string;
  registrationUrl?: string;
  featured?: boolean;
  shortDescription?: string;
  date?: string;
  eventStart?: string;
  organizer?: string;
  collaboration?: string;
  registrationFee?: string;
  prizes?: { place: string; reward: string }[];
  participantBenefit?: string;
};

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: "24-hour-hackathon",
    title: "24-Hour Hackathon",
    category: "Hackathon",
    status: "Coming Soon",
    description: "Build. Innovate. Collaborate. Compete.",
  },
];

export const featuredUpcomingEvent = upcomingEvents.find((event) => event.featured);
export const otherUpcomingEvents = upcomingEvents.filter((event) => !event.featured);

export function getUpcomingEvent(id: string): UpcomingEvent | undefined {
  return upcomingEvents.find((event) => event.id === id);
}
