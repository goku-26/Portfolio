export const projectsData = [
  {
    id: "faculty-lms",
    number: "01",
    title: "Faculty LMS Upgradation",
    tagline: "AI-Powered Learning Management System & Automated Quiz Generation Engine",
    role: "Full Stack Developer",
    stack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Google Gemini AI API",
      "Tailwind CSS",
      "Recharts",
      "Framer Motion"
    ],
    shortDescription: "Full-stack faculty management platform with role-based access, AI-powered quiz generation, analytics dashboards, and automated academic workflows.",
    github: "https://github.com/goku-26/Faculty_LMS_upgradation",
    demo: null, // Shows Source Code instead of fake demo link
    featured: true,
    badges: ["Full Stack MERN", "AI Integration", "RBAC Auth", "Analytics"],

    // Architecture flow for card visualization
    cardArchitecture: [
      { name: "React UI", type: "Frontend" },
      { name: "Express REST API", type: "Backend" },
      { name: "Gemini AI API", type: "AI Service" },
      { name: "MongoDB", type: "Database" }
    ],

    // Complete Case Study payload
    caseStudy: {
      problem: "Traditional academic management systems lack dynamic content evaluation, automated quiz generation, and granular multi-role monitoring for faculty members, administrators, and students. Manual quiz creation and performance tracking consumed significant faculty hours.",
      solution: "Engineered a modernized full-stack LMS utilizing the MERN stack integrated with Google Gemini AI API. The platform automates quiz generation from curriculum topics, enforces robust Role-Based Access Control (RBAC), and presents real-time student performance analytics using interactive charts.",
      architectureVisual: [
        { step: "1", title: "User & Role Interface", desc: "React.js frontend rendered with role-specific views (Faculty, Student, Admin)." },
        { step: "2", title: "API Router & Middleware", desc: "Express REST controllers verifying JWT tokens and role permissions." },
        { step: "3", title: "Gemini AI Quiz Pipeline", desc: "Prompt engineering engine formatting curriculum context for Gemini AI API calls." },
        { step: "4", title: "Response Parser & Validation", desc: "JSON validation layer checking AI outputs before storing quiz objects." },
        { step: "5", title: "MongoDB Persistence", desc: "Optimized MongoDB document schemas holding user scores, courses, and generated quizzes." }
      ],
      aiFlow: [
        { label: "User Prompt Input", detail: "Faculty inputs topic, difficulty level & question count" },
        { label: "Gemini API Request", detail: "Formatted system prompt sent to Google Gemini 1.5 API" },
        { label: "Response Parsing", detail: "Raw text response parsed into structured JSON format" },
        { label: "Validation & Fallback", detail: "Schema validation ensures proper options, answers & points" },
        { label: "Quiz Publication", detail: "Saved directly to database & rendered in student portal" }
      ],
      challenges: [
        {
          title: "AI Response Consistency & Parsing",
          description: "LLMs can return unpredictable markdown wrapping or text formats. Designed a defensive JSON parser with fallback sanitization that extracts structured quiz arrays reliably."
        },
        {
          title: "Multi-Role Authorization Security",
          description: "Strict isolation was needed between Admin privileges, Faculty content creation, and Student test submissions. Implemented modular JWT authorization middleware evaluating request scopes."
        },
        {
          title: "Dashboard Performance with Large Datasets",
          description: "Aggregating student assessment analytics created heavy database reads. Optimized MongoDB aggregation pipelines and indexed frequently queried foreign keys."
        }
      ],
      keyFeatures: [
        "Role-Based Access Control (RBAC) supporting Faculty, Student, and Admin user personas.",
        "Google Gemini AI integration with prompt engineering for instant, contextual quiz generation.",
        "Automated quiz evaluation engine calculating immediate scores and detailed correct answer explanations.",
        "Analytics Dashboard built with Recharts visualizing score distributions, class averages, and completion metrics.",
        "Responsive, high-performance UI styled with Tailwind CSS and smooth Framer Motion transitions."
      ],
      outcome: "Successfully streamlined academic evaluation processes, allowing faculty to create comprehensive assessments in seconds while providing real-time visibility into student performance metrics."
    }
  },
  {
    id: "realtime-chat",
    number: "02",
    title: "Real-Time Chat Website",
    tagline: "Low-Latency Instant Messaging System with WebSockets & JWT Auth",
    role: "Full Stack Developer",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "JWT"
    ],
    shortDescription: "Real-time messaging platform built with MERN, Socket.io, and JWT authentication supporting persistent channels and instant connection drop recovery.",
    github: "https://github.com/goku-26/Messenger-chat-website",
    demo: null,
    featured: true,
    badges: ["Socket.io", "MERN Stack", "WebSockets", "JWT Security"],

    cardArchitecture: [
      { name: "React Client", type: "Frontend" },
      { name: "Socket.io Engine", type: "Real-Time WebSocket" },
      { name: "Express Server", type: "Backend API" },
      { name: "MongoDB", type: "Message Store" }
    ],

    caseStudy: {
      problem: "Traditional HTTP polling creates unnecessary server overhead, high latency, and inefficient message delivery for real-time collaboration platforms.",
      solution: "Built a full-duplex messaging application using Socket.io over WebSockets with Node.js and MongoDB, providing low-latency bi-directional messaging, online status indicators, and state recovery upon temporary disconnects.",
      architectureVisual: [
        { step: "1", title: "React WebSocket Client", desc: "Establishes persistent Socket.io connection with client state management." },
        { step: "2", title: "JWT Auth Middleware", desc: "Authenticates socket connection handshakes using signed JSON Web Tokens." },
        { step: "3", title: "Event Dispatcher Engine", desc: "Routes broadcast events to room subscribers and handles typing indicators." },
        { step: "4", title: "Async Persistence Worker", desc: "Asynchronously writes chat logs and metadata into MongoDB collections." }
      ],
      socketFlow: [
        { event: "connection:init", direction: "Client ➔ Server", desc: "Handshake request sent with JWT auth header" },
        { event: "auth:verify", direction: "Server ➔ Database", desc: "Decodes token & attaches user socket room" },
        { event: "message:send", direction: "Client ➔ Server", desc: "Payload emitted with target recipient ID" },
        { event: "message:receive", direction: "Server ➔ Target Client", desc: "Instant low-latency socket push notification" },
        { event: "db:persist", direction: "Server ➔ MongoDB", desc: "Asynchronous store for offline message retrieval" }
      ],
      challenges: [
        {
          title: "Connection Drop & Reconnection Syncing",
          description: "When network glitches occur, messages sent during offline state must not be lost. Built a client buffer queue that syncs pending messages upon reconnection."
        },
        {
          title: "Secure Socket Handshakes",
          description: "Ensured WebSocket handshake packets carry valid JWT signatures, preventing unauthorized socket listeners from hijacking private chat channels."
        }
      ],
      keyFeatures: [
        "Bi-directional real-time chat via low-latency Socket.io WebSockets.",
        "JSON Web Token (JWT) authentication for secure registration, login, and session persistence.",
        "Live online/offline status indicators and real-time typing notifications.",
        "Message history persistence stored cleanly in MongoDB with indexed queries.",
        "Adaptive dark UI with responsive mobile navigation."
      ],
      outcome: "Delivered an efficient real-time messaging experience with instant event propagation and low memory footprint."
    }
  },
  {
    id: "student-course-reg",
    number: "03",
    title: "Student Course Registration Portal",
    tagline: "Multi-Role Academic Portal with Google OAuth 2.0 Integration",
    role: "Full Stack Developer",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Google OAuth 2.0",
      "Tailwind CSS"
    ],
    shortDescription: "Multi-department student course registration system with Google OAuth 2.0 authentication, admin course creation, and automated enrollment management.",
    github: "https://github.com/goku-26/Course-Registration",
    demo: null,
    featured: true,
    badges: ["Google OAuth 2.0", "MERN Stack", "Multi-Role API", "Admin Tools"],

    cardArchitecture: [
      { name: "Student / Admin UI", type: "React App" },
      { name: "Google OAuth 2.0", type: "Identity Provider" },
      { name: "Express API Router", type: "Backend Services" },
      { name: "MongoDB Store", type: "Database" }
    ],

    caseStudy: {
      problem: "Manual course selection procedures lead to enrollment conflicts, seat double-booking, and weak authentication controls during peak registration windows.",
      solution: "Developed an automated registration portal featuring Google OAuth 2.0 single sign-on, atomic enrollment operations, and multi-department course management tools.",
      architectureVisual: [
        { step: "1", title: "Single Sign-On (SSO)", desc: "Google OAuth 2.0 authentication flow exchanging auth codes for verified user profiles." },
        { step: "2", title: "Role Permission Checks", desc: "Verifies student domain email extensions vs admin privileges." },
        { step: "3", title: "Atomic Registration Engine", desc: "MongoDB transaction logic ensuring seat capacity constraints are strictly enforced." },
        { step: "4", title: "Departmental Admin Tooling", desc: "Admin portal for adding, updating, or closing course slots dynamically." }
      ],
      challenges: [
        {
          title: "OAuth Token Exchange & Session Security",
          description: "Safely managed server-side Google OAuth 2.0 token exchanges, session cookies, and CORS settings without exposing credentials in client code."
        },
        {
          title: "Concurrency Management",
          description: "Prevented over-enrollment when multiple students select limited course seats simultaneously by using atomic database mutations."
        }
      ],
      keyFeatures: [
        "Google OAuth 2.0 single sign-on integration for frictionless access.",
        "Role-based dashboards tailored specifically for Students and Department Admins.",
        "Dynamic course searching, filtering, and real-time seat availability indicators.",
        "Automated enrollment confirmation and schedule overview.",
        "Clean, responsive MERN architecture with comprehensive error handling."
      ],
      outcome: "Streamlined multi-department registration workflows into a secure, intuitive digital web portal."
    }
  }
];
