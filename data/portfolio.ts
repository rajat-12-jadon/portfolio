export const PORTFOLIO_OWNER = {
  name: "Rajat Jadon",
  phone: "+91-9149045575",
  email: "jadonrajat25@gmail.com",
  github: "https://github.com/rajat-12-jadon",
  linkedin: "https://linkedin.com/in/rajat-jadon-747492261",
  summary:
    "Third-year B.Tech CSE (AIML) student with strong DSA skills (1200+ problems solved), proficient in C++, OOPs, STL.",
} as const;

export const ABOUT_CONTENT = {
  intro:
    "I am a third-year B.Tech CSE (AIML) student focused on problem solving and practical software development. I enjoy building reliable, user-friendly web experiences and applying machine learning concepts to real-world tasks.",
  education: [
    {
      degree: "B.Tech CSE (AIML)",
      institute: "Galgotias College of Engineering & Technology",
      year: "2023–2027",
    },
    {
      degree: "Class XII (CBSE)",
      institute: "CBSE Board",
      year: "85%",
    },
  ],
} as const;

export const SKILLS_CONTENT = [
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript"],
  },
  {
    category: "Core",
    items: ["DSA", "OOPs", "STL"],
  },
  {
    category: "Web",
    items: ["HTML", "CSS", "JS"],
  },
  {
    category: "Tools",
    items: ["Pandas", "NumPy", "Scikit-learn", "Git"],
  },
] as const;

export const EXPERIENCE_CONTENT = {
  title: "Machine Learning Intern",
  organization: "Edunet Foundation - Microsoft Azure AI Program",
  highlights: [
    "Data preprocessing and regression workflow development.",
    "Built a car price prediction model.",
  ],
} as const;

export const PROJECTS_CONTENT = [
  {
    title: "Internship Project",
    description:
      "Machine learning internship project focused on data preprocessing and regression for car price prediction.",
    url: "https://github.com/rajat-12-jadon/Internship_project.git",
    liveUrl: "",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    url: "https://github.com/rajat-12-jadon/portfolio",
    liveUrl: "https://portfolio-coral-two-96.vercel.app/",
  },
] as const;

export const ACHIEVEMENTS_CONTENT = [
  {
    label: "DSA problems solved",
    value: "1200+",
  },
  {
    label: "GFG",
    value: "700+",
  },
  {
    label: "LeetCode",
    value: "500+",
  },
  {
    label: "LeetCode Rating",
    value: "1675+",
  },
  {
    label: "HackerRank",
    value: "3-star",
  },
] as const;
