export const personalInfo = {
  name: "Ali Haider",
  title: "Software Engineer | Full-Stack Developer | AI/ML Enthusiast",
  location: "Pakistan",
  email: "ranaaali470@gmail.com",
  phone: "+92 316 6949459",
  github: "https://github.com/ranaaalihaider/",
  linkedin: "https://www.linkedin.com/in/rana-ali-haider",
  university: "COMSATS University Islamabad",
  degree: "Bachelor of Science in Software Engineering",
  studyPeriod: "2023 – Present",
  taglines: [
    "Building Practical Software Solutions for Real-World Problems",
    "Turning Ideas Into Scalable Software Solutions",
    "Building Modern Software for Businesses and Users"
  ],
  shortIntro: "I am a Software Engineering student and Full-Stack Developer with experience building practical software solutions for real-world problems. I have worked on multiple projects for both local and international clients and have experience in web development, backend systems, databases, APIs, business applications, and AI-related technologies.",
  about: [
    "I am currently pursuing a Bachelor of Science in Software Engineering from COMSATS University Islamabad.",
    "I am passionate about software development, problem solving, Artificial Intelligence, and building applications that solve practical business and user problems.",
    "My development experience includes frontend development, backend development, database management, REST APIs, authentication systems, dashboards, inventory systems, POS systems, and business management applications.",
    "I have worked on multiple software projects for local and international clients, which has given me practical experience in understanding client requirements and converting them into functional software solutions.",
    "I work with technologies such as React.js, Node.js, Express.js, MongoDB, Laravel, PHP, MySQL, Flutter, Firebase, Java, and other modern development tools.",
    "I am also continuously learning Artificial Intelligence and Machine Learning and exploring ways to integrate AI into modern software applications."
  ]
};

export const timeline = [
  {
    year: "2022",
    title: "Started Journey",
    description: "Started journey by making a GPS tracker with hardware knowledge and coding."
  },
  {
    year: "2023",
    title: "Foundations & Web",
    description: "Learned and worked with Java, Python, and WordPress."
  },
  {
    year: "2024",
    title: "Core Programming & Frontend",
    description: "Mastered C++, HTML, and CSS."
  },
  {
    year: "2025",
    title: "Full-Stack & AI",
    description: "Worked extensively with PHP, Laravel, MERN stack, AI tools, and AI models."
  },
  {
    year: "2026",
    title: "Automation & Cloud (Current)",
    description: "Focusing on automation, AWS, and DevOps."
  }
];

export const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Web Design", "Modern UI Development"],
  Backend: ["Node.js", "Express.js", "Laravel", "PHP", "REST APIs", "Authentication", "Authorization", "Role-Based Access Control"],
  Databases: ["MongoDB", "MySQL", "Mongoose", "Database Design", "Database Management"],
  MobileDevelopment: ["Flutter", "Firebase"],
  ProgrammingLanguages: ["Java", "JavaScript", "PHP"],
  AIML: ["Artificial Intelligence", "Machine Learning", "Graph Neural Networks", "Static Code Analysis", "AI-powered applications"],
  ToolsPlatforms: ["Git", "GitHub", "AWS", "Firebase", "Hostinger", "phpMyAdmin", "Visual Studio Code"]
};

