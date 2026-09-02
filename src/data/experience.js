export const experienceData = {
  company: "Kovai.co",
  role: "Automation Engineer",
  location: "Coimbatore, Tamil Nadu",
  duration: "March 2026 — August 2026",
  periodLabel: "6 Months Industry Experience",
  type: "Full-Time Industry Experience",
  techStack: ["Node.js", "Python", "REST APIs", "Axios", "Web Scraping", "Automation", "Testing", "Jira"],
  summary: "Worked on production-oriented automation tooling and QA workflows within a B2B SaaS environment, focusing on content analysis, API authentication, metadata extraction, and enterprise migration workflows.",
  
  projects: [
    {
      id: "content-analysis",
      title: "Content Analysis Automation",
      subtitle: "Document360 Workspace Content Auditor",
      type: "Automation Project 01",
      description: "Built a Node.js automation tool that connects to Document360 portals through REST APIs and audits workspace content.",
      capabilities: [
        "Content classification",
        "Image detection",
        "PDF detection",
        "DOCX detection",
        "Article detection",
        "Public/private content analysis",
        "Report generation",
        "Large-scale content auditing"
      ],
      pipeline: [
        { step: "01", name: "Document360 Portal", icon: "Globe" },
        { step: "02", name: "REST API Endpoint", icon: "Zap" },
        { step: "03", name: "Content Discovery Engine", icon: "Search" },
        { step: "04", name: "Classification & Type Check", icon: "Filter" },
        { step: "05", name: "Access Privilege Analysis", icon: "Shield" },
        { step: "06", name: "Audit Report Generation", icon: "FileText" }
      ],
      mockupData: {
        totalAssets: 4820,
        breakdown: [
          { name: "Articles", count: 2150, percentage: 44, color: "#3B82F6" },
          { name: "Images", count: 1840, percentage: 38, color: "#06B6D4" },
          { name: "PDFs", count: 490, percentage: 10, color: "#10B981" },
          { name: "DOCX", count: 340, percentage: 8, color: "#8B5CF6" }
        ],
        privacySplit: {
          public: "68%",
          private: "32%"
        }
      },
      engineeringHighlights: [
        "Integrated securely with Document360 REST APIs to recursively scan hierarchical article catalogs.",
        "Categorized mixed-media assets (PDF, DOCX, raster images) with content type validation algorithms.",
        "Automated public vs. restricted access privilege audits, preventing unintended data leaks.",
        "Generated structured audit reports for content operations and QA teams."
      ]
    },
    {
      id: "api-crawler",
      title: "API Content Crawler & Migration",
      subtitle: "Enterprise Knowledge Base Migration & Extraction Tool",
      type: "Automation Project 02",
      description: "Built a Node.js API crawler that authenticated with client-provided credentials and fetched documents, articles, metadata, and media assets from documentation platforms.",
      architecture: [
        { label: "Client API", sub: "Source Docs Platform" },
        { label: "Authentication", sub: "Token Exchange & Verification" },
        { label: "Extraction", sub: "Articles, Metadata & Media Assets" },
        { label: "Data Validation", sub: "Schema & Link Integrity" },
        { label: "Migration", sub: "Transform & Load Pipeline" },
        { label: "Document360", sub: "Target SaaS Portal" }
      ],
      technologies: [
        "Axios",
        "REST APIs",
        "Web Scraping",
        "Content Extraction",
        "Metadata Extraction",
        "Media Extraction",
        "Migration",
        "Data Validation",
        "Retry Logic",
        "Error Logging",
        "Rate-Limit Handling",
        "Bug Fixing",
        "Functional Testing",
        "Regression Testing",
        "Jira Defect Tracking"
      ],
      engineeringHighlights: [
        "Engineered reliable rate-limit handling and exponential backoff retry mechanisms to navigate strict third-party API quotas.",
        "Implemented schema transformation rules converting legacy document structures into Document360-compatible markdown and JSON payloads.",
        "Logged detailed diagnostic trace logs and logged defects into Jira for streamlined root-cause analysis.",
        "Executed rigorous functional and regression test suits to ensure 100% data fidelity post-migration."
      ]
    }
  ]
};
