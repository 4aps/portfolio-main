export const portfolioData = {
  personal: {
    name: "AKHAND PRATAP SINGH",
    title: "Full-Stack Developer",
    tagline: "Building scalable systems from frontend to low-level C++",
    email: "akhandpratapfpp@gmail.com",
    phone: "+91-7355699943",
    linkedin: "https://linkedin.com/in/4aps",
    github: "https://github.com/4aps",
    bio: "Full-stack developer skilled in React, Node.js, and MongoDB, with experience in ML/LLM-based automation and system-level development in C++. Built scalable applications and a Git-like version control system, demonstrating strong fundamentals in data structures and system design. Passionate about building performant systems from frontend to low-level C++."
  },

  skills: {
    languages: [
      { name: "JavaScript", proficiency: 90, color: "#f7df1e" },
      { name: "C++", proficiency: 85, color: "#00599c" },
      { name: "SQL", proficiency: 80, color: "#cc2927" },
      { name: "HTML", proficiency: 95, color: "#e34c26" },
      { name: "CSS", proficiency: 90, color: "#563d7c" }
    ],
    backend: [
      { name: "Node.js", proficiency: 88, color: "#68a063" },
      { name: "Express", proficiency: 85, color: "#000000" },
      { name: "REST APIs", proficiency: 90, color: "#009688" },
      { name: "FastAPI", proficiency: 75, color: "#009688" }
    ],
    databases: [
      { name: "MongoDB", proficiency: 85, color: "#47a248" },
      { name: "MySQL", proficiency: 80, color: "#00758f" }
    ],
    cloud: [
      { name: "Git", proficiency: 90, color: "#f05032" },
      { name: "GitHub", proficiency: 90, color: "#181717" },
      { name: "Appwrite", proficiency: 75, color: "#fd366e" }
    ],
    concepts: [
      { name: "OOP", proficiency: 88, color: "#4a90e2" },
      { name: "DSA", proficiency: 85, color: "#7c3aed" },
      { name: "DBMS", proficiency: 82, color: "#2563eb" },
      { name: "OS Concepts", proficiency: 80, color: "#1e40af" },
      { name: "System Design", proficiency: 78, color: "#3730a3" }
    ],
    devTools: [
      { name: "VS Code", proficiency: 95, color: "#007acc" },
      { name: "Vite", proficiency: 85, color: "#646cff" },
      { name: "React.js", proficiency: 90, color: "#61dafb" },
      { name: "Tailwind CSS", proficiency: 92, color: "#06b6d4" },
      { name: "CMake", proficiency: 70, color: "#064f8c" }
    ]
  },

  experience: [
    {
      id: 1,
      company: "Career-Pulse",
      position: "Full-Stack Developer",
      duration: "Aug 2025 – Present",
      location: "Remote",
      responsibilities: [
        "Developed an automated job application tracking system integrating Gmail API, React, Express, and MongoDB, enabling end-to-end email processing and dashboard visualization.",
        "Built a multi-stage ML/LLM pipeline using TF-IDF, Logistic Regression, and LLM (Ollama) for email classification, status prediction, and structured data extraction.",
        "Designed and implemented RESTful APIs and backend services with Node.js (Express) and MongoDB, ensuring secure data handling and scalable architecture.",
        "Engineered a full-stack dashboard application with React and Tailwind CSS, providing real-time tracking, status updates, and user-friendly data management."
      ],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Gmail API", "ML/LLM", "Tailwind CSS"]
    }
  ],

  projects: [
    {
      id: 1,
      name: "Rely - Social Media Clone",
      description: "A full-featured social media platform with authentication, CRUD operations, and post interactions. Integrated Appwrite for backend services and optimized performance using React Query.",
      technologies: ["React", "Appwrite", "React Query", "Tailwind CSS", "Shadcn/UI"],
      duration: "Sep 2023 – Jan 2024",
      github: "https://github.com/4aps/rely",
      features: [
        "Implemented authentication, CRUD operations, and post interactions (like/save)",
        "Integrated Appwrite as a backend service for database, storage, and auth management",
        "Optimized performance using React Query with caching and efficient API handling",
        "Designed responsive UI with Tailwind CSS and Shadcn"
      ]
    },
    {
      id: 2,
      name: "Gollum – Minimal Version Control System",
      description: "A Git-like version control system built from scratch in C++, implementing core VCS concepts including content-addressable storage, object models, and branching.",
      technologies: ["C++", "CMake", "OpenSSL", "zlib", "File Systems", "CLI"],
      duration: "Dec 2024 – Jan 2025",
      github: "https://github.com/4aps/gollum",
      features: [
        "Built a Git-like version control system in C++, implementing core VCS concepts",
        "Designed content-addressable storage using SHA-256 hashing and zlib compression",
        "Implemented object model (Blob, Tree, Commit) with branching and commit history",
        "Developed CLI-based repository management with staging, commits, and checkout features"
      ]
    }
  ],

  education: [
    {
      id: 1,
      degree: "B.Tech (Computer Science & Engineering)",
      institution: "IMS Engineering College, Ghaziabad",
      duration: "2022 – 2026",
      grade: "CGPA: 8.2/10"
    },
    {
      id: 2,
      degree: "Senior Secondary",
      institution: "Pt. D.D.U.S.D. Vidyalaya, Kanpur",
      duration: "2021",
      grade: "88.6%"
    },
    {
      id: 3,
      degree: "Secondary",
      institution: "Sr. L.S. International Public School, Kannauj",
      duration: "2019",
      grade: "88.16%"
    }
  ],

  certifications: [
    {
      id: 1,
      name: "DEV-ON Hackathon",
      issuer: "Google Club GLBITM",
      date: "Dec 2023"
    },
    {
      id: 2,
      name: "Ethical Hacker",
      issuer: "Cisco Network Academy",
      date: "Jul 18, 2025"
    },
    {
      id: 3,
      name: "DSA Training",
      issuer: "Skillrisers Infotech",
      date: "Jul 2025 – Sep 2025"
    }
  ]
};