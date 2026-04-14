export const profile = {
  bannerImage:
    "https://plus.unsplash.com/premium_photo-1672115680958-54438df0ab82",
  avatar: "https://images.unsplash.com/photo-1565076633790-b0deb5d527c7",
  name: "Lokesh Bisht",
  bio: "Exploring mountains, cities, and everything in between.",
  stats: [
    { label: "Countries", value: 18 },
    { label: "Cities", value: 42 },
    { label: "Activities", value: 27 },
  ],
  socials: [
    { type: "instagram", url: "https://instagram.com" },
    { type: "link", url: "https://mytravel.site" },
  ],
  badges: [
    { emoji: "🏔", label: "Trekker" },
    { emoji: "🌍", label: "Explorer" },
  ],
};

export const samplePlaces = [
  {
    id: "rome-2023",
    slug: "rome",
    name: "Rome",
    country: "Italy",
    coverImage:
      "https://images.unsplash.com/photo-1525874684015-58379d421a52?q=80&w=1200&auto=format&fit=crop",
    visitDate: "May 2023",
    summary:
      "Late evening walks near the Colosseum, street musicians, and way too much gelato.",
  },
  {
    id: "paris-2022",
    slug: "paris",
    name: "Paris",
    country: "France",
    coverImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
    visitDate: "September 2022",
    summary:
      "Café hopping, long museum days, and sunset views from Montmartre.",
  },
  {
    id: "kyoto-2024",
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    coverImage:
      "https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=1200&auto=format&fit=crop",
    visitDate: "March 2024",
    summary:
      "Cherry blossoms, early morning temple walks, and quiet streets before sunrise.",
  },
  {
    id: "new-york-2021",
    slug: "new-york-city",
    name: "New York City",
    country: "USA",
    coverImage:
      "https://images.unsplash.com/photo-1549921296-3fd62c6f1b6b?q=80&w=1200&auto=format&fit=crop",
    visitDate: "December 2021",
    summary:
      "Snowy streets, late-night pizza slices, and endless walking across neighborhoods.",
  },
  {
    id: "leh-2023",
    slug: "leh-ladakh",
    name: "Leh–Ladakh",
    country: "India",
    coverImage:
      "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?q=80&w=1200&auto=format&fit=crop",
    visitDate: "July 2023",
    summary:
      "High-altitude drives, quiet monasteries, and some of the clearest night skies ever.",
  },
  {
    id: "bali-2024",
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    coverImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    visitDate: "January 2024",
    summary:
      "Slow mornings, beach sunsets, and days that felt like they had no clock.",
  },
];

export const sampleActivities = [
    {
      id: "scuba-maldives",
      slug: "scuba-diving",
      title: "Scuba Diving",
      location: "Maldives",
      coverImage:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
      date: "Feb 2024",
      level: "Beginner",
      summary: "First open-water dive with reef sharks and coral walls.",
      icon: "🤿",
    },
    {
      id: "trek-hampta",
      slug: "hampta-pass-trek",
      title: "Hampta Pass Trek",
      location: "Himachal Pradesh, India",
      coverImage:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
      date: "Aug 2023",
      level: "Moderate",
      summary: "Multi-day Himalayan trek with river crossings and snow patches.",
      icon: "🥾",
    },
    {
      id: "surf-bali",
      slug: "surfing",
      title: "Surfing",
      location: "Bali, Indonesia",
      coverImage:
        "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1200&auto=format&fit=crop",
      date: "Jan 2024",
      level: "Beginner",
      summary: "Caught my first clean wave after many wipeouts.",
      icon: "🏄‍♂️",
    },
    {
      id: "skydive-dubai",
      slug: "skydiving",
      title: "Skydiving",
      location: "Dubai, UAE",
      coverImage:
        "https://images.unsplash.com/photo-1504457047772-27faf1c00561?q=80&w=1200&auto=format&fit=crop",
      date: "Nov 2022",
      level: "One-time",
      summary: "14,000 ft freefall over the Palm — unforgettable.",
      icon: "🪂",
    },
  ];
  
  export const mapData = [
    {
      id: "paris",
      type: "place",
      title: "Paris",
      country: "France",
      lat: 48.8566,
      lng: 2.3522,
      coverImage: "...",
      activities: [
        {
          id: "street-photography",
          title: "Street Photography",
          icon: "📸",
        },
        {
          id: "museum-hopping",
          title: "Museum Hopping",
          icon: "🏛️",
        },
      ],
    },
    {
      id: "bali",
      type: "place",
      title: "Bali",
      country: "Indonesia",
      lat: -8.3405,
      lng: 115.092,
      coverImage: "...",
      activities: [
        {
          id: "surfing",
          title: "Surfing",
          icon: "🏄‍♂️",
        },
        {
          id: "scuba",
          title: "Scuba Diving",
          icon: "🤿",
        },
      ],
    },
  ];
  