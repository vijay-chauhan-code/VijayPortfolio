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
  ["4+", "Months of Internship Experience"],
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
  company: "Simplifyte",
  url: "https://simplifyte.com/",
  role: "Full Stack Developer Intern",
  dates: "22 July 2026 – 11 December 2026",
  type: "Product-based software company",
  work: [
    [
      "Company Product Development",
      Blocks,
      [
        "Improved existing product pages for mobile, tablet and desktop.",
        "Fixed layout inconsistencies and functional bugs.",
        "Integrated REST APIs into frontend features.",
      ],
    ],
    [
      "Professional Website Development",
      Globe,
      [
        "Contributed to business websites, including four publicly available sites.",
        "Built responsive layouts with React.js, Next.js, JavaScript and Tailwind CSS.",
        "Created reusable, modular React components.",
      ],
    ],
    [
      "Testing, Optimization and Collaboration",
      ListChecks,
      [
        "Performed functional tests on admin features and managed test data to validate workflows.",
        "Improved website performance and SEO.",
        "Collaborated with designers and backend developers.",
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