export const projects = [
  {
    id: "gituni",
    title: "GitUni",
    type: "Software Repository Intelligence Platform",
    description: "A live platform that turns GitHub repositories into understandable software architecture, code metrics, dependency graphs and quality assessments. Helps developers explore codebases and understand their structure through static analysis, interactive diagrams and AI-assisted explanations.",
    features: [
      "GitHub repository integration",
      "AST-based static code analysis",
      "Interactive architecture and dependency diagrams",
      "Cycle detection and code quality metrics",
      "Repository quality scorecards",
      "AI-assisted explanations"
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AI"
    ],
    screenshots: [
      "/projects/Gituni/gituni-home.jpg",
      "/projects/Gituni/gituni-capabilities.jpg",
      "/projects/Gituni/gituni-dependencies.jpg",
      "/projects/Gituni/gituni-system-architecture.png",
      "/projects/Gituni/gituni-api-data-flow.png",
      "/projects/Gituni/gituni-dependency-graph.png",
      "/projects/Gituni/gituni-quality-metrics.png",
      "/projects/Gituni/developer-profile.png",
      "/projects/Gituni/developer-ranking-&-leaderboard.png",
      "/projects/Gituni/repository-management.png"
    ],
    github: "https://github.com/ranaaalihaider/GitUni",
    link: "https://www.gituni.online/"
  },
  {
    id: "muhammad-dental-care",
    title: "Muhammad Dental Care",
    type: "Healthcare Website & Appointment Platform",
    description: "A live dental clinic website with treatment and service information, responsive public pages, and an online appointment booking and tracking workflow. Built with a scheduling system and clinic management tools.",
    features: [
      "Responsive clinic website",
      "Dental treatment and service pages",
      "Online appointment booking",
      "Appointment scheduling and tracking",
      "Clinic settings and administration"
    ],
    technologies: [
      "React",
      "TypeScript",
      "Firebase",
      "Vite"
    ],
    screenshots: [
      "/projects/muhammad-dental-care/dental-home.jpg",
      "/projects/muhammad-dental-care/dental-services.jpg",
      "/projects/muhammad-dental-care/dental-booking.jpg"
    ],
    github: "",
    link: "https://www.muhammaddentalcare.com/"
  },
  {
    id: "civiceyeai",
    title: "CivicEye AI",
    type: "AI-Assisted Civic Issue Reporting",
    description: "A Flutter application that lets citizens report infrastructure issues using photo evidence and GPS checks, track submissions, and receive updates from administrators. AI-assisted image verification and report messaging support review without replacing human decisions.",
    features: [
      "Camera-based evidence and location checks",
      "Issue categories and reporting",
      "Report status and audit history",
      "Citizen and administrator dashboards",
      "Map of permitted public reports",
      "AI-assisted verification and report chat"
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "FastAPI",
      "Groq AI",
      "Cloudinary",
      "OpenStreetMap"
    ],
    screenshots: [
      "/projects/civiceyeai/citizen-dashboard.jpg",
      "/projects/civiceyeai/sign-in.jpg",
      "/projects/civiceyeai/report-list.jpg",
      "/projects/civiceyeai/admin-review-queue.jpg"
    ],
    github: "",
    link: ""
  },
  {
    id: "halfway",
    title: "Halfway",
    type: "Fair Meetup & Venue Planning",
    description: "A Flutter application that helps groups find a fair place to meet based on each participant’s starting location, route estimates, and preferences. The guest-first planner compares travel burden and suggests meeting locations without claiming perfectly equal journeys.",
    features: [
      "Multi-participant meetup planning",
      "Manual and map-based location selection",
      "Fair travel-time optimization",
      "Venue and transport preferences",
      "Route and distance estimates",
      "Optional account and saved meetups"
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "OpenStreetMap",
      "OSRM",
      "Photon"
    ],
    screenshots: [
      "/projects/halfway/halfway-planner.jpg",
      "/projects/halfway/halfway-preferences.jpg",
      "/projects/halfway/halfway-map.jpg",
      "/projects/halfway/halfway-saved.jpg"
    ],
    github: "",
    link: ""
  },
  {
    id: "propbook",
    title: "PropBook",
    type: "Offline-First Real Estate & Rental Management",
    description: "A Flutter application for property dealers to manage property surveys, rental and sale agreements, rent schedules and payments, and daily tasks. Offline-first local storage and account-scoped cloud synchronization support work on the go, with AI-assisted voice form entry.",
    features: [
      "Property surveys and map pinning",
      "Rental and sale agreements",
      "Rent installments and payment tracking",
      "Reminders and task notebook",
      "Offline-first Drift SQLite storage",
      "Supabase authentication and data synchronization",
      "AI-assisted voice form entry"
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Supabase",
      "Drift",
      "SQLite",
      "Riverpod",
      "AI"
    ],
    screenshots: [
      "/projects/propbook/propbook-dashboard.png",
      "/projects/propbook/propbook-list.png",
      "/projects/propbook/propbook-agreement.png",
      "/projects/propbook/propbook-property.png",
      "/projects/propbook/propbook-survey.png"
    ],
    github: "",
    link: ""
  },
  {
    id: "measura",
    title: "Measura",
    type: "Computer Vision & Virtual Try-On",
    description: "A browser-based prototype for webcam-assisted clothing measurements and virtual garment try-on. Uses computer vision to estimate body proportions and overlay garments, with guided scan and try-on interfaces. Measurements are estimates rather than professional fittings.",
    features: [
      "Webcam-assisted body scan",
      "Clothing measurement estimation",
      "Virtual garment overlay",
      "Guided scan experience",
      "Browser-based tracking"
    ],
    technologies: [
      "MediaPipe",
      "Computer Vision",
      "AI",
      "JavaScript"
    ],
    screenshots: [
      "/projects/measura/measura-scan.jpg",
      "/projects/measura/measura-tryon.jpg"
    ],
    github: "",
    link: ""
  },
  {
    id: "rehman-agro-invoice-generator",
    title: "Rehman Agro Invoice Generator",
    type: "Business Invoicing & Document Automation",
    description: "A web application for creating invoices, quotations and sales tax invoices. Streamlines document preparation, PDF downloads and management of previously saved documents using cloud synchronization.",
    features: [
      "Invoice and quotation generation",
      "Sales tax invoices",
      "PDF export",
      "Document search and editing",
      "Document duplication",
      "Cloud synchronization"
    ],
    technologies: [
      "React",
      "Vite",
      "Supabase",
      "PostgreSQL"
    ],
    screenshots: [
      "/projects/rehman-agro-invoice-generator/invoice-editor.jpg",
      "/projects/rehman-agro-invoice-generator/invoice-demo.jpg"
    ],
    github: "https://github.com/ranaaalihaider/Rehman-Agro-Invoice-Generator",
    link: "https://ranaaalihaider.github.io/Rehman-Agro-Invoice-Generator/"
  },
  {
    id: "grove",
    title: "Grove Habit Tracker",
    type: "Microservices & DevOps Engineering",
    description: "A shared habit-tracking application designed as three independent microservices. Demonstrates containerized builds, CI/CD, browser testing, Kubernetes deployment, persistence and monitoring through a practical DevOps lab.",
    features: [
      "Weekly habit dashboard",
      "Redis-backed check-in persistence",
      "Independent web, journal and habits services",
      "Jenkins CI/CD pipeline",
      "Docker and Kubernetes",
      "Selenium browser testing",
      "Prometheus and Grafana monitoring"
    ],
    technologies: [
      "Python",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Redis",
      "Selenium",
      "Prometheus",
      "Grafana"
    ],
    screenshots: [
      "/projects/grove/grove-week.png",
      "/projects/grove/grove-complete.png",
      "/projects/grove/grove-mobile.png"
    ],
    github: "https://github.com/ranaaalihaider/grove-habit-tracker",
    link: ""
  },
  {
    id: "pos",
    title: "POS & Inventory",
    type: "Point of Sale & Inventory Management System",
    description: "A business-oriented software solution developed to manage daily sales, purchases, inventory, returns, costing, and related business operations. Implements Weighted Average Cost calculations, business logic, reports, and full database management.",
    features: [
      "Inventory management",
      "Sales management",
      "Purchase management",
      "Sale returns",
      "Stock management",
      "Weighted Average Cost",
      "Business logic",
      "Database management",
      "Reports"
    ],
    technologies: [
      "Laravel",
      "PHP",
      "MySQL"
    ],
    screenshots: [
      "/projects/Pos/1.png",
      "/projects/Pos/2.png",
      "/projects/Pos/3.png",
      "/projects/Pos/4.png",
      "/projects/Pos/5.png",
      "/projects/Pos/6.png",
      "/projects/Pos/7.png",
      "/projects/Pos/8.png",
      "/projects/Pos/9.png",
      "/projects/Pos/10.png",
      "/projects/Pos/Mobile View/1.png",
      "/projects/Pos/Mobile View/2.png",
      "/projects/Pos/Mobile View/3.png",
      "/projects/Pos/Mobile View/4.png",
      "/projects/Pos/Mobile View/5.png",
      "/projects/Pos/Mobile View/6.png",
      "/projects/Pos/Mobile View/7.png"
    ],
    github: "https://github.com/ranaaalihaider/",
    link: ""
  },
  {
    id: "cui-portal",
    title: "CUI Portal",
    type: "University Student Portal",
    description: "A Java-based university portal application developed for COMSATS University Islamabad. Features student dashboards, course management, quiz tracking, profile views, and role-based screens for students, teachers, and admins.",
    features: [
      "Student dashboard",
      "Course management",
      "Quiz tracking",
      "Role-based screens",
      "Teacher portal",
      "Admin panel"
    ],
    technologies: [
      "Java",
      "NetBeans",
      "MySQL"
    ],
    screenshots: [
      "/projects/CUI Portal/sCREENSHOTS/1.png",
      "/projects/CUI Portal/sCREENSHOTS/2.png",
      "/projects/CUI Portal/sCREENSHOTS/3.png",
      "/projects/CUI Portal/sCREENSHOTS/4.png",
      "/projects/CUI Portal/sCREENSHOTS/5.png",
      "/projects/CUI Portal/sCREENSHOTS/6.png",
      "/projects/CUI Portal/sCREENSHOTS/7.png",
      "/projects/CUI Portal/sCREENSHOTS/8.png",
      "/projects/CUI Portal/sCREENSHOTS/9.png",
      "/projects/CUI Portal/sCREENSHOTS/10.png",
      "/projects/CUI Portal/sCREENSHOTS/11.png"
    ],
    github: "https://github.com/ranaaalihaider/",
    link: ""
  },
  {
    id: "maroof-al-baraka",
    title: "Maroof Al Baraka",
    type: "Transport & Fleet Management System",
    description: "A comprehensive transport management system built with Laravel and PHP. Manages drivers, vehicles, trips, bookings, passengers, routes, expenses, incomes, and generates vouchers and PDF reports for complete business operations.",
    features: [
      "Driver management",
      "Vehicle tracking",
      "Trip management",
      "Booking system",
      "Route planning",
      "Expense tracking",
      "Income management",
      "PDF vouchers",
      "Business reports"
    ],
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap"
    ],
    screenshots: [
      "/projects/Maroof Al Baraka/1.png",
      "/projects/Maroof Al Baraka/2.png",
      "/projects/Maroof Al Baraka/3.png",
      "/projects/Maroof Al Baraka/4.png",
      "/projects/Maroof Al Baraka/5.png",
      "/projects/Maroof Al Baraka/6.png",
      "/projects/Maroof Al Baraka/7.png",
      "/projects/Maroof Al Baraka/8.png",
      "/projects/Maroof Al Baraka/9.png"
    ],
    github: "https://github.com/ranaaalihaider/",
    link: "https://maroofalbaraka.com/"
  },
  {
    id: "navtarang",
    title: "Navtarang",
    type: "Custom Business Software",
    description: "A custom software solution developed for a client involving business requirements, custom features, APIs, and dashboards. Built to handle specific business workflows with a clean and functional interface.",
    features: [
      "Custom business logic",
      "REST APIs",
      "Dashboard",
      "Database management",
      "Reports",
      "Role-based access"
    ],
    technologies: [],
    screenshots: [
      "/projects/Navtarang/1.png",
      "/projects/Navtarang/2.png",
      "/projects/Navtarang/3.png",
      "/projects/Navtarang/4.png",
      "/projects/Navtarang/5.png",
      "/projects/Navtarang/6.png",
      "/projects/Navtarang/7.png",
      "/projects/Navtarang/8.png",
      "/projects/Navtarang/9.png"
    ],
    github: "https://github.com/ranaaalihaider/",
    link: "https://www.navtarang.com.au/"
  },
  {
    id: "property-circle",
    title: "Property Circle",
    type: "Real Estate Management Platform",
    description: "A real estate software solution for managing property listings, clients, agents, and business operations. Developed to streamline property management with a professional interface for agents and administrators.",
    features: [
      "Property listings",
      "Client management",
      "Agent management",
      "Property search",
      "Admin dashboard",
      "Reports"
    ],
    technologies: [],
    screenshots: [
      "/projects/Property Circle/1.png",
      "/projects/Property Circle/2.png",
      "/projects/Property Circle/3.png",
      "/projects/Property Circle/4.png",
      "/projects/Property Circle/5.png"
    ],
    github: "https://github.com/ranaaalihaider/",
    link: "https://propertycirclepk.com/"
  }
];

export const services = [
  {
    icon: "🌐",
    title: "Full-Stack Web Development",
    description: "Development of complete web applications using modern frontend, backend, database, and API technologies."
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    description: "Development of server-side applications, REST APIs, authentication systems, business logic, and backend architectures."
  },
  {
    icon: "🏢",
    title: "Custom Business Software",
    description: "Development of custom systems such as POS systems, Inventory management systems, Distribution management systems, and Business dashboards."
  },
  {
    icon: "📱",
    title: "Mobile Development",
    description: "Cross-platform mobile application development using Flutter."
  },
  {
    icon: "🗄️",
    title: "Database Development",
    description: "Designing and managing databases using MongoDB and MySQL."
  },
  {
    icon: "🤖",
    title: "AI-Powered Applications",
    description: "Exploring and developing software applications that integrate Artificial Intelligence and Machine Learning capabilities."
  }
];
