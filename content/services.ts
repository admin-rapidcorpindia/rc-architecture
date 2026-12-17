export type ServiceItem = {
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
};

export const serviceGroups = [
  {
    key: "architecture", mark: "(a)", title: "Architectural Design",
    description: "Architecture brings a building’s purpose, its setting and the people who use it into focus.",
    placeholder: "03e21c2b0500fa71024e9536bb0fa3d112ec7d71-570x340.webp",
    items: [
      { key: "civic", title: "Civic & Cultural", description: "Public spaces that bring communities together, designed with respect for heritage and context.", imageUrl: "/images/services/civic-cultural.webp", imageAlt: "Low concrete walls and garden planting beneath a wide canopy of trees" },
      { key: "commercial", title: "Commercial", description: "Retail and mixed-use buildings with striking presence, built to attract people and perform long term.", imageUrl: "/images/services/commercial.webp", imageAlt: "Upward view of glass façades against a pale blue sky" },
      { key: "educational", title: "Educational", description: "Classrooms, workshops and shared spaces that give students room to explore, collaborate and concentrate." },
      { key: "residential", title: "Residential", description: "Homes that balance privacy with time together, with daylight, storage and circulation shaped around everyday routines." },
      { key: "competitions", title: "Competitions & Unbuilt", description: "Design proposals that test an idea through plans, models and studies of a site’s possibilities." },
    ],
  },
  {
    key: "interiors", mark: "(b)", title: "Interior Design",
    description: "Interior design considers how materials, lighting and layout shape daily life within a space.",
    placeholder: "d03d624bb05b57c1af7624618c055829f62fc2be-571x340.png",
    items: [
      { key: "corporate", title: "Corporate", description: "Workplaces that reflect your brand and encourage collaboration, focus, and well-being across every team.", imageUrl: "/images/services/corporate.webp", imageAlt: "Timber island and open shelving under black pendant lights" },
      { key: "hospitality", title: "Hospitality", description: "Hotels, restaurants, and lounges that welcome guests from the first step and stay memorable.", imageUrl: "/images/services/hospitality.webp", imageAlt: "Daylit room with a timber desk, upholstered chairs and large windows" },
      { key: "retail", title: "Retail", description: "Shops and showrooms with clear paths for browsing, space to pause and displays that put the products in focus." },
    ],
  },
];
