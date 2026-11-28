window.PORTFOLIO_DATA = {
  profile: {
    name: "SHREYA R.",
    greeting: "Hello, I'm",
    designation: "ASPIRING AI/ML ENGINEER",
    academicIdentity: "B.E. ARTIFICIAL INTELLIGENCE & MACHINE LEARNING",
    intro:
      "An AI/ML engineering student passionate about building intelligent, real-world solutions through AI, IoT and innovative technologies.",
    availability: "AVAILABLE FOR OPPORTUNITIES",
    email: "shreyar2918@gmail.com",
    phone: "9686756053",
    linkedin: "https://linkedin.com/in/shreya-r-4115b93b7",
    github: "https://github.com/shreyar2918-createR",
    location: "Bengaluru, Karnataka, India",
    highlights: [
      { icon: "code", label: "6 Major Projects", route: "/projects" },
      { icon: "book", label: "2 Research Papers", route: "/research" },
      { icon: "award", label: "3+ Achievements", route: "/achievements" },
      { icon: "layers", label: "Multiple Certifications", route: "/certifications" }
    ]
  },

  projects: [
    {
      slug: "vinora",
      number: "01",
      title: "VINORA",
      subtitle: "Business Platform",
      category: "Entrepreneurship",
      shortDesc:
        "An upcoming entrepreneurial initiative currently in the pre-launch stage, exploring ideas and preparing for launch.",
      role: "Co-Founder | Pre-Launch",
      status: "Pre-Launch Concept & Preparation",
      overview:
        "VINORA is an upcoming entrepreneurial business platform initiative currently in the pre-launch stage, focused on structuring streamlined business operations and preparing the venture for launch.",
      problem:
        "Early-stage initiatives and small teams often struggle with fragmented client tracking, scattered communication, and disorganized workflow planning before scaling.",
      solution:
        "Exploring a cohesive business and client management platform concept that unifies client touchpoints, planning workflows, and operational visibility from day one.",
      features: [
        "Pre-launch venture architecture and product discovery",
        "Structured client and business workflow planning",
        "Clean editorial dashboard interface exploration",
        "Co-founder collaboration and launch roadmap preparation"
      ],
      technologies: ["Business Platform Strategy", "UI/UX Exploration", "HTML", "CSS", "GitHub"],
      contributions:
        "Co-Founder (Pre-Launch): Actively exploring product ideas, shaping the venture direction, and preparing foundational materials for launch.",
      learnings:
        "Translating early entrepreneurial ideas into clear problem definitions, structured feature scope, and realistic pre-launch milestones.",
      visualType: "vinora",
      image: "/assets/project-vinora.jpg",
      imageAlt: "VINORA business platform website screenshot",
      visualTabs: [
        {
          label: "Platform Overview",
          caption: "Conceptual dark workspace preview for VINORA client and workflow organization (Pre-Launch)."
        },
        {
          label: "Venture Stage",
          caption: "Current status: Pre-Launch ideation, validation, and operational preparation."
        }
      ]
    },
    {
      slug: "blue-nex",
      number: "02",
      title: "BLUE NEX",
      subtitle: "Multi-Agent Disaster Response System",
      category: "AI/ML & Robotics Concept",
      shortDesc:
        "A disaster-response system concept exploring multi-agent coordination and intelligent support for emergency operations.",
      role: "System Concept Contributor & Research Co-Author",
      status: "Conceptual Framework & Research Basis (Planned Robot Fleet)",
      overview:
        "BLUE NEX is a disaster-response system concept exploring multi-agent coordination and intelligent decision support for emergency operations in infrastructure-damaged zones, serving as the basis for the Multiagent Disaster Response System research paper.",
      problem:
        "In disaster-hit and infrastructure-damaged environments, human rescue teams face severe blind spots, hazardous terrain, and delayed situational awareness when coordinating response efforts.",
      solution:
        "Proposed a multi-agent coordination framework where heterogeneous ground-based robotic units inspect damaged areas and relay field data to a centralized command centre with 2D and 3D monitoring maps for safer, faster rescue coordination.",
      features: [
        "Leader Bot — planned command-relay & task-coordinating unit",
        "Rover — planned terrain traversal & field inspection unit",
        "Weight Lifting Bot — planned heavy debris clearance & load support unit",
        "Four-Legged Spider Bot — planned unstable/rubble navigation unit",
        "Centralized Command Centre for unified team coordination",
        "2D and 3D Monitoring Maps for shared real-time situational awareness"
      ],
      technologies: ["Multi-Agent Systems", "AI/ML Concepts", "Robotics Framework", "Centralized Dashboard Design"],
      contributions:
        "Contributed to the multi-agent disaster-response system concept, defined coordinated unit roles, and documented the framework in the Multiagent Disaster Response System research paper. (Note: Robotic units are part of the proposed conceptual framework, not completed physical hardware.)",
      learnings:
        "Designing role specialization across multi-agent robotic teams and aligning field telemetry with a clear centralized command interface.",
      visualType: "bluenex",
      image: "/assets/project-bluenex.jpg",
      imageAlt: "BLUE NEX disaster-response robotics prototypes photograph",
      visualTabs: [
        {
          label: "Command Centre & Maps",
          caption: "Conceptual Centralized Command Centre combining 2D sector grid and 3D terrain telemetry."
        },
        {
          label: "Planned Robotic Fleet",
          caption: "Proposed multi-agent units: Leader Bot, Rover, Weight Lifting Bot, and Four-Legged Spider Bot (conceptual)."
        }
      ]
    },
    {
      slug: "cascade",
      number: "03",
      title: "CASCADE",
      subtitle: "AI-Powered Cascading-Disaster Prediction & Decision Support System",
      category: "AI/ML & Hackathon",
      shortDesc:
        "Developed during the 24-hour PRADYUT PARVA-3 IEEE hackathon to model cascading disaster risks and decision support.",
      role: "Hackathon Builder — PRADYUT PARVA-3 (24-Hour IEEE Hackathon)",
      status: "Hackathon Prototype",
      overview:
        "CASCADE is an AI-powered cascading-disaster prediction and decision support system built during the 24-hour PRADYUT PARVA-3 IEEE hackathon to help responders anticipate secondary failures and prioritize interventions.",
      problem:
        "Primary disasters frequently trigger secondary cascading failures across power, transport, and medical infrastructure, leaving responders without time-critical visibility into downstream impacts.",
      solution:
        "Built a unified prediction and decision-support architecture combining risk scoring, cascade propagation modeling, what-if simulations, and evacuation intelligence.",
      features: [
        "Baseline Risk Engine for initial hazard scoring",
        "Cascade Failure Engine for secondary dependency propagation",
        "Time-to-Critical estimation for urgent response windows",
        "Early Warning triggers and alert thresholds",
        "What-If Simulator for scenario exploration",
        "Intervention Optimization & Robustness Analysis",
        "Evacuation Intelligence & Vulnerable Population Layer"
      ],
      technologies: ["Python", "AI/ML Modeling", "Decision Support Logic", "Web Interface", "Git & GitHub"],
      contributions:
        "Collaborated during the 24-hour PRADYUT PARVA-3 IEEE hackathon to design and implement the cascading-disaster prediction and decision-support modules under tight time constraints.",
      learnings:
        "Rapid prototyping under 24-hour hackathon pressure, structuring multi-module decision engines, and keeping complex risk data clear for urgent decisions.",
      visualType: "cascade",
      image: "/assets/project-cascade.jpg",
      imageAlt: "CascadeFlow X disaster intelligence dashboard screenshot",
      visualTabs: [
        {
          label: "Risk & Cascade Engine",
          caption: "Baseline Risk Engine → Cascade Failure Engine → Time-to-Critical & Early Warning pipeline."
        },
        {
          label: "Simulation & Evacuation",
          caption: "What-If Simulator, Intervention Optimization, Robustness Analysis, and Vulnerable Population Layer."
        }
      ]
    },
    {
      slug: "ecosort",
      number: "04",
      title: "EcoSort",
      subtitle: "Smart Waste Management",
      category: "AI/ML & Sustainability",
      shortDesc:
        "A solution concept for waste classification, reporting, collection scheduling and tracking to support sustainable waste management.",
      role: "Concept & System Designer",
      status: "Solution Concept",
      overview:
        "EcoSort is a smart waste management solution concept connecting AI-assisted waste classification with smart bins, GPS tracking, citizen reporting, collection scheduling, QR scanning, and recycling awareness.",
      problem:
        "Improper source segregation and uncoordinated collection routes reduce recycling recovery rates and create overflowing collection points.",
      solution:
        "Designed an integrated concept uniting AI waste classification, smart bin monitoring, QR-enabled interaction, GPS fleet tracking, and scheduling workflows.",
      features: [
        "AI Waste Classification for accurate stream separation",
        "Smart Bins concept for fill-level and stream monitoring",
        "GPS Tracking for collection vehicle visibility",
        "Waste Reporting for community issue logging",
        "Collection Scheduling for optimized pickup cycles",
        "QR Scanner integration for bin & drop-off interaction",
        "Recycling Awareness guidance for citizens"
      ],
      technologies: ["AI/ML Fundamentals", "Smart Systems Concept", "HTML", "CSS", "Classification Workflows"],
      contributions:
        "Worked on the end-to-end EcoSort solution concept covering waste classification, reporting, collection scheduling, and tracking workflows.",
      learnings:
        "Connecting computer-vision/AI classification concepts with practical municipal logistics and user-friendly recycling habits.",
      visualType: "ecosort",
      image: "/assets/project-ecosort.jpg?v=2",
      imageAlt: "EcoSort smart waste management web dashboard screenshot",
      visualTabs: [
        {
          label: "AI Classification & Smart Bins",
          caption: "Stream identification paired with smart bin fill tracking and QR scanner workflow."
        },
        {
          label: "Logistics & Awareness",
          caption: "GPS tracking, collection scheduling, waste reporting, and recycling awareness."
        }
      ]
    },
    {
      slug: "automatic-braking-system",
      number: "05",
      title: "AUTOMATIC BRAKING SYSTEM",
      subtitle: "Using Ultrasonic Sensor and Arduino",
      category: "IoT & Embedded Prototype",
      shortDesc:
        "An obstacle-detection prototype using an ultrasonic sensor to detect nearby objects and activate automatic braking through a motor driver.",
      role: "Embedded & IoT Prototype Builder",
      status: "Working Hardware Prototype",
      overview:
        "Built a physical obstacle-detection and automatic braking prototype using an Arduino Uno, HC-SR04 ultrasonic sensor, motor driver, DC motors, and battery pack to prevent collisions in real time.",
      problem:
        "Delayed manual braking around close obstacles causes avoidable low-speed collisions in autonomous carts and assistive mobility prototypes.",
      solution:
        "Programmed an Arduino Uno to continuously read distance measurements from an HC-SR04 ultrasonic sensor and command the motor driver to halt the DC motors automatically when an obstacle enters the threshold zone.",
      features: [
        "Real-time distance sensing via HC-SR04 Ultrasonic Sensor",
        "Threshold-based automatic motor cutoff logic on Arduino Uno",
        "Bi-directional actuation control via Motor Driver",
        "Dual DC Motors drivetrain powered by Battery pack",
        "Hands-on hardware wiring, testing, and calibration"
      ],
      technologies: ["Arduino Uno", "HC-SR04 Ultrasonic Sensor", "Motor Driver", "DC Motors", "Battery", "IoT Fundamentals"],
      contributions:
        "Built and tested the hardware prototype, wired the HC-SR04 ultrasonic sensor, motor driver, DC motors, and battery to the Arduino Uno, and implemented the automatic braking control logic.",
      learnings:
        "Sensor noise filtering, calibrating safe stopping distance thresholds, and safely interfacing microcontrollers with motor drivers.",
      visualType: "braking",
      image: "/assets/project-braking.jpg",
      imageAlt: "Arduino-based four-wheel automatic braking robot prototype photograph",
      visualTabs: [
        {
          label: "Hardware Architecture",
          caption: "HC-SR04 Ultrasonic Sensor → Arduino Uno → Motor Driver → DC Motors (Battery Powered)."
        },
        {
          label: "Prototype Specs",
          caption: "Verified hardware prototype components from resume: Arduino Uno, HC-SR04, Motor Driver, DC Motors, Battery."
        }
      ]
    },
    {
      slug: "vessely",
      number: "06",
      title: "VESSELY",
      subtitle: "AI-Powered Maritime Freight Intelligence Platform",
      category: "AI/ML & Maritime Intelligence",
      shortDesc:
        "An AI-powered intelligent freight forecasting, vessel chartering and bulk cargo procurement optimization platform designed to support maritime logistics and data-driven decision-making.",
      role: "Platform Designer & AI/ML Developer",
      status: "Command Center Dashboard Prototype",
      overview:
        "VESSELY is an AI-powered maritime freight intelligence platform designed to support maritime logistics teams with GBDT-driven freight rate forecasting, vessel chartering workflows, route comparison, and bulk cargo procurement optimization.",
      problem:
        "Maritime charterers and bulk cargo procurement teams operate across volatile ocean freight corridors where fragmented market signals, route risk shifts, and manual forecasting lead to suboptimal chartering decisions.",
      solution:
        "Built an integrated Maritime Freight Intelligence Terminal combining GBDT freight rate forecasting with confidence intervals, corridor comparisons, market risk analytics, executive reporting, and a built-in Maritime AI assistant.",
      features: [
        "AI-powered freight forecasting",
        "Vessel chartering",
        "Route comparison",
        "Bulk cargo procurement optimization",
        "Freight market outlook",
        "Risk analysis",
        "Forecast history",
        "Executive reports",
        "Maritime AI assistant"
      ],
      technologies: ["Python", "AI/ML Forecasting", "HTML", "CSS", "Decision Intelligence", "Maritime Analytics"],
      contributions:
        "Designed and built the VESSELY Command Center intelligence experience uniting freight forecasting, route comparison, procurement optimization, risk analysis, and executive reports.",
      learnings:
        "Presenting multi-corridor freight confidence bands, risk indicators, and AI assistant tools inside a scannable executive terminal layout.",
      visualType: "vessely",
      image: "/assets/project-vessely.jpg",
      imageAlt: "VESSELY maritime freight intelligence dashboard screenshot",
      visualTabs: [
        {
          label: "Command Center",
          caption: "VESSELY Command Center showcasing freight benchmarks, confidence bands, and active corridors."
        },
        {
          label: "Analytics & AI Assistant",
          caption: "Freight Market Outlook, Risk Analysis, Forecast History, Executive Reports, and Maritime AI Assistant."
        }
      ]
    }
  ],

  skillCategories: [
    {
      title: "Programming",
      items: ["Python", "C", "C++", "Java"]
    },
    {
      title: "AI / ML",
      items: ["AI and Machine Learning Fundamentals", "Big Data Basics", "Prompt Engineering"]
    },
    {
      title: "Web Development",
      items: ["HTML", "CSS"]
    },
    {
      title: "Version Control",
      items: ["Git", "GitHub"]
    },
    {
      title: "IoT & Embedded",
      items: ["Arduino", "Sensors", "IoT Fundamentals"]
    },
    {
      title: "Development Tools",
      items: ["Visual Studio Code", "Vercel", "Google AI Studio", "Antigravity", "Linux (RHEL Fundamentals)"]
    },
    {
      title: "Professional Strengths",
      items: ["Problem-solving", "Teamwork", "Logical Thinking", "Innovation"]
    }
  ],

  education: [
    {
      degree: "B.E. Artificial Intelligence and Machine Learning",
      institution: "Sri Sairam College of Engineering, Bengaluru",
      period: "Currently in Second Year",
      score: "1st Year CGPA: 9.025 / 10"
    },
    {
      degree: "Class XII – PCMSCS",
      institution: "Sri Sairam Pre-University College",
      period: "Pre-University",
      score: "Percentage: 90.6%"
    },
    {
      degree: "Class X",
      institution: "Moulya Gurukul International School",
      period: "Secondary School",
      score: "Percentage: 89%"
    }
  ],

  achievements: [
    {
      title: "Runner-Up – ProtoVision Ignite",
      org: "Alliance ONE, Alliance University, Bengaluru",
      date: "29–31 October 2026",
      detail: "Secured Runner-Up honors at Alliance University's techno-cultural-sports fest.",
      icon: "trophy"
    },
    {
      title: "Scholarship of Rs. 70,000",
      org: "Lila Poonawalla Foundation",
      date: "2025",
      detail: "Awarded a merit scholarship of Rs. 70,000 by the Lila Poonawalla Foundation.",
      icon: "award"
    },
    {
      title: "Participant – PRADYUT PARVA-3",
      org: "24-Hour IEEE Hackathon",
      date: "Hackathon",
      detail: "Built the Cascade AI-powered cascading-disaster prediction & decision support system during the 24-hour IEEE hackathon.",
      icon: "code"
    }
  ],

  researchPapers: [
    {
      slug: "climate-action",
      number: "PAPER 01",
      title: "Climate Action: Using Green Technologies",
      venue: "Presented at Sai Taranga 2K26, National Level Conference, Sri Sairam College of Engineering, 1 June 2026.",
      publication: "Published as a book chapter in: Fusion of Applied Sciences for SDG-Driven Innovations in Engineering",
      publisher: "Shanmai Innovations",
      isbn: "978-81-999824-0-6",
      summary:
        "Explores green technology strategies supporting Climate Action (SDG-driven engineering innovations), presented at the Sai Taranga 2K26 National Level Conference and formally published as a book chapter by Shanmai Innovations.",
      relevance:
        "Connects sustainable engineering practices with scalable technological approaches for climate resilience and SDG-driven innovation."
    },
    {
      slug: "multiagent-disaster-response",
      number: "PAPER 02",
      title: "Multiagent Disaster Response System",
      venue: "Research Framework (Basis of BLUE NEX)",
      publication: "Proposed Multi-Agent Robotics & Command Framework",
      publisher: "Technical Research Proposal",
      isbn: null,
      summary:
        "Proposes a framework in which ground-based robots inspect infrastructure-damaged areas and relay field data to a centralized monitoring dashboard, giving rescue teams a shared real-time view for safer and faster coordinated response.",
      relevance:
        "Forms the research foundation for BLUE NEX—defining how specialized robotic agents (Leader Bot, Rover, Weight Lifting Bot, Four-Legged Spider Bot) can collaborate with centralized 2D/3D command monitoring."
    }
  ],

  certifications: [
    {
      group: "Coursera",
      items: [
        {
          name: "Introduction to Object-Oriented Programming with Java",
          org: "LearnQuest (Coursera)",
          date: "November 2026",
          grade: "Grade: 97%"
        },
        {
          name: "Fundamentals of Red Hat Enterprise Linux",
          org: "Red Hat (Coursera)",
          date: "November 2026",
          grade: "Grade: 100%"
        },
        {
          name: "Introduction to Data Structures and Algorithmic Foundations",
          org: "Packt (Coursera)",
          date: "October 2026",
          grade: "Grade: 100%"
        }
      ]
    },
    {
      group: "Infosys Springboard",
      items: [
        {
          name: "Data Structures & Algorithms using C++, C and Python",
          org: "Infosys Springboard",
          date: "2026",
          grade: "Completed"
        }
      ]
    },
    {
      group: "NPTEL",
      items: [
        {
          name: "Introduction to Internet of Things",
          org: "NPTEL",
          date: "Completed",
          grade: "Completed"
        }
      ]
    },
    {
      group: "IBM SkillsBuild",
      items: [
        {
          name: "AI Fundamentals: Language and Vision in AI",
          org: "IBM SkillsBuild",
          date: "Completed",
          grade: "Certified"
        }
      ]
    },
    {
      group: "edGICT E-Learning Platform",
      items: [
        { name: "Introduction to Python", org: "edGICT (GICT)", date: "Badge", grade: "Earned" },
        { name: "Introduction to Internet of Things", org: "edGICT (GICT)", date: "Badge", grade: "Earned" },
        { name: "Introduction to Big Data 1", org: "edGICT (GICT)", date: "Badge", grade: "Earned" },
        { name: "Introduction to AI/ML", org: "edGICT (GICT)", date: "Badge", grade: "Earned" },
        { name: "Prompt Engineering", org: "edGICT (GICT)", date: "Badge", grade: "Earned" }
      ]
    },
    {
      group: "Lila Poonawalla Foundation",
      items: [
        {
          name: "ATA Certification Course",
          org: "Lila Poonawalla Foundation",
          date: "Ongoing",
          grade: "Attending an aptitude-based test every month"
        }
      ]
    },
    {
      group: "Other Training",
      items: [
        {
          name: "Python Programming with Visual Studio Code",
          org: "Online Course",
          date: "2-month online course",
          grade: "Completed"
        },
        {
          name: "Innovation Ambassador Foundation Level Training",
          org: "MoE Innovation Cell & AICTE, IIC",
          date: "2025–26",
          grade: "16 sessions, 30 hours"
        }
      ]
    }
  ],

  workProcess: [
    { step: "01", title: "DISCOVER", desc: "Understand the problem and requirements.", icon: "search" },
    { step: "02", title: "PLAN", desc: "Define the approach and workflow.", icon: "layers" },
    { step: "03", title: "DESIGN", desc: "Build the solution architecture and interface.", icon: "pen" },
    { step: "04", title: "DEVELOP", desc: "Implement and integrate.", icon: "code" },
    { step: "05", title: "DELIVER", desc: "Test, refine and deploy.", icon: "send" }
  ],

  interests: [
    "AI/ML Engineering",
    "Applied Machine Learning",
    "Intelligent Automation",
    "IoT",
    "Embedded Systems",
    "Innovation",
    "Entrepreneurship"
  ]
};
