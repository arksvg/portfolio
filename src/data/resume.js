import { getFormattedPeriod } from '../utils/dateUtils';

export const profile = {
  name: "Ratnakumar A",
  role: "Associate Cloud Engineer III • Fullstack Developer",
  company: "NexTurn",
  title: "Associate Cloud Engineer III",
  location: "Tamil Nadu, India",
  headline: "Associate Cloud Engineer III @ NexTurn | Fullstack Developer (React + Java with Spring Boot)",
  experienceYears: "3+ Years",
  summary: "Associate Cloud Engineer III with 3+ years of experience building web applications and microservices with React, TypeScript, Java, and Spring Boot. Focused on frontend performance, clean component architecture, RESTful API design, and automated CI/CD workflows.",
  bio: "Associate Cloud Engineer III and Fullstack Engineer specializing in React, TypeScript, Java, and Spring Boot - building healthcare platforms, fintech analytics dashboards, and cloud microservices.",
  avatar: "/assets/profile_photo.jpg",
  contact: {
    email: "arksvg@gmail.com",
    phone: "+91-9445177941",
    location: "Tamil Nadu, India",
    nativeLocation: "Sivaganga, Tamil Nadu, India",
    coordinates: { lat: 9.83996, lng: 78.48323 }, // Tamil Nadu, India
    timezone: "Asia/Kolkata",
    utcOffset: "+05:30"
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/arksvg/",
    github: "https://github.com/arksvg",
    instagram: "https://instagram.com/arksvg",
    whatsapp: "https://api.whatsapp.com/send/?phone=9445177941&text=Hi%21&type=phone_number&app_absent=0",
    hackerrank: "https://www.hackerrank.com/profile/arksvg",
    resume: "https://drive.google.com/file/d/1GvSePupfaKQwo2jXlSbr513jlFZz2POR/view?usp=drive_link"
  },
  stats: [
    { label: "Experience", value: "3+ Years", sub: "React, Java & Cloud" },
    { label: "Academic CGPA", value: "8.98", sub: "B.Tech IT • Saranathan" },
    { label: "Hackathon Victory", value: "1st Place", sub: "UYIR State Level 2025" },
    { label: "MobAiHackathon", value: "2nd Prize", sub: "NexTurn On-the-Spot Award" }
  ],
  technicalSkills: {
    languages: ["Java", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    frontend: ["React", "Redux", "Next.js", "MUI", "Ant Design", "Tailwind CSS", "Canvas API"],
    backend: ["Spring Boot", "REST API Development", "JPA", "Hibernate", "MVC Architecture", "Microservices"],
    databases: ["MongoDB", "MySQL"],
    apiIntegration: ["REST API Integration", "Axios", "Fetch API", "JSON Handling", "Swagger"],
    toolsWorkflow: ["Git", "GitHub Actions", "VS Code", "Postman", "JIRA", "ClickUp", "Figma", "Bitbucket", "Strapi"],
    testingDev: ["Browser DevTools", "Debugging", "Performance Tuning"],
    methodologies: ["Agile", "Scrum"]
  },
  skills: {
    frontend: ["React", "Redux", "Next.js", "TypeScript", "Tailwind CSS", "MUI", "Canvas API"],
    backend: ["Java", "Spring Boot", "REST APIs", "Microservices", "JPA / Hibernate", "MySQL", "MongoDB"],
    cloud: ["GitHub Actions", "CI/CD", "Postman", "Swagger", "Git & Bitbucket", "Vite", "VS Code"],
    design: ["Figma UI/UX", "Responsive Design", "Design Systems", "Interactive Wireframing"]
  }
};

export const professionalExperience = [
  {
    id: "nexturn",
    company: "NexTurn",
    role: "Associate Cloud Engineer III",
    location: "Hyderabad, Telangana, India",
    startDate: "2022-09-01",
    endDate: null, // Present
    logo: "/assets/logos/nexturn_logo.png",
    logoBg: "bg-black",
    positions: [
      {
        id: "nexturn_ace3",
        role: "Associate Cloud Engineer III",
        employmentType: "Full-time",
        startDate: "2026-01-01",
        endDate: null, // Present
        location: "Remote",
        isCurrent: true,
        skills: ["React", "TypeScript", "Java", "Spring Boot", "Cloud Architecture"],
        highlights: [
          "Leading frontend and cloud application development, architecting high-performance React & Spring Boot solutions.",
          "Engineering resilient cloud services, microservices APIs, and automated CI/CD deployment workflows.",
          "Driving architecture modernization, performance tuning, and cross-functional team delivery."
        ]
      },
      {
        id: "nexturn_ace2",
        role: "Associate Cloud Engineer II - Fullstack",
        employmentType: "Full-time",
        startDate: "2025-02-01",
        endDate: "2025-12-31",
        location: "Remote",
        skills: ["React", "TypeScript", "Java", "Spring Boot", "REST APIs", "Microservices"],
        highlights: [
          "Developed scalable and responsive UI components using ReactJS and Redux for production healthcare applications.",
          "Improved application performance by 25% through optimized state management and lazy loading strategies.",
          "Implemented MediaPipe 33-point landmark model–based gesture and pose detection to enhance user interaction."
        ]
      },
      {
        id: "nexturn_cfsje",
        role: "Cloud Full Stack Junior Engineer",
        employmentType: "Full-time",
        startDate: "2024-01-01",
        endDate: "2025-02-01",
        location: "Remote",
        skills: ["React", "TypeScript", "Spring Boot", "REST APIs", "GitHub Actions"],
        highlights: [
          "Designed and integrated RESTful APIs using Spring Boot, handling request validation, business logic, and JSON-based data exchange.",
          "Worked with CI/CD pipelines using GitHub Actions for build and deployment automation."
        ]
      },
      {
        id: "nexturn_intern",
        role: "Software Engineer Intern",
        employmentType: "Internship",
        startDate: "2022-09-01",
        endDate: "2023-12-31",
        location: "Remote",
        skills: ["Cascading Style Sheets (CSS)", "JavaScript", "Java", "Spring Boot", "REST APIs", "Performance Tuning"],
        highlights: [
          "Improved API response time by 20% using Java and Spring Boot through backend logic and REST API performance tuning.",
          "Developed and tested REST APIs, including request/response handling and validation."
        ]
      }
    ]
  },
  {
    id: "digital_falcons",
    company: "Digital Falcons",
    role: "Web Development Intern",
    location: "Chennai, Tamil Nadu, India",
    startDate: "2021-01-01",
    endDate: "2021-06-30",
    logo: "/assets/logos/digital_falcons_logo.png",
    positions: [
      {
        id: "digital_falcons_intern",
        role: "Web Development Intern",
        employmentType: "Internship",
        startDate: "2021-01-01",
        endDate: "2021-06-30",
        location: "Chennai, Tamil Nadu, India",
        skills: ["Cascading Style Sheets (CSS)", "HTML5", "JavaScript", "Responsive Web Design"],
        highlights: [
          "Designed and developed responsive front-end landing pages and web components using HTML5, CSS3, and JavaScript.",
          "Collaborated with design and digital marketing teams to enhance web performance, user engagement, and cross-browser consistency."
        ]
      }
    ]
  }
];

export const academicExperience = [
  {
    id: "saranathan_nss",
    organization: "Saranathan College of Engineering",
    subheading: "National Service Scheme (NSS Unit)",
    badge: "Social Services",
    logo: "/assets/logos/nss_logo.svg",
    location: "Tiruchirappalli, Tamil Nadu, India",
    startDate: "2019-06-01",
    endDate: "2023-05-31",
    positions: [
      {
        id: "nss_president",
        role: "NSS President",
        employmentType: "Social Services",
        startDate: "2022-06-01",
        endDate: "2023-05-31",
        domain: "Social Services",
        skills: ["Leadership", "Student Governance", "Community Outreach", "Event Management", "Public Relations"],
        highlights: [
          "Elected President of the NSS Unit at Saranathan College of Engineering, leading a team of 200+ student volunteers in institutional and community service.",
          "Spearheaded major social impact programs including mega blood donation camps, health awareness checkups, and environmental greening projects.",
          "Liaised between college management, Anna University coordinators, and district administrative bodies to execute community initiatives."
        ]
      },
      {
        id: "nss_office_bearer",
        role: "NSS Office Bearer",
        employmentType: "Social Services",
        startDate: "2020-06-01",
        endDate: "2022-05-31",
        domain: "Social Services",
        skills: ["Operations & Planning", "Youth Mobilization", "Social Services", "Blood Donation Camps", "Rural Outreach"],
        highlights: [
          "Managed ground operations, student volunteer teams, and logistics for district-wide social welfare programs.",
          "Conducted digital literacy initiatives for rural school students, public health seminars, and community aid drives.",
          "Recognized with the Best NSS Volunteer Award from Anna University for outstanding contribution and commitment to social welfare."
        ]
      },
      {
        id: "nss_volunteer",
        role: "NSS Volunteer",
        employmentType: "Social Services",
        startDate: "2019-06-01",
        endDate: "2020-05-31",
        domain: "Social Services",
        skills: ["Community Service", "Swachh Bharat Drives", "Social Welfare", "Environmental Awareness"],
        highlights: [
          "Actively participated in 7-day rural immersion camps, village cleanliness campaigns, and environmental protection projects.",
          "Assisted in primary school educational mentorship, tree plantation drives, and health awareness campaigns across local communities."
        ]
      }
    ]
  },
  {
    id: "doyaraa_trust",
    organization: "Doyaraa Trust",
    subheading: "Social Services & Community Publications",
    badge: "Social Services",
    logo: "/assets/logos/doyaraa_trust.svg",
    location: "Tamil Nadu, India",
    startDate: "2019-06-01",
    endDate: "2023-05-31",
    positions: [
      {
        id: "doyaraa_editor",
        role: "Editor",
        employmentType: "Social Services",
        startDate: "2019-06-01",
        endDate: "2023-05-31",
        domain: "Social Services",
        skills: ["Editorial Work", "Content Strategy", "Social Advocacy", "Publications", "Community Reporting"],
        highlights: [
          "Served as Editor for Doyaraa Trust over 4 years, directing content strategy, outreach materials, and social welfare bulletins.",
          "Authored and edited articles, educational newsletters, and community reports to advocate for social welfare and youth empowerment.",
          "Documented community impact stories, charitable initiatives, and rural assistance activities for wider social reach."
        ]
      }
    ]
  }
];

export const educationData = [
  {
    id: "edu_mba",
    degree: "Master of Business Administration (MBA) – Project Management",
    institution: "Alagappa University",
    period: "2026 – 2027",
    type: "Postgraduate Degree",
    cgpa: "7.58 *",
    details: "Pursuing an MBA in Project Management (2026–2027) with 7.58* CGPA.",
    logo: "/assets/alagappa_university_logo.png"
  },
  {
    id: "edu_btech",
    degree: "Bachelor of Technology (B.Tech) – Information Technology",
    institution: "Saranathan College of Engineering, Trichy",
    period: "2019 – 2023",
    type: "Full-Time",
    cgpa: "8.98",
    details: "Graduated with 8.98 CGPA. Recognized as Best Outgoing Student for the 2023 batch.",
    logo: "/assets/saranathan_college_logo.jpg"
  }
];

export const certificationsData = [
  {
    title: "Frontend Developer | React Certification",
    issuer: "HackerRank",
    year: "2025",
    logo: "/assets/logos/hackerrank.png",
    link: "https://www.hackerrank.com/certificates/70e3322497bd"
  },
  {
    title: "Digital Skills: User Experience",
    issuer: "Accenture",
    year: "2024",
    logo: "/assets/logos/accenture.svg",
    link: "https://www.futurelearn.com/certificates/fchztli"
  },
  {
    title: "Introduction to Object-Oriented Programming with Java I: Foundations and Syntax Basics",
    issuer: "edX • GTx",
    year: "2023",
    logo: "/assets/logos/edx.svg",
    link: "https://courses.edx.org/certificates/ff1cdddfe61e4eb98e4d22a4d9eecea7"
  },
  {
    title: "Springboot Certification",
    issuer: "Amigoscode",
    year: "2023",
    logo: "/assets/logos/amigoscode.png",
    link: "https://amigoscode.com/courses/267273/certificate"
  },
  {
    title: "The Web Developer Bootcamp 2023",
    issuer: "Udemy",
    year: "2023",
    logo: "/assets/logos/udemy.svg",
    link: "https://ude.my/UC-1fdfab50-643b-4a64-b8e7-57a3cf52d3a5"
  },
  {
    title: "Java Programming Masterclass: Learn Java From Scratch",
    issuer: "Udemy",
    year: "2022",
    logo: "/assets/logos/udemy.svg",
    link: "https://www.udemy.com/certificate/UC-2fa06be5-53a8-409e-b8f9-88786fb1390c/"
  }
];

export const achievementsData = [
  {
    id: "vcet_neural_forum_2026",
    title: "Keynote Speaker & Placement Masterclass | VCET Madurai",
    issuer: "Velammal College of Engineering & Technology",
    organization: "VCET – Department of AI & DS",
    date: "Sep 2026",
    year: "2026",
    badge: "Keynote Honor",
    image: "/assets/vcet_campus_to_corporate_roadmap_2026.jpg",
    description: "Delivered an industry masterclass on 'Campus to Corporate: IT Placement Roadmap' for AI & DS students, honored with a memento of appreciation.",
    links: [
      {
        label: "Speaker Profile",
        url: "https://www.linkedin.com/in/arksvg/"
      }
    ]
  },
  {
    id: "youth_action_hackathon",
    title: "Second Runner Up | Youth Action Hackathon - 2026",
    issuer: "Tiruchirappalli City Corporation",
    date: "Sep 2026",
    year: "2026",
    organization: "Tiruchirappalli City Corporation",
    badge: "Second Runner Up",
    image: "/assets/youth_action_hackathon_2026.jpg",
    description: "Honored as Second Runner Up at the Youth Action Hackathon organized by Tiruchirappalli City Corporation for engineering SakhiAI – an AI-driven smart women's mobility, safe route navigation, and community-powered safety reporting platform.",
    links: [
      {
        label: "GitHub Repository (SakhiAI)",
        url: "https://github.com/mohamedameen21/sakihai"
      },
      {
        label: "Facilitation Posters",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/1044059680/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      },
      {
        label: "Demo Pitching",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/1044059680/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      }
    ]
  },
  {
    id: "sih_jury_2026",
    title: "Smart India Hackathon (SIH) – Jury Member",
    issuer: "Saranathan College of Engineering",
    organization: "Internal Hackathon for Smart India Hackathon 2026",
    date: "Sep 2026",
    year: "2026",
    badge: "SIH Jury Member",
    image: "/assets/sih_jury_evaluator_2026.jpg",
    description: "Returned as a Jury Member to evaluate innovative student teams and select finalists for Smart India Hackathon (SIH) 2026.",
    links: [
      {
        label: "Evaluator Profile",
        url: "https://www.linkedin.com/in/arksvg/"
      }
    ]
  },
  {
    id: "mobai_hackathon",
    title: "Second Place | Internal Hackathon | NextHack - MobAiThon 2026",
    issuer: "NexTurn",
    date: "May 2026",
    year: "2026",
    organization: "NexTurn",
    badge: "Second Place",
    image: "/assets/mobai_hackathon_2026.jpg",
    description: "Secured Second Place in NexTurn's internal NextHack - MobAiThon 2026 for engineering NexTBiller (an automated SOW parsing, Zoho People attendance auto-billing, and finance approvals platform powered by Gemini AI) and BlackSqaud.",
    links: [
      {
        label: "NexTBiller Project Showcase",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/2048700986/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      },
      {
        label: "Second-Place BlackSqaud",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/2048700986/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      }
    ]
  },
  {
    id: "alumni_speaker_cse_2026",
    title: "Alumni Keynote Speaker | Saranathan College of Engineering",
    issuer: "Saranathan College of Engineering",
    organization: "Saranathan College of Engineering (Dept. of CSE)",
    date: "Mar 2026",
    year: "2026",
    badge: "Alumni Keynote",
    image: "/assets/feed_4.jpg",
    description: "Invited as an alumnus to deliver a talk to 3rd-year CSE students on real-time corporate AI applications and enterprise tech stacks.",
    links: [
      {
        label: "Speaker Profile",
        url: "https://www.linkedin.com/in/arksvg/"
      }
    ]
  },
  {
    id: "uyir_hackathon",
    title: "Winners of National Level UYIR Road Safety Hackathon - 2025",
    issuer: "Government of Tamilnadu",
    date: "Feb 2025",
    year: "2025",
    organization: "Government of Tamilnadu",
    badge: "1st Prize Champion",
    description: "Secured 1st Prize across the state and nationally for Namma Padhai, an AI-powered road safety, navigation, and congestion mitigation platform.",
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_fPsXOdOSxLnW8fo9-Screenshot 2025-04-20 010628.png",
    link: "https://www.youtube.com/watch?v=Usdmuwjqqxg&ab_channel=TheNexTurnShows",
    links: [
      {
        label: "Appreciation Letter",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/313655427/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      },
      {
        label: "Certificate of Appreciation",
        url: "https://www.linkedin.com/in/arksvg/overlay/Honor/313655427/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE"
      },
      {
        label: "Watch Feature Video",
        url: "https://www.youtube.com/watch?v=Usdmuwjqqxg&ab_channel=TheNexTurnShows"
      }
    ]
  },
  {
    id: "ots_award",
    title: "On The Spot - OTS Award",
    issuer: "NexTurn",
    date: "Jul 2024",
    year: "2024",
    organization: "NexTurn",
    badge: "OTS Award",
    image: "/assets/ots_award_nexturn.png",
    description: "Awarded the On The Spot (OTS) Award at NexTurn for exceptional technical execution, rapid problem-solving, and dedication to mission-critical deliverables."
  },
  {
    id: "valedictorian_honor",
    title: "Best Outgoing Student Award",
    issuer: "Saranathan College of Engineering",
    date: "2023",
    year: "2023",
    organization: "Saranathan College of Engineering",
    description: "Conferred the Best Outgoing Student honor for the 2023 graduating batch honoring academic and leadership excellence.",
    badge: "Valedictorian Honor",
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_rp5DiEZYBY33RsAQ-WhatsApp Image 2025-04-20 at 01.13.00_31c3b122.jpg"
  },
  {
    id: "sih_finalist",
    title: "Finalist – Smart India Hackathon (SIH)",
    issuer: "Ministry of Education, Govt. of India",
    date: "2022",
    year: "2022",
    organization: "Ministry of Education, Govt. of India",
    description: "National Finalist in Smart India Hackathon solving critical government & industrial problem statements.",
    badge: "National Finalist",
    image: "/assets/sih_finalist_presentation.jpg"
  },
  {
    id: "nss_award",
    title: "Best NSS Volunteer Award",
    issuer: "Anna University",
    date: "2021",
    year: "2021",
    organization: "Anna University",
    description: "Awarded Best NSS Volunteer by Anna University in recognition of dedication to social welfare and leadership.",
    badge: "State NSS Award",
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_0igHMlEeDDykERKm-Screenshot 2025-04-20 010814.png"
  }
];

export const publicationsData = [
  {
    id: "infobot_ijarsct_2023",
    title: "InfoBot - Web Based Chatbot",
    journal: "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    publisher: "IJARSCT",
    date: "May 26, 2023",
    year: "2023",
    volume: "Volume 3, Issue 8, May 2023",
    issn: "ISSN: 2581-9429",
    badge: "Peer-Reviewed Publication",
    authors: [
      "Abishek A. S.",
      "Harshavarthan S. R.",
      "Ratnakumar A.",
      "Seeni Arivazhakan"
    ],
    guide: "Mrs. J. Sangeethapriya",
    department: "Department of Information Technology",
    institution: "Saranathan College of Engineering, Trichy",
    description: "A web based chatbot is designed to interact with users via text or voice on a website. The purpose of web based chatbot is to provide a immediate assistance to users by answering frequently asked questions, providing information, and facilitating transactions. Built utilizing Sequential Algorithm from Keras and RNN (Recurrent Neural Network) based Deep Learning model to simulate human-like conversations with rapid 0.2ms response times.",
    metrics: [
      { label: "Query Response", value: "~0.2 ms" },
      { label: "Loss Time", value: "~0.03 ms" },
      { label: "Architecture", value: "RNN + Keras" }
    ],
    tags: ["Deep Learning", "RNN", "NLP", "Keras", "Web Chatbot", "IJARSCT", "AI Research"],
    link: "https://ijarsct.co.in/May3i8.html"
  }
];

export const clientProjects = [
  {
    id: "care_space",
    name: "Care Space",
    tagline: "Healthcare Web Application with Real-Time Pose Tracking",
    category: "Production Healthcare",
    image: "https://risecxlibrary.blob.core.windows.net/clients/develop_logo_big.png",
    objectFit: "cover",
    description: "A production healthcare application with a canvas-based visualization layer for rendering real-time pose landmarks and user interactions.",
    problem: "Healthcare interfaces needed a touch-free, real-time way to track posture and gesture for patient interaction, without sacrificing UI responsiveness.",
    features: [
      "Canvas-based rendering of 33-point pose landmarks in real time",
      "Gesture and posture tracking built on Google MediaPipe",
      "Redux-managed state keeping updates smooth under continuous landmark data stream",
      "25% performance boost via optimized state slices and lazy loaded views"
    ],
    contribution: "Built the canvas visualization layer and the real-time gesture-tracking UI, and managed application state through Redux to keep updates smooth under continuous landmark data.",
    tech: ["React", "Redux", "MediaPipe", "Canvas API", "Spring Boot"],
    link: null,
    motif: "landmarks",
    glowColor: "rgba(56, 189, 248, 0.25)"
  },
  {
    id: "reclaimz",
    name: "Reclaimz",
    tagline: "Fintech Revenue Cycle & Claims Analytics Platform",
    category: "Production FinTech",
    image: "/assets/reclaimz_logo.png",
    bannerBg: "bg-zinc-950",
    description: "Enterprise fintech revenue-cycle platform delivering high-density claims analytics, financial forecasting, and interactive risk-management dashboards.",
    problem: "Financial institutions and enterprise claims teams required centralized, high-density visualization of multi-payer claims, exposure heat maps, and cash forecasting with instant multi-criteria filtering across complex datasets.",
    features: [
      "Claims Analytics module with AG Grid data tables featuring viewport-fit sizing, dynamic column definitions, and totals rows",
      "Reusable global filter engine with date-types, predefined ranges, multi-select dropdowns, auto-apply, and saved custom views",
      "Financial Command Center dashboards for Cash Forecast, Profitability, Cost Accounting, and exposure heat maps",
      "Redux Toolkit Query (RTK Query) integration delivering claims, payer, and risk data with shimmer skeleton loaders",
      "Enterprise security with AWS Amplify Multi-Factor Authentication (MFA) and full WCAG-compliant light/dark themes"
    ],
    contribution: "Built and maintained the Claims Analytics module and global filter engine, integrated RTK Query data pipelines, and engineered high-density AG Grid dashboards with AWS Amplify MFA.",
    tech: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Material UI", "AG Grid", "AWS Amplify", "Storybook", "Vite"],
    link: null,
    motif: "analytics",
    glowColor: "rgba(14, 165, 233, 0.25)"
  },
  {
    id: "admin_erp",
    name: "Admin ERP System",
    tagline: "Modular Admin & Enterprise Resource Platform",
    category: "Production Enterprise",
    image: "/assets/admin_erp_login.png",
    description: "An ERP system built around a modular, reusable component architecture spanning both frontend and backend.",
    problem: "The system needed authentication, authorization, and data management to be consistent and reusable across many admin modules rather than rebuilt per screen.",
    features: [
      "Modular, reusable component architecture on both frontend and backend",
      "Integrated authentication and authorization with role-based access control (RBAC)",
      "Centralized RESTful data management services handling JSON-based exchange"
    ],
    contribution: "Designed the reusable component structure and integrated the backend services powering authentication, authorization, and data management.",
    tech: ["Angular", "Spring Boot", "REST APIs", "MySQL", "JPA/Hibernate"],
    link: "https://github.com/arksvg/Admin-Module-ERP-Project",
    motif: "modules",
    glowColor: "rgba(168, 85, 247, 0.25)"
  },
  {
    id: "nexus_2027",
    name: "NexTurn NEXUS 2027",
    tagline: "Responsive Sports Day & Gala Night Event Portal",
    category: "Live Event Web",
    badge: "Live @ NexTurn",
    image: "/assets/nexus_preview.png",
    bannerBg: "bg-[#0e0b0d]",
    description: "Responsive event web application built with React, Ant Design (AntD), Vite, and JavaScript for NexTurn's Nexus 2027 Sports Day & Gala Night at Ramoji Film City, Hyderabad.",
    problem: "Teams needed a single responsive destination across mobile and desktop to view the 2-3 January 2027 schedule, live countdown, travel guidelines, event captains, venue maps, and photo gallery.",
    features: [
      "Fully responsive desktop and mobile experience built with React, Ant Design, Vite, and JavaScript",
      "Real-time event countdown timer and Sports Day + Gala Night showcase views",
      "Dedicated navigation for Schedule, Travel Guidelines, Event Captains, Gallery, Venue & Maps, and Info",
      "Light/dark theme toggle and adaptive mobile drawer navigation"
    ],
    contribution: "Designed and engineered the responsive frontend experience with React, Ant Design (AntD), Vite, and JavaScript.",
    tech: ["React", "Ant Design", "Vite", "JavaScript", "Responsive UI"],
    link: "https://nexus.nexturn.com/",
    motif: "corporate",
    glowColor: "rgba(249, 115, 22, 0.25)"
  },
  {
    id: "sams_culinary",
    name: "Sam's Culinary Art Class",
    tagline: "Culinary Academy & Workshop Platform",
    category: "Live Client Site",
    description: "Interactive culinary academy website featuring baking workshop schedules, masterclasses, and online course registration.",
    features: [
      "Dynamic workshop calendar and course curriculum explorer",
      "Lead generation and direct student registration workflow",
      "Responsive mobile-first culinary gallery"
    ],
    tech: ["React", "Tailwind CSS", "Workshops", "Booking Flow", "Vercel"],
    link: "https://www.samsculinaryartclass.com/",
    motif: "culinary",
    glowColor: "rgba(245, 158, 11, 0.25)"
  },
  {
    id: "jeeva_associates",
    name: "Jeeva Associates",
    tagline: "Corporate Consulting & Tax Advisory Firm",
    category: "Live Client Site",
    description: "Corporate digital presence delivering tax consulting, auditing services, and direct appointment scheduling.",
    features: [
      "Taxation and financial consulting services catalog",
      "Consultation appointment request and inquiry portal",
      "Corporate compliance guidelines and advisory"
    ],
    tech: ["Next.js", "Consulting", "Auditing", "Lead Gen", "Tailwind CSS"],
    link: "https://jeevassociates.com/",
    motif: "corporate",
    glowColor: "rgba(59, 130, 246, 0.25)"
  },
  {
    id: "dfs_home_bakes",
    name: "DFS Home Bakes",
    tagline: "Artisan Bakery & Custom Cake Web Store",
    category: "Live Client Site",
    description: "Custom cake showcase and bakery ordering platform with dessert menus and direct WhatsApp ordering.",
    features: [
      "Visual custom cake and pastry flavor menu",
      "One-click WhatsApp order generation with prefilled items",
      "Customer reviews and occasion cake galleries"
    ],
    tech: ["React", "WhatsApp Commerce", "Bakery UI", "Vercel"],
    link: "https://dfshomebakes.vercel.app/",
    motif: "bakery",
    glowColor: "rgba(236, 72, 153, 0.25)"
  },
  {
    id: "an_microgreens",
    name: "AN Microgreens",
    tagline: "Organic Superfoods & Urban Farming Portal",
    category: "Live Client Site",
    description: "AgriTech storefront for fresh microgreens cultivation and direct harvest subscriptions.",
    features: [
      "Nutritional breakdown and superfood health guides",
      "Direct harvest-to-table delivery order inquiry",
      "Urban farming methodology showcase"
    ],
    tech: ["React", "AgriTech", "Organic Foods", "Tailwind CSS"],
    link: "https://an-microgreens.vercel.app/",
    motif: "microgreens",
    glowColor: "rgba(16, 185, 129, 0.25)"
  },
  {
    id: "rubi_masala",
    name: "Rubi Masala",
    tagline: "Authentic Traditional Spice Blends",
    category: "Live Client Site",
    description: "Food brand showcase highlighting traditional spice blends and wholesale distributor networks.",
    features: [
      "Product range breakdown with ingredient authenticity certification",
      "Wholesale and retail distributor contact portal",
      "Traditional stone grinding process storytelling"
    ],
    tech: ["React", "Brand Identity", "Spice Processing", "Catalog"],
    link: "https://rubimasala.vercel.app/",
    motif: "spice",
    glowColor: "rgba(234, 88, 12, 0.25)"
  },
  {
    id: "varma_sakshi",
    name: "Varma Sakshi",
    tagline: "Traditional Varma Therapy & Wellness Platform",
    category: "Live Client Site",
    description: "Holistic healing portal detailing traditional Indian Varma therapy techniques and therapy appointments.",
    features: [
      "Comprehensive treatment directory for chronic conditions",
      "Online consultation booking and practitioner details",
      "Patient testimonials and healing methodologies"
    ],
    tech: ["React", "Holistic Health", "Varma Therapy", "Appointments"],
    link: "https://varmasakshi.com/",
    motif: "wellness",
    glowColor: "rgba(20, 184, 166, 0.25)"
  },
  {
    id: "violinist",
    name: "Violinist.in",
    tagline: "Concert Artist & Classical Music Portfolio",
    category: "Live Client Site",
    description: "Artistic classical & contemporary violinist portfolio featuring concert tour dates and event booking inquiries.",
    features: [
      "Media audio/video performances showcase",
      "Concert schedule and private event booking form",
      "Artist biography and press credentials"
    ],
    tech: ["React", "Music Portfolio", "Concert Booking", "Dark Aesthetic"],
    link: "https://violinist.in/",
    motif: "violin",
    glowColor: "rgba(168, 85, 247, 0.25)"
  },
  {
    id: "sundaram_jewellery",
    name: "Sundaram Jewellery",
    tagline: "Luxury Gold & Diamond Collection Storefront",
    category: "Live Client Site",
    description: "Jewellery storefront featuring bridal collections, daily gold rate updates, and showroom guidance.",
    features: [
      "Daily gold and silver market rate updates",
      "High-resolution bridal and festive jewelry catalog",
      "Showroom appointment and map locator"
    ],
    tech: ["React", "Luxury Retail", "Jewellery Store", "E-Catalog"],
    link: "https://sundaram-jewellery.vercel.app/",
    motif: "jewellery",
    glowColor: "rgba(245, 158, 11, 0.25)"
  }
];

export const coreProjects = [
  {
    id: "uyir_hackathon",
    title: "UYIR Hackathon - Namma Padhai",
    category: "State Level Winner (1st Prize)",
    description: "Award-winning road safety and navigation optimization platform developed for the UYIR State Level Hackathon 2025.",
    tags: ["Hackathon Winner", "Web Platform", "Smart Mobility", "Full Stack"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_PRh07sQGtpubKbwH-Screenshot 2025-02-16 130604.png",
    link: "https://github.com/arksvg/Namma-Padhai",
    sourceType: "github",
    badge: "1st Prize Champion"
  },
  {
    id: "sakhiai_hackathon",
    title: "SakhiAI – Smart Women's Safety & Mobility",
    name: "SakhiAI",
    tagline: "Safe Streets, Confident Women · Civic Safety & Mobility Platform",
    category: "Hackathon Winner (2nd Runner Up)",
    badge: "Youth Action Hackathon 2026",
    image: "/assets/sakhiai_preview.png",
    description: "Award-winning women's safety platform built for the Youth Action Hackathon 2026 (organized by Tiruchirappalli City Corporation). Empowers women across Trichy to navigate safely via AI safe route planning, report neighborhood street hazards in real-time, and earn civic rewards.",
    problem: "Urban transit often lacks contextual real-time safety telemetry, leaving women vulnerable to poorly lit roads, deserted stretches, and unmonitored routes without instant community verification.",
    features: [
      "Women-First Safety Routing: Calculates safety-optimized routes factoring in street lighting, CCTV coverage, and safe zone proximity",
      "Community-Powered Hazard Reporting: Enables women to report real-time street safety issues, harassment zones, and infrastructure defects",
      "Civic Gamification & Rewards: Incentivizes civic participation by rewarding users who contribute to building safer streets across Trichy",
      "Secure Role-Based Authentication: Protected user authentication flow ensuring safety telemetry privacy and rapid SOS dispatch"
    ],
    contribution: "Co-engineered the responsive React web dashboard, AI safe-routing integration, interactive map views, and civic incident reporting flows.",
    tags: ["React", "AI Safe Routing", "Civic Tech", "Hackathon Winner", "Leaflet Maps", "Tailwind CSS"],
    tech: ["React", "AI Safe Routing", "Civic Tech", "Hackathon Winner", "Leaflet Maps", "Tailwind CSS"],
    link: "https://github.com/mohamedameen21/sakihai",
    sourceType: "github"
  },
  {
    id: "nextbiller",
    title: "NexTBiller – Automated SOW, Billing & Finance Approvals",
    name: "NexTBiller",
    tagline: "Run SOWs, billing & approvals in one place without spreadsheets.",
    category: "Internal Hackathon (2nd Prize)",
    badge: "MobAiThon 2026 2nd Prize",
    image: "/assets/nextbiller_preview.png",
    architectureImage: "/assets/nextbiller_architecture.png",
    description: "Award-winning enterprise billing and SOW automation platform developed during NexTurn's internal NextHack - MobAiThon 2026. Automates project tracking, cross-references Zoho People attendance with hourly rates for auto-billing, parses contract SOWs, and generates auditable PDF invoices with multi-currency FX rates.",
    problem: "Enterprise project delivery and finance teams previously relied on fragmented spreadsheets to reconcile billable hours from Zoho People against diverse SOW contracts across global currencies, creating invoicing delays and compliance audit risks.",
    features: [
      "Zoho People Attendance x Hourly Rate Auto-Billing: Automatically calculates billable hours and financial disbursements from real employee timesheets.",
      "Multi-Format SOW Parser & Comparison Engine: Automatically uploads and parses SOW contracts across PDF, XLSX, and EML formats with project variance tracking.",
      "Gemini AI (2.5 Flash-Lite) Intelligence: Server-side AI summarization and contract extraction for rapid deliverable auditing.",
      "Automated PDF Invoicing & Frankfurter FX: Dynamic PDF generation (pdfkit) with live European Central Bank (ECB) multi-currency exchange rate caching.",
      "Background Workers & Email Automation: Gmail IMAP inbox polling and SMTP notification pipeline for automated approval requests.",
      "Three-Tier Microservices Architecture: React + Redux Toolkit mobile PWA frontend communicating via JWT role gating to Express/Node.js and MongoDB."
    ],
    architecture: {
      client: "React + Redux Toolkit, Vite, Ant Design, Framer Motion, Mobile PWA with Service Worker",
      server: "Express + Mongoose (Node.js), JWT role-gating, SOW parser, billing crons, PDFKit generation, FX cache (1h TTL)",
      database: "MongoDB (Users, Projects, BillingRecords, FinanceRecords, SOWDocuments, History)",
      integrations: "Zoho OAuth, Gemini AI 2.5 flash-lite, Gmail IMAP, SMTP, Frankfurter FX (ECB)"
    },
    contribution: "Co-architected the end-to-end full-stack solution, including the React + Redux Toolkit PWA client, SOW comparison engine, Express REST microservices with JWT role gating, and Gemini AI contract summarization pipelines.",
    tags: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Gemini AI", "Ant Design", "Zoho OAuth", "PWA"],
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Gemini AI", "Ant Design", "Zoho OAuth", "PWA"],
    link: "https://www.linkedin.com/in/arksvg/overlay/Honor/2048700986/treasury/?profileId=ACoAADFu4uYByXScY0dx5q6fLaZLXpT9EFp3LBE",
    linkText: "View Hackathon Honor & Pitch",
    sourceType: "live"
  },
  {
    id: "infra_builder",
    title: "Infra Builder Tool",
    category: "Cloud Engineering",
    description: "NexTurn Infrastructure provisioning tool designed to automate cloud stack creation, validation, and configuration.",
    tags: ["Cloud Infra", "Automation", "DevOps", "NexTurn"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_WBbIDkw1yac5LeZ8-Screenshot 2024-10-04 220628.png",
    link: "https://github.com/arksvg/InfraBuilder-NT",
    sourceType: "github"
  },
  {
    id: "bookstore_app",
    title: "Bookstore Application",
    category: "Full Stack Web",
    description: "Full-stack bookstore management application built with Angular frontend and Spring Boot RESTful microservices.",
    tags: ["Angular", "Spring Boot", "REST API", "Java", "SQL"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_oHK3hEuArzchN60y-Bookstore.png",
    link: "https://github.com/arksvg/Bookstore-Application-Project",
    sourceType: "github"
  },
  {
    id: "currency_converter",
    title: "Currency Converter",
    category: "Live Web App",
    description: "Real-time exchange rate calculation web application deployed live on Netlify with modern responsive UI.",
    tags: ["React / Vite", "Live Demo", "Netlify", "Exchange API"],
    image: "/assets/screenshot(1).jpeg",
    favicon: "/assets/sites_favicons_aHR0cHM6Ly9udC1jdXJyZW5jeS1jb252ZXJ0ZXIubmV0bGlmeS5hcHAvdml0ZS5zdmc=.svg",
    link: "https://nt-currency-converter.netlify.app/",
    sourceType: "live"
  },
  {
    id: "letta_chat",
    title: "Letta Chat",
    category: "AI & Conversational System",
    description: "Intelligent conversational interface and chatbot application built for seamless communication workflows.",
    tags: ["AI Chat", "Letta", "NLP", "Real-time UI"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_504kHD0nDN2RfIXm-output 2.png",
    link: "https://github.com/arksvg/letta-chat",
    sourceType: "github"
  },
  {
    id: "genai_hackathon",
    title: "GenAI Hackathon - Web Chatbot",
    category: "GenAI / LLM",
    description: "Generative AI powered interactive chatbot developed during the GenAI Hackathon for specialized query handling.",
    tags: ["GenAI", "LLM", "Chatbot", "Hackathon"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_Q9xDLy81IB6m4dl6-NTiu.png",
    link: "https://github.com/arksvg/GenAI-Hackathon--Web-Based-Chatbot",
    sourceType: "github"
  }
];

export const figmaProjects = [
  {
    id: "fig_web_chat",
    title: "Web Chat Design Prototype",
    subtitle: "Interactive UI/UX Case Study",
    category: "UI/UX Prototype",
    description: "Desktop and web messaging interface featuring clean conversation threads, presence indicators, and structured layout hierarchy.",
    tags: ["Figma Prototype", "Chat UI", "UX Case Study", "Design System"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_CBStYAVEDj4sDTjW-1 Web.png",
    link: "https://www.figma.com/proto/vofmNpuEcaO0hg2nhbnCpb/Ratnakumar-A?page-id=1%3A11&type=design&node-id=1-11&viewport=-1430%2C148%2C0.23&t=LsrQBWkL4YADFRyD-1&scaling=scale-down&starting-point-node-id=415%3A337&mode=design"
  },
  {
    id: "fig_spotify",
    title: "Spotify Prototype : Redesign",
    subtitle: "Audio Streaming Mobile Experience",
    category: "App Redesign",
    description: "Spotify mobile player concept with streamlined queue controls and a focused playback view.",
    tags: ["Figma", "Spotify Redesign", "Mobile UX", "Micro-interactions"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_CfSYL7BZRB5vrjKi-Spotify.png",
    link: "https://www.figma.com/proto/vofmNpuEcaO0hg2nhbnCpb/Ratnakumar-A?page-id=1%3A4&type=design&node-id=51-3&viewport=181%2C-1102%2C0.35&t=pbPEOugwVIqxXGXP-1&scaling=scale-down&starting-point-node-id=49%3A38&mode=design"
  },
  {
    id: "fig_calculator",
    title: "Calculator Design",
    subtitle: "Clean Utility UI Kit",
    category: "Component Design",
    description: "Minimalist calculator interface with balanced grid proportions and clear numeric contrast.",
    tags: ["Figma", "Calculator UI", "Clean Aesthetic", "UI Kit"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_S9EXNHkQPZ6Bpl2g-Calc.png",
    link: "https://www.figma.com/proto/vofmNpuEcaO0hg2nhbnCpb/Ratnakumar-A?page-id=0%3A1&type=design&node-id=44-24&viewport=223%2C312%2C0.1&t=VjY0xw7Daq4I1gsk-1&scaling=scale-down&mode=design"
  },
  {
    id: "fig_youtube",
    title: "YouTube Premium Prototype : Redesign",
    subtitle: "Video Streaming Redesign",
    category: "Media UX",
    description: "YouTube Premium mobile redesign focusing on gesture-based video controls and cleaner playlist management.",
    tags: ["Figma", "YouTube Redesign", "Video Player", "Interactive Prototype"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_uIUss4t5Ra5uCLNp-YT.png",
    link: "https://www.figma.com/proto/vofmNpuEcaO0hg2nhbnCpb/Ratnakumar-A?page-id=1%3A8&type=design&node-id=155-28&viewport=401%2C321%2C0.32&t=TMrT1Vh3ZTDAW7lv-1&scaling=scale-down&starting-point-node-id=155%3A28&mode=design"
  },
  {
    id: "fig_carousels",
    title: "UX Carousel Showcase",
    subtitle: "Automotive UX Showcase",
    category: "Design Portfolio",
    description: "Curated collection of UX carousels and visual design showcases hosted on Google Drive.",
    tags: ["Google Drive", "UX Carousels", "Visual Design", "Design Assets"],
    image: "/assets/users_cluee7fz4036qqd0171ygrjx3_tmLJLNUP9h4bhFUr-Car.jpg",
    link: "https://drive.google.com/drive/folders/10aBpFSUFhqLT1tW-cFTW7T5eG0C8rlgh?usp=sharing"
  },
  {
    id: "fig_login_ui",
    title: "Login & Authentication Screen",
    subtitle: "Modern User Onboarding & Auth Flow",
    category: "UI/UX Design",
    description: "Authentication and onboarding screen featuring vector illustrations, structured form fields, and social sign-in.",
    tags: ["Figma Design", "Login UI", "Auth Flow", "Visual Design"],
    image: "/assets/figma_login_design.png",
    link: "https://www.figma.com/design/vofmNpuEcaO0hg2nhbnCpb/Ratnakumar-A?node-id=1-18&t=Ns8SH8cFp06DefrR-1"
  }
];
