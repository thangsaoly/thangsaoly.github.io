/**
 * =========================================================================
 *   PORTFOLIO DATA CONFIGURATION
 *   Edit any information below to instantly update your portfolio!
 * =========================================================================
 */

const portfolioData = {
  // ---- Personal Information ---- //
  personal: {
    name: "Thang Saoly",
    firstName: "Thang",
    lastName: "Saoly",
    title: "Full Stack Developer",
    avatar: "assets/img/profile.jpg",
    badge: "Available for opportunities",
    greeting: "Hello, World! I'm",
    heroDescription:
      "Bridging the gap between beautiful design and robust engineering. I craft modern web and mobile applications that are fast, scalable, and a pleasure to use — from pixel-perfect UIs to production-ready APIs.",
    resumeUrl: "#", // Add link to your PDF resume here (e.g. "assets/resume.pdf")

    // Animated typing words on the hero and sidebar
    typingStrings: [
      "Full Stack Developer",
      "React Developer",
      "Android Developer",
      "Problem Solver",
      "UI/UX Enthusiast",
    ],

    // Highlight stats under hero buttons
    stats: [
      { value: 2, suffix: "+", label: "Years Experience" },
      { value: 5, suffix: "+", label: "Projects Built" },
      { value: 10, suffix: "+", label: "Technologies" },
    ],

    // Social links in the sidebar
    socialLinks: [
      {
        name: "GitHub",
        url: "https://github.com/thangsaoly",
        icon: "fa-brands fa-github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/saoly-thang-754b25223/",
        icon: "fa-brands fa-linkedin-in",
      },
      {
        name: "Telegram",
        url: "https://t.me/thangsaoly",
        icon: "fa-brands fa-telegram",
      },
      {
        name: "Email",
        url: "mailto:thangsaoly987@gmail.com",
        icon: "fa-solid fa-envelope",
      },
    ],
  },

  // ---- About Me Section ---- //
  about: {
    photo: "assets/img/profile.jpg",
    bio: [
      "I'm a passionate Full Stack Developer based in Phnom Penh, Cambodia, with a strong focus on building modern, performant web and mobile applications. I love turning complex problems into elegant solutions, and I thrive at the intersection of beautiful design and reliable engineering.",
      "Whether it's architecting a scalable back-end with Node.js, crafting pixel-perfect UIs with React, or shipping native Android features with Java — I bring care and craft to every line of code I write.",
    ],
    info: [
      {
        label: "City",
        value: "Phnom Penh, Cambodia",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "Email",
        value: "thangsaoly987@gmail.com",
        icon: "fa-solid fa-envelope",
      },
      {
        label: "GitHub",
        value: "thangsaoly",
        icon: "fa-brands fa-github",
      },
      {
        label: "Status",
        value: "Open to Work",
        icon: "fa-solid fa-briefcase",
      },
    ],
    interests: [
      { name: "Web Development", icon: "fa-solid fa-globe" },
      { name: "Android Dev", icon: "fa-brands fa-android" },
      { name: "AI / ML", icon: "fa-solid fa-brain" },
      { name: "Backend Systems", icon: "fa-solid fa-database" },
      { name: "UI / UX Design", icon: "fa-solid fa-palette" },
      { name: "Open Source", icon: "fa-solid fa-book" },
    ],
  },

  // ---- Education Section ---- //
  education: [
    {
      period: "2024 — 2028",
      degree: "Bachelor of Science in Computer Science",
      institution: "Cambodia Academy of Digital Technology (CADT)",
      description:
        "Currently pursuing a Bachelor of Science in Computer Science specialize in Software Engineering with a focus on software engineering, algorithms, data structures, and web technologies.",
    },
    {
      period: "2024",
      degree: "High School Diploma",
      institution: "Phnom Thom High School",
      description:
        "Completed high school education with a focus on Mathematics and Sciences.",
    },
  ],

  // ---- Experience Section ---- //
  experience: [
    {
      role: "Full Stack Developer",
      company: "Freelance / Personal Projects",
      period: "2026 — Present",
      description:
        "Designing and building full-stack web applications for clients and personal ventures. Delivering end-to-end solutions from UI design to API development and cloud deployment. Working with React, Node.js, Express, MySQL, and modern tooling.",
      tags: ["React", "Node.js", "MySQL", "Express", "REST APIs", "Tailwind CSS", "Git"],
    },
    {
      role: "Android Developer",
      company: "Self-taught",
      period: "2026 - Present",
      description:
        "Developed and maintained Android application features using Java and Android SDK. Collaborated with the design team to implement UI components and integrated RESTful APIs for data fetching, improving app performance and user experience.",
      tags: ["Java", "Android SDK", "REST APIs", "Retrofit", "MySQL"],
    },
    {
      role: "Web Developer",
      company: "Personal Projects | School Projects",
      period: "2025 — Present",
      description:
        "Built and maintained web applications. Developed interactive front-end interfaces and integrated back-end services, collaborating with peers to deliver working products under academic deadlines.",
      tags: ["HTML/CSS", "JavaScript", "Tailwind CSS", "React"],
    },
  ],

  projects: [
    {
      title: "Self-Planning Travel Planner",
      description:
        "A full-stack travel companion web app featuring AI-powered trip planning via OpenRouter, itinerary organizers, to-do lists, and real-time budget management.",
      icon: "fa-solid fa-plane-departure",
      tags: ["React", "OpenRouter API", "Node.js", "Tailwind CSS", "JavaScript"],
      githubUrl: "https://github.com/thangsaoly/self-planning-react",
      liveUrl: null,
    },
    {
      title: "Lofinuous",
      description:
        "An ad-free Lo-Fi Radio Android streaming app designed for focused study and work sessions. Plays continuous, curated Lo-Fi radio stations with background playback.",
      icon: "fa-solid fa-radio",
      tags: ["Kotlin", "Jetpack Compose", "Android SDK", "ExoPlayer", "Room DB"],
      githubUrl: "https://github.com/thangsaoly/Lofinuous",
      liveUrl: null,
    },
    {
      title: "ZeroLLauncher",
      description:
        "A minimalist, power-efficient Android home launcher crafted with Jetpack Compose. Designed for minimalists who want a distraction-free, customizable smartphone experience.",
      icon: "fa-solid fa-mobile-screen",
      tags: ["Kotlin", "Jetpack Compose", "Android SDK", "Material 3"],
      githubUrl: "https://github.com/thangsaoly/ZeroLLauncher",
      liveUrl: null,
    },
    {
      title: "ToubPOS",
      description:
        "Full-stack Point of Sale (POS) system with a layered Express.js backend, JWT authentication, transactional order creation, and payment webhook integrations.",
      icon: "fa-solid fa-cash-register",
      tags: ["Node.js", "Express", "MySQL", "REST API", "JWT"],
      githubUrl: "https://github.com/sothyvan/TOUB_POS",
      liveUrl: null,
    },
    {
      title: "Self-Planning Travel Planner - AI Chatbot Integration",
      description:
        "Integrated an AI chatbot into a web app using OpenRouter API, with streaming responses, conversation history, and a polished chat UI.",
      icon: "fa-solid fa-robot",
      tags: ["React", "OpenRouter API", "Node.js", "JavaScript"],
      githubUrl: "https://github.com/thangsaoly/self-planning-react",
      liveUrl: null,
    },
    {
      title: "This Portfolio",
      description:
        "My personal developer portfolio — built with pure HTML, CSS & JavaScript. Features a fixed sidebar, typing animation, scroll-reveal effects, and a premium black/yellow theme.",
      icon: "fa-solid fa-briefcase",
      tags: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/thangsaoly/thangsaoly.github.io",
      liveUrl: "https://thangsaoly.github.io",
    },
  ],

  // ---- Skills Section ---- //
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "React", icon: "fa-brands fa-react" },
        { name: "JavaScript", icon: "fa-brands fa-js" },
        { name: "TypeScript" },
        { name: "HTML5", icon: "fa-brands fa-html5" },
        { name: "CSS3", icon: "fa-brands fa-css3-alt" },
        { name: "Tailwind CSS" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", icon: "fa-brands fa-node-js" },
        { name: "Express.js" },
        { name: "Java", icon: "fa-brands fa-java" },
        { name: "REST APIs" },
      ],
    },
    {
      category: "Mobile",
      items: [
        { name: "Android", icon: "fa-brands fa-android" },
        { name: "Kotlin" },
        { name: "Room DB" },
        { name: "Retrofit" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "SQLite" },
        { name: "Redis" },
      ],
    },
    {
      category: "Tools & DevOps",
      items: [
        { name: "Git", icon: "fa-brands fa-git-alt" },
        { name: "GitHub", icon: "fa-brands fa-github" },
        { name: "Docker", icon: "fa-brands fa-docker" },
        { name: "Linux" },
        { name: "CI/CD" },
        { name: "Vercel" },
      ],
    },
    {
      category: "Other",
      items: [
        { name: "Figma" },
        { name: "Agile / Scrum" },
        { name: "Postman" },
        { name: "VS Code" },
        { name: "Antigravity" },
        { name: "IntelliJ IDEA" },
        { name: "Android Studio" },
      ],
    },
  ],

  // ---- Contact Section ---- //
  contact: {
    formspreeId: "xppzakvg", // Put your Formspree ID here (e.g. "xqkvjbzr")
    intro:
      "I'm currently open to new opportunities, collaborations, or just a friendly conversation about tech. Whether you have a project in mind or want to say hello — my inbox is always open!",
    links: [
      {
        label: "Email",
        value: "thangsaoly987@gmail.com",
        href: "mailto:thangsaoly987@gmail.com",
        icon: "fa-solid fa-envelope",
      },
      {
        label: "GitHub",
        value: "github.com/thangsaoly",
        href: "https://github.com/thangsaoly",
        icon: "fa-brands fa-github",
      },
      {
        label: "LinkedIn",
        value: "saoly-thang-754b25223",
        href: "https://www.linkedin.com/in/saoly-thang-754b25223/",
        icon: "fa-brands fa-linkedin-in",
      },
      {
        label: "Previous Portfolio",
        value: "thangsaoly.vercel.app",
        href: "https://thangsaoly.vercel.app",
        icon: "fa-solid fa-globe",
      },
    ],
  },
};
