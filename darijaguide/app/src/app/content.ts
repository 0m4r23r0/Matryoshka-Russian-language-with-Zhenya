// Semantic page content extracted from recognized recipe sections.

export type ListRowDataItem = {
  href: string;
  label: string;
};
export const listRowData: ListRowDataItem[] = [
    { href: "/#lessons", label: "Lessons" },
    { href: "/#app", label: "The app" },
    { href: "/#prices", label: "Prices" },
    { href: "/#letters", label: "Letters" }
];

export type FeaturesItem = {
  variant: string;
  title: string;
  description?: string;
  stat: string;
};
export const features: FeaturesItem[] = [
    { variant: "greetings-essentials", title: "Greetings & Essentials", description: "Kidayra labas?", stat: "34" },
    { variant: "getting-around", title: "Getting Around", description: "Stop here, please", stat: "31" },
    { variant: "at-the-restaurant", title: "At the Restaurant", description: "It was delicious", stat: "31" },
    { variant: "at-the-hotel", title: "At the Hotel", description: "I have a reservation", stat: "13" },
    { variant: "shopping-souks", title: "Shopping & Souks", description: "It's too expensive!", stat: "23" },
    { variant: "emergencies-health", title: "Emergencies & Health", description: "Where is the hospital?", stat: "28" },
    { variant: "useful-places", title: "Useful Places", description: "Where is the toilet?", stat: "12" },
    { variant: "culture-local-tips", title: "Culture & Local Tips", description: "Can I take a photo?", stat: "11" },
    { variant: "local-expressions", title: "Local Expressions", description: "It's okay / Never mind", stat: "10" },
    { variant: "numbers", title: "Numbers", description: "Khamsa w 3echrin derhem", stat: "100" },
    { variant: "mini-dictionary", title: "Mini Dictionary", stat: "94" }
];

export type ListRow2DataItem = {
  href: string;
  label: string;
};
export const listRow2Data: ListRow2DataItem[] = [
    { href: "/#lessons", label: "How lessons work" },
    { href: "/#prices", label: "Lesson prices" },
    { href: "/#app", label: "The darijaguide app" },
    { href: "/#about", label: "About Salma" },
    { href: "/lesson-policy", label: "Lesson policy" },
    { href: "/reviews", label: "Student reviews" },
    { href: "/#faq", label: "FAQ" }
];

export type ListRow3DataItem = {
  href: string;
  label: string;
};
export const listRow3Data: ListRow3DataItem[] = [
    { href: "https://www.tiktok.com/@darijaguide", label: "TikTok" },
    { href: "https://www.instagram.com/darijaguide.english", label: "Instagram" },
    { href: "https://www.youtube.com/@darijaguide.english", label: "YouTube" }
];

