export interface SocialLink {
  id: "linkedin" | "github" | "hackerrank";
  label: string;
  url: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  group: "ai-ml" | "web" | "programming" | "frameworks" | "databases" | "tools";
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  /**
   * Leave as empty string until a real live deployment URL is available.
   * The Live Demo button only renders when this is a non-empty URL.
   */
  liveDemoUrl: string;
  visualType: "campus-hub" | "churn-prediction";
  highlights: { label: string; value: string }[];
}

export interface AchievementStat {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  detail: string;
  badges?: string[];
  accent: "cyan" | "indigo" | "violet" | "emerald";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  status: string;
}

export const portfolioConfig = {
  person: {
    name: "Jaya Naga Sri Narina",
    shortBrand: "JN",
    title: "AI & Machine Learning Student",
    animatedRoles: [
      "AI & ML Student",
      "Python Developer",
      "Full-Stack Developer",
    ],
    heroIntro:
      "Turning ideas into intelligent solutions. Passionate about building impactful applications through AI, Machine Learning and Full-Stack Development.",
    email: "jayanagasri2007@gmail.com",
    collegeEmail: "24P31A42I0@acet.ac.in",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=jayanagasri2007@gmail.com",
    location: "Andhra Pradesh, India",
    /**
     * Swap this path if you replace the generated PDF in /public/resume/
     */
    resumePath: "/resume/Jaya_Naga_Sri_Narina_Resume(1).pdf",
    resumeFileName: "Jaya_Naga_Sri_Narina_Resume(1).pdf",
  },

  seo: {
    title: "Jaya Naga Sri Narina | AI & ML Student, Python & Full-Stack Developer",
    description:
      "Portfolio of Jaya Naga Sri Narina — B.Tech AI & Machine Learning student, Python Developer, and Full-Stack Developer specializing in Scikit-learn, XGBoost, Next.js, React, Node.js, and FastAPI.",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/narina-jaya-naga-sri-880732329/",
    },
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/Jayanagasri-58",
    },
    {
      id: "hackerrank",
      label: "HackerRank",
      url: "https://www.hackerrank.com/profile/jayanagasri2007",
    },
  ] satisfies SocialLink[],

  about: {
    paragraphs: [
      "I am a B.Tech Artificial Intelligence and Machine Learning student with strong foundations in Python, Java, C, C++, Object-Oriented Programming, and DBMS.",
      "I enjoy building full-stack web applications and machine learning solutions. I have solved 600+ competitive programming problems across LeetCode, CodeChef, and GeeksforGeeks.",
      "I am continuously learning new technologies and looking for opportunities to apply my technical knowledge to real-world problems.",
    ],
    focusAreas: [
      {
        title: "Problem Solver",
        description:
          "600+ competitive programming problems solved across LeetCode, CodeChef, and GeeksforGeeks.",
      },
      {
        title: "Quick Learner",
        description:
          "Always exploring new technologies and applying them to practical AI/ML and web projects.",
      },
      {
        title: "Team Player",
        description:
          "Enjoys collaborating, sharing ideas, and building useful solutions with others.",
      },
    ],
  },

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      group: "programming",
      description: "Languages and fundamentals",
      skills: ["Python", "Java", "C", "C++", "OOP"],
    },
    {
      id: "web-dev",
      title: "Web Development",
      group: "web",
      description: "Frontend and backend",
      skills: ["React.js", "Next.js", "Node.js", "Express.js", "HTML", "CSS"],
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      group: "ai-ml",
      description: "Modeling and data science",
      skills: [
        "Scikit-learn",
        "TensorFlow",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "XGBoost",
        "SHAP",
      ],
    },
    {
      id: "databases",
      title: "Databases",
      group: "databases",
      description: "Relational and document stores",
      skills: ["MySQL", "MongoDB"],
    },
    {
      id: "tools",
      title: "Tools & Others",
      group: "tools",
      description: "Deployment and developer tools",
      skills: ["Streamlit", "FastAPI", "Docker", "Git", "GitHub"],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "campus-permission-hub",
      title: "Campus Permission Hub",
      subtitle: "AI-Powered College Permission & Approval Platform",
      summary:
        "Built an AI-powered web platform for college permission requests featuring multi-tier approval workflows, role-based access control, and intelligent prioritization.",
      technologies: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "REST APIs",
      ],
      features: [
        "Built an AI-powered web platform for college permission requests.",
        "Implemented multi-tier approval workflows.",
        "Developed JWT authentication and role-based access control.",
        "Added AI-driven prioritization and recommendation features.",
        "Created separate dashboards for students and faculty with real-time notifications.",
      ],
      githubUrl: "https://github.com/Jayanagasri-58/ProjectSpace",
      liveDemoUrl: "",
      visualType: "campus-hub",
      highlights: [
        { label: "Auth", value: "JWT + RBAC" },
        { label: "Workflow", value: "Multi-Tier" },
        { label: "Intelligence", value: "AI Priority" },
      ],
    },
    {
      id: "customer-churn-prediction",
      title: "Customer Churn Prediction",
      subtitle: "Modular ML Pipeline, Benchmarking & Streamlit Deployment",
      summary:
        "Built a modular customer churn prediction system using 7,043 customer records with automated preprocessing, multi-model comparison, and interactive Streamlit deployment.",
      technologies: [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "Isolation Forest",
        "SHAP",
        "FastAPI",
        "Streamlit",
        "Docker",
      ],
      features: [
        "Built a modular customer churn prediction system using 7,043 customer records.",
        "Implemented data preprocessing using Pipeline and ColumnTransformer.",
        "Compared Logistic Regression, KNN, Decision Tree, XGBoost, and Random Forest.",
        "Achieved 82.2% accuracy, 75.2% ROC-AUC, and 64.2% F1 score using Logistic Regression.",
        "Deployed the model through an interactive Streamlit application.",
      ],
      githubUrl: "https://github.com/Jayanagasri-58/Customer-churn-prediction",
      liveDemoUrl: "",
      visualType: "churn-prediction",
      highlights: [
        { label: "Accuracy", value: "82.2%" },
        { label: "ROC-AUC", value: "75.2%" },
        { label: "F1 Score", value: "64.2%" },
      ],
    },
  ] satisfies ProjectItem[],

  achievements: [
    {
      id: "total-cp",
      targetNumber: 600,
      suffix: "+",
      label: "Competitive Programming Problems Solved",
      detail: "Consistent algorithmic practice across major coding platforms",
      accent: "cyan",
    },
    {
      id: "leetcode",
      targetNumber: 200,
      suffix: "+",
      label: "LeetCode Problems",
      detail: "Data structures, algorithms, dynamic programming, and graph problems",
      accent: "indigo",
    },
    {
      id: "codechef-gfg",
      targetNumber: 400,
      suffix: "+",
      label: "CodeChef & GeeksforGeeks Problems",
      detail: "Combined problem-solving across contests and practice tracks",
      accent: "violet",
    },
    {
      id: "hackerrank",
      targetNumber: 3,
      suffix: "-Star",
      label: "HackerRank Ratings",
      detail: "Verified 3-Star proficiency across core languages and SQL",
      badges: ["C", "C++", "Python", "SQL"],
      accent: "emerald",
    },
  ] satisfies AchievementStat[],

  education: [
    {
      id: "btech",
      degree: "B.Tech – Artificial Intelligence and Machine Learning",
      institution: "Aditya College of Engineering and Technology",
      period: "2024–2028 (Expected)",
      score: "CGPA: 8.65/10",
      status: "Current",
    },
    {
      id: "class-xii",
      degree: "Class XII – CBSE",
      institution: "Sri Shirdi Sai Vidya Nikethan",
      period: "2024",
      score: "82.2%",
      status: "Completed",
    },
    {
      id: "class-x",
      degree: "Class X – SSC",
      institution: "Sri Chaitanya Techno Curriculum",
      period: "2022",
      score: "91.6%",
      status: "Completed",
    },
  ] satisfies EducationItem[],
};
