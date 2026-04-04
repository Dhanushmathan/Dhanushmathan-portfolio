import {
  htmlIcon,
  cssIcon,
  jsIcon,
  bootstrapIcon,
  tailwindIcon,
  reactIcon,
  reduxIcon,
  nodeIcon,
  javaIcon,
  springBootIcon,
  mysqlIcon,
  postgresqlIcon,
  awsIcon,
  dockerIcon,
  chatgptIcon,
  claudeIcon,
  gitIcon,
  githubIcon,
} from "../components/common/SkillIcons";

export const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

export const SKILLS = [
  { name: "HTML5", icon: htmlIcon },
  { name: "CSS3", icon: cssIcon },
  { name: "JavaScript", icon: jsIcon },
  { name: "Bootstrap", icon: bootstrapIcon },
  { name: "Tailwind CSS", icon: tailwindIcon },
  { name: "React.js", icon: reactIcon },
  { name: "Redux", icon: reduxIcon },
  { name: "Node.js", icon: nodeIcon },
  { name: "Java", icon: javaIcon },
  { name: "Spring Boot", icon: springBootIcon },
  { name: "MySQL", icon: mysqlIcon },
  { name: "PostgreSQL", icon: postgresqlIcon },
  { name: "AWS", icon: awsIcon },
  { name: "Docker", icon: dockerIcon },
  { name: "ChatGPT", icon: chatgptIcon },
  { name: "Claude", icon: claudeIcon },
  { name: "Git", icon: gitIcon },
  { name: "GitHub", icon: githubIcon },
];

export const PROJECTS = [
  {
    title: "VoteSecure – Fingerprint Vote App",
    desc: "Built a secure voting app using Java, Spring Boot, MySQL and React.js. Implemented fingerprint authentication for voter verification, OTP verification and JWT-based login for secure access. Developed RESTful APIs for voting operations and created a responsive frontend with Tailwind CSS. Deployed using Docker containers for consistent development and production environments.",
    tags: ["Java", "Spring Boot", "MySQL", "React", "TailwindCSS", "Docker", "JWT"],
    color: "from-cyan-500 to-blue-600",
    demo: "https://fingerprint-vote-app-frentend.vercel.app/",
    github: "https://github.com/Dhanushmathan/Fingerprint-Vote-app-Frentend",
  },
  {
    title: "Blogfy – Blogging Platform",
    desc: "Built backend REST APIs using Java & Spring Boot for posts, users, authentication, and image handling. Implemented JWT-based login & registration for secure user access. Created a responsive frontend using React.js, Tailwind CSS, and reusable components. Implemented image upload using Cloudinary for optimized storage and profile management.",
    tags: ["Java", "Spring Boot", "MySQL", "React", "TailwindCSS", "Cloudinary"],
    color: "from-purple-500 to-pink-600",
    demo: "#",
    github: "https://github.com/Dhanushmathan/Blogfy-App-Frontend",
  },
  {
    title: "ChatHub – Smart Chat App",
    desc: "A real-time chat application that allows users to chat. It features user authentication, private and group chats, and real-time message updates. The project is built using modern web technologies such as ReactJS, TailwindCSS and Firebase for real-time communication.",
    tags: ["React", "Tailwind", "Firebase", "Cloudinary"],
    color: "from-emerald-500 to-teal-600",
    demo: "https://chat-hub-smart-interactive-chat-app.vercel.app/",
    github: "https://github.com/Dhanushmathan/ChatHub-Smart-Interactive-Chat-App",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "#",
  },
  {
    name: "Instagram",
    href: "#",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dhanushmathan2394/",
  },
  {
    name: "GitHub",
    href: "https://github.com/Dhanushmathan",
  },
];

export const STATS = [
  { num: "3+", label: "Projects Built" },
  { num: "5+", label: "Technologies" },
  { num: "1+", label: "Years Learning" },
  { num: "100%", label: "Dedication" },
];

export const TYPEWRITER_WORDS = [
  "Software Developer",
  "Java Developer",
  "Full Stack Developer",
  "React Developer"
];
