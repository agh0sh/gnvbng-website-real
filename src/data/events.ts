/**
 * Shared event data — consumed by the homepage "Upcoming Event Spotlight",
 * the Yearly Events page, the Event Archives page, and the Magazine page.
 */

const POSTIMG = "https://i.postimg.cc";

export interface CommunityEvent {
  id: string;
  name: string;
  /** Display label for the 📅 date line. */
  date: string;
  /** Display label for the 📍 location line. */
  location: string;
  description: string;
  image?: string;
  /** Local illustrated fallback if the photo fails to load. */
  fallbackImage: string;
  /** Used to order the spotlight by when the event happens (ascending). */
  sortOrder: number;
}

export const events: CommunityEvent[] = [
  {
    id: "saraswati-puja",
    fallbackImage: "/images/event-saraswati-puja.svg",
    name: "Saraswati Puja",
    date: "February 2027",
    location: "Gainesville, Florida",
    description:
      "Join the Gainesville Bengali Association as we celebrate Saraswati Puja, honoring the goddess of knowledge, music, and learning. The event will include traditional prayers, cultural performances, community lunch, and activities for children.",
    image: `${POSTIMG}/f3nn9qRD/saraswati-2.jpg`,
    sortOrder: 2,
  },
  {
    id: "holi",
    fallbackImage: "/images/event-holi.svg",
    name: "Holi Festival",
    date: "March 2027",
    location: "Gainesville, Florida",
    description:
      "A vibrant celebration of colors, music, and community spirit marking the arrival of spring.",
    image: `${POSTIMG}/1ghhq73P/holi-1.jpg`,
    sortOrder: 3,
  },
  {
    id: "poila-boishakh",
    fallbackImage: "/images/event-poila-boishakh.svg",
    name: "Poila Boishakh",
    date: "April 2027",
    location: "Gainesville, Florida",
    description:
      "Celebrating the Bengali New Year with food, music, and outdoor festivities.",
    image: `${POSTIMG}/B899K7nf/poila-boishakh-2.jpg`,
    sortOrder: 4,
  },
  {
    id: "freshers",
    fallbackImage: "/images/event-freshers.svg",
    name: "Freshers' Welcome",
    date: "September 2027",
    location: "University of Florida / Gainesville",
    description:
      "Welcoming new students, professionals, and families to the Bengali community in Gainesville.",
    sortOrder: 9,
  },
  {
    id: "durga-puja",
    fallbackImage: "/images/event-durga-puja.svg",
    name: "Durga Puja",
    date: "October 2027",
    location: "Gainesville, Florida",
    description:
      "Durga Puja is the largest celebration hosted by GNVBNG, bringing together the Bengali community for worship, cultural programs, and social gatherings.",
    image: `${POSTIMG}/fV0QkQDz/durga-puja-2.jpg`,
    sortOrder: 10,
  },
  {
    id: "performances",
    fallbackImage: "/images/event-performances.svg",
    name: "Cultural Performances",
    date: "Throughout the Year",
    location: "Various Locations",
    description:
      "Music, dance, drama, and guest performances celebrating Bengali arts.",
    sortOrder: 12,
  },
];

/** Events ordered by when they occur — used by the homepage spotlight. */
export const upcomingEvents: CommunityEvent[] = [...events].sort(
  (a, b) => a.sortOrder - b.sortOrder,
);

export interface ArchiveEntry {
  fallbackImage?: string;
  name: string;
  year: string;
  description: string;
  image?: string;
}

export const archiveEntries: ArchiveEntry[] = [
  {
    name: "Durga Puja",
    year: "2024",
    description:
      "Worship, cultural programs, and community gathering — moments from our 2024 celebration.",
    image: `${POSTIMG}/QBGGTYdG/durga-puja-3.jpg`,
  },
  {
    name: "Holi Festival",
    year: "2024",
    description:
      "A vibrant celebration of colors, music, and community spirit.",
    image: `${POSTIMG}/1ghhq73P/holi-1.jpg`,
  },
  {
    name: "Freshers' Welcome",
    year: "2024",
    description:
      "Welcoming new students, professionals, and families to the community.",
  },
];

export interface MagazineEdition {
  year: string;
  file: string;
  latest?: boolean;
}

export const magazineEditions: MagazineEdition[] = [
  {
    year: "2025",
    file: "https://gnvbng-website.vercel.app/pdfs/kumirdanga_2025.pdf",
    latest: true,
  },
  {
    year: "2024",
    file: "https://gnvbng-website.vercel.app/pdfs/kumirdanga_2024.pdf",
  },
  {
    year: "2023",
    file: "https://gnvbng-website.vercel.app/pdfs/kumirdanga_2023.pdf",
  },
  {
    year: "2019",
    file: "https://gnvbng-website.vercel.app/pdfs/kumirdanga_2019.pdf",
  },
];
