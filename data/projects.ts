export type Shot = { src: `/projects/${string}`; alt: string };
export type Project = {
  id: number;
  slug: string;
  title: string;
  category: "Professional" | "Full Stack" | "Frontend";
  kind: string;
  description: string;
  overview: string;
  features?: string[];
  contribution: string;
  technologies?: string[];
  thumbnail?: Shot;
  gallery?: Shot[];
  live?: string;
  github?: string;
  status: "Live" | "Completed" | "Not publicly deployed";
  featured?: boolean;
};
const frontend = ["React.js", "Tailwind CSS", "HTML", "CSS"];
export const projects: Project[] = [
  {
    id: 6,
    slug: "grievance-management-system",
    title: "Grievance Management System",
    category: "Full Stack",
    kind: "Public services",
    featured: true,
    status: "Completed",
    description:
      "Citizens can register complaints and track their progress through multiple levels of government.",
    overview:
      "The system connects the citizen complaint form with administrative dashboards. Staff can manage cases and escalate grievances from taluka to district and state levels.",
    features: [
      "User authentication and role-based access",
      "Complaint registration and status tracking",
      "Administrative dashboards and complaint management",
      "Taluka, district and state escalation",
    ],
    technologies: [
      "React.js",
      "Java",
      "Spring Boot",
      "MySQL",
      "Bootstrap",
      "REST APIs",
    ],
    contribution:
      "I worked on the full-stack complaint workflow, from the citizen interface to the services that manage complaint status.",
  },
  {
    id: 1,
    slug: "simplifyte",
    title: "Simplifyte",
    category: "Professional",
    kind: "Company website",
    featured: true,
    status: "Live",
    live: "https://simplifyte.com/",
    description:
      "A company website introducing Simplifyte’s software solutions and product features.",
    overview:
      "The public website helps visitors understand what the company offers and learn about its business. My work on the existing software product is covered separately in Experience.",
    features: [
      "Software solutions",
      "Product feature summaries",
      "Company information",
    ],
    contribution:
      "I contributed to website development and implemented responsive interfaces during my internship.",
  },
  {
    id: 7,
    slug: "mediasearch",
    title: "MediaSearch",
    category: "Frontend",
    kind: "Media discovery",
    status: "Live",
    live: "https://redux-toolkit-practice-app-media-se.vercel.app/",
    description:
      "Search for images, videos and GIFs and save favorites to a collection.",
    overview:
      "A responsive search interface brings results from external APIs together in one place. Visitors can switch media categories and revisit saved results.",
    features: [
      "Search and category browsing",
      "External API integration",
      "Redux state management",
      "Saved collections",
      "Responsive results",
    ],
    technologies: ["React.js", "Redux Toolkit", "Tailwind CSS", "REST APIs"],
    contribution:
      "I worked on the React search interface, API integration and Redux state for results and collections.",
  },
  {
    id: 2,
    slug: "silvercast-alloys",
    title: "Silvercast Alloys",
    category: "Professional",
    kind: "Industrial website",
    status: "Live",
    live: "https://www.silvercastalloys.com/",
    description:
      "An industrial business website presenting Silvercast Alloys and its products and services.",
    overview:
      "Visitors can explore the company’s product range and services alongside its business background.",
    features: ["Company profile", "Product information", "Services overview"],
    contribution:
      "I contributed to the business website and developed responsive web interfaces.",
  },
  {
    id: 3,
    slug: "aafiya-green-recycling",
    title: "Aafiya Green Recycling",
    category: "Professional",
    kind: "Recycling website",
    status: "Live",
    live: "https://www.aafiyagreenrecycling.com/",
    description:
      "A public introduction to Aafiya Green Recycling and its services.",
    overview:
      "The site gives visitors a place to learn about the recycling business and the services it provides.",
    features: ["Recycling services", "Company information"],
    contribution:
      "I worked on website development as part of my internship at Simplifyte.",
  },
  {
    id: 4,
    slug: "vantoriq-marine",
    title: "Vantoriq Marine",
    category: "Professional",
    kind: "Marine website",
    status: "Live",
    live: "https://vantoriq.in/",
    description:
      "A business website showcasing marine services and company information.",
    overview:
      "The site introduces Vantoriq Marine to prospective customers and describes its service offerings.",
    features: ["Marine service descriptions", "Business profile"],
    contribution:
      "I contributed to business website development during my internship.",
  },
  {
    id: 5,
    slug: "ak-galcotec",
    title: "AK Galcotec",
    category: "Professional",
    kind: "Business website",
    status: "Not publicly deployed",
    description:
      "A client website developed during my internship at Simplifyte.",
    overview:
      "This business website was a client assignment. It has no public deployment, and individual features are not published here.",
    contribution:
      "I contributed to the client website as a development intern.",
  },
  {
    id: 8,
    slug: "medic",
    title: "Medic – Digital Healthcare Platform",
    category: "Frontend",
    kind: "Healthcare",
    status: "Live",
    live: "https://medicare-react-plum.vercel.app/",
    description:
      "A responsive interface for exploring medical services and digital health records.",
    overview:
      "The project focuses on how visitors navigate healthcare services and view health record interfaces across screen sizes.",
    features: [
      "Medical service screens",
      "Digital health record interfaces",
      "Responsive navigation",
    ],
    technologies: frontend,
    contribution:
      "I worked on responsive React layouts and navigation for service and health record screens.",
  },
  {
    id: 9,
    slug: "smart-bhavnagar-bus-management",
    title: "Smart Bhavnagar Bus Management System",
    category: "Frontend",
    kind: "Public transport",
    status: "Live",
    live: "https://smart-bhavnagar-bus-management.vercel.app/",
    description:
      "A frontend demonstration of bus search, routes and ticketing in Bhavnagar.",
    overview:
      "The interface lets visitors explore routes and stops and preview ticket and pass screens. Bus movement is simulated. The demo does not provide GPS data or issue tickets.",
    features: [
      "Bus search, routes and stops",
      "Ticket booking and pass interfaces",
      "Simulated bus tracking",
      "Responsive layouts",
    ],
    technologies: frontend,
    contribution:
      "I worked on the responsive transport interface and the demonstration of bus tracking.",
  },
];
