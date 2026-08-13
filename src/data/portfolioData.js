export const portfolioData = {
  personalInfo: {
    name: "Rithvik Vuppala",
    title: "Computer Science Student & Frontend Developer",
    headline: "Second-year CS student passionate about building elegant, responsive user interfaces.",
    bio: "I am a second-year Computer Science student exploring the worlds of web development, systems programming, and database design. Currently focusing on mastering frontend technologies like React and CSS, I aim to build user-centered software that is fast, accessible, and beautiful. My academic interests include algorithmic analysis and software design patterns.",
    email: "vuppala.rithvik@klh.edu.in",
    github: "rithvik-30", // Used for the GitHub API integration
    linkedin: "rithvik-vuppala-493b143b4",
    resumeUrl: "/Rithvik_Resume.docx", // Placed in the public/ folder
    avatarUrl: "", // Leave blank to show the interactive retro user avatar placeholder
  },
  
  about: {
    academicGoals: "My current academic focus is to build a solid foundation in computer science theory (data structures, algorithms) while continuously applying concepts to practical frontend and fullstack projects. I am targeting software engineering internships for the upcoming summer.",
    interests: [
      "Frontend UI/UX Design",
      "Open Source Contribution",
      "Competitive Programming",
      "Retro Computing & Hardware Hackathons"
    ],
    technicalFocus: [
      "React & Component Architecture",
      "Semantic HTML & Accessible Web Design (WCAG)",
      "Object-Oriented Programming (Java, C++)",
      "Database Modeling & Design"
    ]
  },

  skills: {
    languages: [
      { name: "Java", level: "Beginner/Intermediate" },
      { name: "Python", level: "Intermediate" },
      { name: "C/C++", level: "Beginner" }
    ],
    webDev: [
      { name: "HTML5", level: "Intermediate" },
      { name: "CSS3", level: "Intermediate" },
      { name: "JavaScript (ES6+)", level: "Intermediate" },
      { name: "React", level: "Beginner" }
    ],
    databases: [
      { name: "SQL", level: "Beginner" },
      { name: "MySQL", level: "Beginner" },
      { name: "PostgreSQL", level: "Beginner" }
    ],
    tools: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "VS Code", level: "Advanced" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Triverse 90 Movie Discovery & Watchlist",
      description: "A frontend web application for discovering movies and managing a personalized watchlist. It showcases API integrations, search functionalities, and interactive movie cards.",
      longDescription: "Triverse 90 allows users to explore a massive collection of movies, search by keywords, view details, and save titles to their watchlist. Built with React and utilizing responsive grids and state management to persist user preferences.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=60",
      technologies: ["React", "CSS3", "JavaScript", "Movie API"],
      category: "Web Development",
      githubUrl: "https://github.com/rithvik-30/TRIVERSE_90_MovieDiscoveryWatchlist",
      liveUrl: ""
    },
    {
      id: 2,
      title: "Pathfinding Visualizer",
      description: "An interactive tool designed to visualize classic pathfinding algorithms (like Dijkstra's and A* Search) in real time.",
      longDescription: "This project visualizes how routing algorithms work on a customizable grid. Users can draw barriers, move start and end nodes, select different algorithms, and watch the search process unfold dynamically step-by-step.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
      technologies: ["JavaScript", "HTML5", "CSS3", "Algorithms"],
      category: "Algorithms",
      githubUrl: "https://github.com/saisrinath-kotta/pathfinding-visualizer",
      liveUrl: "https://saisrinath-kotta.github.io/pathfinding-visualizer"
    },
    {
      id: 3,
      title: "React Personal Project",
      description: "A customizable, responsive web application demonstrating modern React state management, components, and hooks.",
      longDescription: "A hands-on React project illustrating component modularity, dynamic updates, and clean separation of concerns. Serves as a prototype showcasing modern UI design practices.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
      technologies: ["React", "JavaScript", "Vite", "CSS3"],
      category: "Web Development",
      githubUrl: "https://github.com/rithvik-30/React-project",
      liveUrl: ""
    }
  ],

  education: [
    {
      institution: "KL DEEMED to be university",
      degree: "Bachelor of Technology in Computer Science",
      department: "Department of Computer Science & Engineering",
      startYear: "2025",
      endYear: "2029", // Expected graduation (4-year course)
      details: [
        "Relevant coursework: Data Structures, Object-Oriented Programming, Database Management Systems, Discrete Mathematics.",
        "Member of the University Literature Club.",
        "Current CGPA: 9.9"
      ]
    }
  ],

  certifications: [
    {
      name: "Software Engineering Virtual Experience",
      issuer: "Citi / Forage",
      date: "August 2026",
      credentialUrl: "/citi_certificate.png",
      previewUrl: ""
    },
    {
      name: "Generative AI Course Completion",
      issuer: "NVIDIA",
      date: "August 2026",
      credentialUrl: "/nvidia_certificate.png",
      previewUrl: ""
    },
    {
      name: "MongoDB Core Concepts & Architecture",
      issuer: "MongoDB",
      date: "August 2026",
      credentialUrl: "/mongodb_certificate.png",
      previewUrl: ""
    }
  ],

  // Integration with Web3Forms or Formspree
  contactForm: {
    provider: "web3forms", // "web3forms" or "formspree"
    endpoint: "YOUR_API_KEY_OR_ENDPOINT_HERE", // Web3Forms Access Key or Formspree Form ID
    instructions: "To activate this form: Get a free Access Key from web3forms.com or a Form ID from formspree.io and paste it above."
  }
};
