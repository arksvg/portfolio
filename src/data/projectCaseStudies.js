import { clientProjects, coreProjects, figmaProjects } from './resume';

const CASE_STUDY_ENRICHMENTS = {
  care_space: {
    overview:
      'Care Space is a production healthcare web platform engineered for clinical and patient rehabilitation workflows. It pairs a high-frame-rate HTML5 Canvas visualization layer with Google MediaPipe 33-point pose estimation so clinicians and patients can interact naturally without touch hardware.',
    goals: [
      {
        title: 'Real-Time Landmark Precision',
        desc: 'Render 33-point human pose landmarks smoothly over live video feeds without dropping frames or stalling React UI updates.'
      },
      {
        title: 'Predictable State Synchronization',
        desc: 'Keep Redux slices lightweight and decoupled from raw animation loops so gesture events and clinical controls stay responsive.'
      },
      {
        title: '25% Faster Runtime Performance',
        desc: 'Eliminate unnecessary re-renders through memoized selectors, lazy-loaded route modules, and tuned Canvas batching.'
      }
    ],
    screens: [
      {
        title: '33-Point Pose & Gesture Canvas Workspace',
        caption: 'Live MediaPipe skeletal overlay paired with real-time clinical session metrics and touch-free gesture triggers.',
        image: '/assets/carespace_preview.png'
      }
    ]
  },
  reclaimz: {
    overview:
      'Reclaimz is an enterprise FinTech revenue-cycle and claims analytics command center built with React, TypeScript, AG Grid, RTK Query, and AWS Amplify MFA. It gives finance and claims analysts instant visibility across multi-payer datasets, exposure heat maps, and cash-flow forecasts.',
    goals: [
      {
        title: 'High-Density Claims Analytics',
        desc: 'Configure viewport-fit AG Grid tables with dynamic column definitions, pinned totals rows, and rapid horizontal/vertical virtualization.'
      },
      {
        title: 'Reusable Global Filter Engine',
        desc: 'Deliver unified date presets, multi-select payer filters, auto-apply toggles, and saved custom analyst views across dashboards.'
      },
      {
        title: 'Enterprise Security & Accessibility',
        desc: 'Integrate AWS Amplify Multi-Factor Authentication (MFA) alongside WCAG-compliant light and dark themes verified in Storybook.'
      }
    ],
    screens: [
      {
        title: 'Revenue-Cycle Command Center & Claims Grid',
        caption: 'High-density AG Grid analytics table powered by RTK Query pipelines, global filter chips, and shimmer loading states.',
        image: '/assets/reclaimz_preview.png'
      }
    ]
  },
  nextbiller: {
    overview:
      'NexTBiller is an award-winning (2nd Place, NextHack MobAiThon 2026) enterprise billing and SOW automation platform. Built as a three-tier React PWA + Node/Express + MongoDB solution, it connects Zoho People attendance, Gemini AI contract extraction, and automated ECB multi-currency PDF invoicing.',
    goals: [
      {
        title: 'Eliminate Spreadsheet Reconciliation',
        desc: 'Cross-reference Zoho People employee timesheets directly with hourly SOW rates to compute accurate billable totals automatically.'
      },
      {
        title: 'AI-Powered SOW Auditing',
        desc: 'Parse multi-format SOW contracts (PDF, XLSX, EML) and surface deliverables, variances, and summaries using Gemini 2.5 Flash-Lite.'
      },
      {
        title: 'Automated Multi-Currency Invoicing',
        desc: 'Generate auditable PDF invoices via PDFKit with live European Central Bank (ECB) FX rates and automated Gmail IMAP/SMTP approval workflows.'
      }
    ],
    screens: [
      {
        title: 'NexTBiller Billing & SOW Dashboard',
        caption: 'Interactive PWA workspace tracking SOW contracts, automated Zoho attendance billing, and finance approval statuses.',
        image: '/assets/nextbiller_preview.png'
      },
      {
        title: 'Three-Tier Microservices & AI Architecture',
        caption: 'End-to-end data flow connecting the React PWA client, JWT-gated Express APIs, MongoDB collections, Gemini AI, and Zoho/Gmail integrations.',
        image: '/assets/nextbiller_architecture.png',
        isLightDiagram: true
      }
    ]
  },
  nexus_2027: {
    overview:
      'NexTurn NEXUS 2027 is the official responsive event portal for NexTurn’s Sports Day & Gala Night at Ramoji Film City, Hyderabad. Built with React, Ant Design, Vite, and JavaScript, it unifies schedules, live countdowns, captain rosters, travel guidelines, and venue maps.',
    goals: [
      {
        title: 'Mobile-First Event Readiness',
        desc: 'Ensure attendees on the move can quickly check schedules, shuttle timings, and interactive venue directions from any phone.'
      },
      {
        title: 'Live Countdown & Interactive Modules',
        desc: 'Pair real-time event countdown timers with dedicated Sports Day, Gala Night, Captains, and Photo Gallery views.'
      },
      {
        title: 'Adaptive Light & Dark Experience',
        desc: 'Customize Ant Design tokens for crisp contrast across both light and dark modes with an adaptive mobile drawer.'
      }
    ],
    screens: [
      {
        title: 'Desktop & Mobile Event Portal Showcase',
        caption: 'Responsive Ant Design layout featuring live countdowns, event navigation, and venue highlights.',
        image: '/assets/nexus_preview.png'
      }
    ]
  },
  admin_erp: {
    overview:
      'Admin ERP System is a modular enterprise resource planning platform built with Angular on the frontend and Spring Boot REST microservices backed by MySQL and JPA/Hibernate. Designed for scale, it standardizes role-based access control and data workflows across departments.',
    goals: [
      {
        title: 'Modular Component Architecture',
        desc: 'Establish shared Angular UI tables, forms, and guards so new administrative modules can be assembled rapidly.'
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        desc: 'Centralize authentication and fine-grained authorization policies inside Spring Boot security filters.'
      },
      {
        title: 'Reliable Persistence & API Contracts',
        desc: 'Model normalized MySQL entities via JPA/Hibernate with clean JSON request/response validation.'
      }
    ],
    screens: [
      {
        title: 'Role-Based Authentication & Admin Portal',
        caption: 'Secure login and administrative gateway integrated with Spring Boot RBAC microservices.',
        image: '/assets/admin_erp_login.png'
      }
    ]
  },
  uyir_hackathon: {
    overview:
      'Namma Padhai is a State-Level 1st Prize Champion solution built for the UYIR Road Safety Hackathon 2025 (Government of Tamil Nadu). The platform combines intelligent route hazard analytics, congestion mitigation, and commuter safety alerts to reduce road accident risks.',
    problem:
      'Urban and highway commuters lacked a unified, proactive road-safety system capable of surfacing accident-prone blackspots, live congestion bottlenecks, and emergency guidance in real time.',
    features: [
      'AI-assisted road-safety and blackspot risk visualization dashboard',
      'Congestion mitigation and safer route recommendations for daily commuters',
      'Real-time incident reporting and civic authority alert workflows',
      'Full-stack web interface designed for fast responsiveness during transit'
    ],
    contribution:
      'Co-engineered the full-stack web platform, route risk visualization UI, and live hackathon pitch demonstration that secured 1st Prize statewide.',
    goals: [
      {
        title: 'Proactive Hazard Awareness',
        desc: 'Highlight accident-prone intersections and high-risk corridors before commuters enter them.'
      },
      {
        title: 'Actionable Civic Telemetry',
        desc: 'Give traffic and municipal teams structured visibility into recurring safety bottlenecks.'
      }
    ],
    screens: [
      {
        title: 'Namma Padhai Road Safety Platform UI',
        caption: 'Core web interface showcasing route safety scoring, hazard overlays, and traffic analytics.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_PRh07sQGtpubKbwH-Screenshot 2025-02-16 130604.png'
      },
      {
        title: 'UYIR State Hackathon 1st Prize Showcase',
        caption: 'State-level recognition by the Government of Tamil Nadu for the Namma Padhai road safety platform.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_fPsXOdOSxLnW8fo9-Screenshot 2025-04-20 010628.png'
      }
    ]
  },
  sakhiai_hackathon: {
    overview:
      'SakhiAI is an AI-driven women’s safety and civic mobility platform that earned 2nd Runner Up at the Youth Action Hackathon 2026 (Tiruchirappalli City Corporation). Built with React, Leaflet Maps, and Tailwind CSS, it helps women plan safer routes and crowdsource verified street safety telemetry.',
    goals: [
      {
        title: 'Context-Aware Safe Routing',
        desc: 'Score transit corridors using street lighting, CCTV presence, and verified community reports rather than distance alone.'
      },
      {
        title: 'Community Hazard Reporting',
        desc: 'Empower residents to flag dark stretches or civic hazards in real time with gamified civic rewards.'
      }
    ],
    screens: [
      {
        title: 'SakhiAI Safe Route & Civic Safety Map',
        caption: 'Interactive Leaflet safety routing dashboard highlighting safe zones, hazard pins, and community reports.',
        image: '/assets/sakhiai_preview.png'
      },
      {
        title: 'Trichy City Corporation Pitch & Demo',
        caption: 'Live podium demonstration before the Tiruchirappalli City Corporation jury panel.',
        image: '/assets/trichy_podium_1.jpg'
      }
    ]
  },
  infra_builder: {
    overview:
      'Infra Builder Tool is an internal cloud engineering utility developed at NexTurn to standardize and accelerate cloud infrastructure stack provisioning, parameter validation, and environment configuration.',
    problem:
      'Manual cloud stack setup across environments introduced configuration drift, repetitive boilerplate, and validation errors prior to deployment.',
    features: [
      'Guided cloud stack configuration and template generation workflow',
      'Automated pre-flight parameter validation to catch misconfigurations early',
      'Standardized infrastructure patterns aligned with NexTurn DevOps guidelines'
    ],
    contribution:
      'Built interactive configuration workflows and validation checks enabling engineers to generate consistent cloud stacks faster.',
    screens: [
      {
        title: 'Cloud Stack Provisioning Interface',
        caption: 'Visual builder for configuring, validating, and exporting cloud infrastructure templates.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_WBbIDkw1yac5LeZ8-Screenshot 2024-10-04 220628.png'
      }
    ]
  },
  bookstore_app: {
    overview:
      'Bookstore Application is a full-stack e-commerce and inventory management system pairing an Angular single-page frontend with Java Spring Boot RESTful microservices and a relational SQL database.',
    problem:
      'Managing catalog search, inventory updates, and order workflows required clean separation between responsive client views and transactional backend APIs.',
    features: [
      'Full CRUD catalog and inventory management via Spring Boot REST APIs',
      'Responsive Angular storefront with category filtering and cart state',
      'Structured SQL persistence layer with clean DTO validation'
    ],
    contribution:
      'Engineered both the Angular frontend components and the Java Spring Boot REST endpoints backed by SQL.',
    screens: [
      {
        title: 'Bookstore Catalog & Storefront UI',
        caption: 'Angular frontend connected to Spring Boot RESTful APIs for browsing, filtering, and managing books.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_oHK3hEuArzchN60y-Bookstore.png'
      }
    ]
  },
  currency_converter: {
    overview:
      'Currency Converter is a live, responsive exchange-rate web application built with React and Vite and deployed on Netlify. It provides instant multi-currency conversion powered by real-time exchange rate APIs.',
    problem:
      'Users needed a clean, distraction-free currency calculator with instant conversion feedback and clear amount swapping across global currencies.',
    features: [
      'Real-time exchange rate fetching with instant two-way calculation',
      'Clean Material-inspired responsive input controls and swap interaction',
      'Lightweight Vite production bundle deployed live on Netlify'
    ],
    contribution:
      'Designed, developed, and deployed the React + Vite application with live exchange-rate API integration.',
    screens: [
      {
        title: 'Live Currency Converter Interface',
        caption: 'Deployed Netlify web app supporting instant multi-currency conversions.',
        image: '/assets/screenshot(1).jpeg'
      }
    ]
  },
  letta_chat: {
    overview:
      'Letta Chat is an AI-driven conversational interface focused on stateful memory, low-latency message streaming, and clean multi-turn interaction design.',
    problem:
      'Standard stateless chat wrappers lose conversational context across sessions and feel cluttered during rapid multi-turn workflows.',
    features: [
      'Clean real-time chat UI designed for persistent AI agent memory',
      'Structured message threads with clear distinction between user and agent turns',
      'Fast responsive layout optimized for desktop and mobile viewports'
    ],
    contribution:
      'Designed and built the conversational frontend interface and real-time AI messaging flow.',
    screens: [
      {
        title: 'Letta Conversational Workspace',
        caption: 'Real-time AI chat screen engineered for clear multi-turn dialogue.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_504kHD0nDN2RfIXm-output 2.png'
      }
    ]
  },
  genai_hackathon: {
    overview:
      'GenAI Hackathon Web Chatbot is a generative AI assistant built to answer domain-specific queries accurately with structured prompt pipelines and a responsive web interface.',
    problem:
      'Users navigating dense domain documentation needed a conversational assistant capable of synthesizing direct, context-aware answers quickly.',
    features: [
      'Domain-tuned LLM prompt pipeline for focused, accurate responses',
      'Clean web chat experience built for rapid hackathon iteration',
      'Instant query submission and formatted response rendering'
    ],
    contribution:
      'Developed the interactive web chatbot UI and integrated the LLM query-handling workflow during the hackathon.',
    screens: [
      {
        title: 'GenAI Chatbot Web Interface',
        caption: 'Interactive generative AI web assistant built during the GenAI Hackathon.',
        image: '/assets/users_cluee7fz4036qqd0171ygrjx3_Q9xDLy81IB6m4dl6-NTiu.png'
      }
    ]
  },
  fig_web_chat: {
    overview:
      'A desktop and web messaging interface prototype crafted in Figma, emphasizing clean conversation threads, live presence indicators, and structured spatial hierarchy for daily team communication.',
    problem:
      'Many web chat interfaces overwhelm users with dense sidebars and unclear active-thread hierarchy.',
    features: [
      'Three-pane responsive layout separating workspace, thread list, and active conversation',
      'Clear online/typing presence cues and scannable message grouping',
      'Reusable Figma component tokens for message bubbles, avatars, and badges'
    ],
    contribution:
      'Designed the complete desktop web chat UI system, information hierarchy, and interactive Figma flows.'
  },
  fig_spotify: {
    overview:
      'A focused mobile audio-streaming redesign concept for Spotify crafted in Figma, streamlining Now Playing controls, queue discovery, and tactile micro-interactions.',
    problem:
      'Mobile listeners often face extra taps when switching between playback controls, lyrics, and upcoming queue items.',
    features: [
      'Streamlined Now Playing screen with clear visual hierarchy around album art',
      'One-thumb queue and playback gesture controls',
      'Consistent dark-mode typography and accent contrast'
    ],
    contribution:
      'Designed the mobile UI screens, typography scale, and interactive Figma prototype.'
  },
  fig_calculator: {
    overview:
      'A minimalist calculator UI kit built in Figma focusing on balanced grid proportions, crisp numeric contrast, and tactile button hierarchy.',
    problem:
      'Utility apps frequently suffer from cramped keypads and weak visual separation between operators and digits.',
    features: [
      'Precision 4-column grid with clear operator vs. numeric contrast',
      'Readable multi-line expression and result display header',
      'Modular Figma component variants for button states'
    ],
    contribution:
      'Crafted the grid system, button variants, and clean aesthetic layout in Figma.'
  },
  fig_youtube: {
    overview:
      'A YouTube Premium mobile redesign prototype focused on distraction-free playback, gesture-driven video controls, and cleaner playlist management.',
    problem:
      'Mobile video viewers juggle crowded action bars and fragmented playlist controls while watching content.',
    features: [
      'Streamlined video player overlay with intuitive gesture controls',
      'Clean playlist queue and offline download access',
      'Cohesive dark-surface visual hierarchy'
    ],
    contribution:
      'Designed the end-to-end mobile redesign screens and interactive Figma prototype.'
  },
  fig_carousels: {
    overview:
      'A curated automotive UX carousel and visual design showcase demonstrating bold editorial typography, product framing, and multi-slide storytelling.',
    problem:
      'Complex automotive feature stories require tight visual pacing to keep viewers engaged across carousel slides.',
    features: [
      'Consistent visual grid and editorial typography across slides',
      'High-impact imagery paired with concise feature callouts',
      'Cohesive color grading and focal hierarchy'
    ],
    contribution:
      'Art-directed and designed the multi-slide UX carousel showcase.'
  },
  fig_login_ui: {
    overview:
      'A modern authentication and user onboarding UI designed in Figma, pairing custom vector illustration with friction-free form fields and social sign-in options.',
    problem:
      'Rigid, uninviting login screens create early drop-off during user onboarding.',
    features: [
      'Split-layout authentication combining brand illustration with clean form hierarchy',
      'Accessible input states, password visibility toggles, and social auth buttons',
      'Responsive spacing adaptable across desktop and tablet viewports'
    ],
    contribution:
      'Designed the onboarding flow, form components, and vector visual composition in Figma.'
  }
};

export function getAllProjects() {
  return [...clientProjects, ...coreProjects, ...figmaProjects];
}

export function getProjectById(id) {
  if (!id) return null;
  const all = getAllProjects();
  const base = all.find((p) => p.id === id);
  if (!base) return null;

  const extra = CASE_STUDY_ENRICHMENTS[id] || {};
  const title = base.name || base.title;
  const tech = base.tech || base.tags || [];

  return {
    ...base,
    ...extra,
    displayName: title,
    tech,
    overview: extra.overview || base.description,
    problem:
      extra.problem ||
      base.problem ||
      `Designing and engineering ${title} required turning domain requirements into a clean, responsive, and reliable user experience.`,
    features: extra.features || base.features || [],
    contribution:
      extra.contribution ||
      base.contribution ||
      `Designed and built the ${title} experience end-to-end, focusing on clean component structure, visual clarity, and responsive delivery.`,
    goals: extra.goals || [],
    screens:
      extra.screens ||
      (base.image
        ? [
            {
              title: `${title} — Primary Screen`,
              caption: base.tagline || base.subtitle || base.description,
              image: base.image
            }
          ]
        : [])
  };
}
