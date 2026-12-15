import {
  PanelsTopLeft,
  Layers,
  Server,
  Database,
  Braces,
  Wrench,
  Users,
  Blocks,
  Globe,
  ListChecks,
} from "lucide-react";
import type { Category, Degree } from "@/types";

export const nav = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
] as const;
export const person = {
  name: "Vijay Chauhan",
  role: "Full Stack Developer",
  location: "Gujarat, India",
  email: "chauhanvijayak07@gmail.com",
  phone: "+91 9313971523",
  github: "https://github.com/vijay-chauhan-code",
  linkedin: "https://linkedin.com/in/vijay-chauhan-91538a321",
  intro:
    "I build modern, responsive, and user-friendly web applications using React.js, Next.js, JavaScript, and Tailwind CSS. With hands-on internship experience in product development, business websites, API integration, and functional testing, I focus on creating reliable and maintainable digital experiences.",
  about: [
    "I am Vijay Chauhan, a Full Stack Developer currently pursuing a Master of Computer Applications at Gyanmanjari Innovative University, Bhavnagar.",
    "I have completed an internship at Simplifyte, a product-based company, where I gained practical experience in developing business websites, improving company product interfaces, building responsive layouts, integrating REST APIs, and testing application functionality.",
    "My primary expertise is frontend development using React.js, Next.js, JavaScript, and Tailwind CSS. I also have knowledge of Java, Spring Boot, MySQL, and backend development concepts.",
    "I enjoy solving real-world problems, learning new technologies, writing maintainable code, and building digital experiences that provide value to users.",
  ],
} as const;
export const stats = [
  ["5", "Months of Internship Experience"],
  ["4", "Live Professional Websites"],
  ["9", "Professional and Academic Projects"],
  ["MCA", "Pursuing"],
] as const;
export const highlights = [
  [
    "Real-world development",
    "Responsive websites and reusable React components for business clients.",
  ],
  [
    "Product mindset",
    "Solving interface problems and testing how features work together.",
  ],
  [
    "Team collaboration",
    "Working with designers and backend developers on shared features.",
  ],
  [
    "Continuous learning",
    "Exploring backend development alongside my MCA studies.",
  ],
] as const;
export const skills: Category[] = [
  [
    "Frontend",
    PanelsTopLeft,
    [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "TypeScript (learning)",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  ],
  ["State Management", Layers, ["Redux Toolkit", "Context API"]],
  ["Backend", Server, ["Core Java", "OOP", "Spring Boot"]],
  ["Database", Database, ["MySQL"]],
  ["API & Integration", Braces, ["REST APIs", "Axios", "JSON"]],
  ["Tools", Wrench, ["Git", "GitHub", "VS Code", "Postman"]],
  [
    "Professional Skills",
    Users,
    [
      "Responsive Web Design",
      "SEO",
      "Debugging",
      "Performance Optimization",
      "Functional Testing",
      "Reusable Component Development",
      "Team Collaboration",
    ],
  ],
];
export const job = {
  github: "https://github.com/Vijay-Simplifyte",
  company: "Simplifyte",
  url: "https://simplifyte.com/",
  role: "Full Stack Developer Intern",
  dates: "11 July 2026 – 11 December 2026",
  work: [
    [
      "Product interfaces",
      Blocks,
      [
        "Adapted product pages for phones, tablets and desktops.",
        "Integrated REST APIs into the frontend.",
        "Fixed layout issues and functional bugs.",
      ],
    ],
    [
      "Business websites",
      Globe,
      [
        "Contributed to five business websites, four of which are live.",
        "Built reusable React components with JavaScript and Next.js.",
        "Styled responsive layouts with Tailwind CSS.",
      ],
    ],
    [
      "Testing and optimization",
      ListChecks,
      [
        "Verified admin workflows using test data.",
        "Optimized website performance and SEO.",
        "Worked with designers and backend developers to resolve interface issues.",
      ],
    ],
  ] satisfies Category[],
};
export const degrees: Degree[] = [
  {
    title: "Master of Computer Applications (MCA)",
    school: "Gyanmanjari Innovative University, Bhavnagar",
    status: "Pursuing",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    school:
      "Maharaja Krishnakumarsinhji Bhavnagar University (MKBU), Bhavnagar",
    status: "Completed",
  },
];
