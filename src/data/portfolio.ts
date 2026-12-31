import recommendationFile from "../../recommendation.json";
import { env } from "@/lib/env";
import { portfolioSchema, type PortfolioData } from "@/data/schema";

const recommendationsFromJson = recommendationFile.data.map((entry, idx) => {
  const trimmedMessage = entry.message.trim();
  const isPlaceholder = trimmedMessage.length === 0;
  const changedRole = entry.role_before !== entry.role_after;

  return {
    id: `rec-${idx + 1}`,
    quote: isPlaceholder
      ? "Placeholder — written recommendation pending."
      : trimmedMessage,
    author: entry.name,
    role: entry.role_after,
    relationship: changedRole
      ? `Worked together while ${entry.role_before}`
      : "Caliana Indonesia",
    isPlaceholder,
  };
}) as PortfolioData["recommendations"];

const rawPortfolioData: PortfolioData = {
  meta: {
    siteUrl: env.siteUrl,
    siteName: "Marcello Ryan",
    title: "Marcello Ryan — Forward Deployed Engineer & Technical Lead",
    description:
      "Forward Deployed Engineer, Technical Lead, and Backend & Mobile engineer in Bogor, Indonesia. 9+ years shipping command centers, access control, AI surveillance, and ISO-audited platforms.",
    locale: "en_US",
  },
  profile: {
    name: "Marcello Ryan",
    initials: "MR",
    headline: "Forward Deployed Engineer & Technical Lead",
    location: "Bogor, Indonesia",
    experienceSpan: "9+ years",
    valueProposition:
      "I ship production systems for governments and enterprises: regional command centers, access control platforms, and on-premise AI. I lead cross-functional teams from architecture through live rollout.",
    cvPath: env.cvPath,
    cvFilename: env.cvFilename,
  },
  contact: {
    email: env.email,
    whatsappUrl: env.whatsappUrl,
    whatsappDisplay: env.whatsappDisplay,
    linkedinUrl: env.linkedinUrl,
    linkedinLabel: env.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, ""),
    githubUrl: env.githubUrl,
    githubLabel: env.githubUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, ""),
  },
  navigation: [
    { id: "work", label: "Work" },
    { id: "expertise", label: "Expertise" },
    { id: "experience", label: "Experience" },
    { id: "recommendations", label: "Recommendations" },
    { id: "contact", label: "Contact" },
  ],
  heroMetrics: [
    {
      value: "9+ years",
      label: "Production delivery",
      detail: "Backend, mobile, and forward-deployed solution delivery since 2017.",
    },
    {
      value: "12-person",
      label: "Cross-functional team",
      detail: "12 engineers across backend, frontend, mobile, QA, hardware, and UI/UX.",
    },
    {
      value: "100%",
      label: "ISO audit compliance",
      detail: "Led ISO 9001 (Guardian) and ISO/IEC 27001 (Bureau Veritas) audits.",
    },
  ],
  skillsMarquee: [
    "Solution Architecture",
    "Node.js",
    "Fastify",
    "Flutter & Dart",
    "GetX",
    "PostgreSQL",
    "Cloud SQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Elasticsearch",
    "RabbitMQ",
    "GCP",
    "Docker",
    "Microservices",
    "Load Testing",
    "ISO 9001",
    "ISO/IEC 27001",
    "Hardware Integration",
    "Electron Kiosk",
  ],
  selectedWork: [
    {
      id: "smart-city",
      domain: "Smart City",
      title: "Command Center & Super App",
      clientContext:
        "Kabupaten Banggai (Sulawesi Tengah) & Kota Palembang (Sumatera Selatan)",
      summary:
        "Banggai Command Center live for the whole regency and all OPD, with citizen apps on the App Store and Play Store; Palembang is in final development before go-live.",
      previewImage: "/images/projects/smart-city.svg?v=6",
      previewAlt:
        "Smart city integration diagram: Citizen Mobile Apps, Rapid Responder Mobile App, Dinas Data, Badan Organisasi, and Sekretariat feeding into a central Command Center, which connects to Operator Desk and Bupati dan Pimpinan.",
      metrics: [
        { value: "2 centers", label: "Banggai live · Palembang finalizing" },
        { value: "Regency-wide", label: "Banggai citizens & all OPD" },
        { value: "100%", label: "Store release compliance" },
      ],
      context:
        "Local government stakeholders needed unified situational visibility and direct mobile channels for citizen services and rapid response. Banggai Command Center has served regency-wide citizens and all OPD since 2024, starting as project manager in 2024 and moving into technical lead for development in 2025. Palembang began in Q3 2026 with technical lead, backend, and mobile ownership and is finalizing development before go-live. A third command center in Kabupaten Berau was scoped as a planning and study document only. Delivery covered web dashboard and backoffice for command-center and OPD operators, Rapid Responder web for field responders (police, fire, and others), an internal leadership dashboard for the Bupati and officials, Web Dukcapil for village and district data management, and the public Banggai Digital Service and Rapid Responder mobile apps, including government developer account registration on Google Play and Apple App Store. Palembang deliveries are web dashboard, web backoffice, Ampera Hub, and Rapid Responder mobile.",
      architectureDecisions: [
        {
          title: "Domain-based microservices for easier maintenance and scaling",
          detail:
            "Split the backend into services by domain such as incident and dispatch, citizen services, OPD data, and dashboards so each service can be deployed, scaled, and maintained independently across the Command Center and mobile apps.",
        },
        {
          title: "Compliance-first store release workflow",
          detail:
            "Managed government developer account verification, signing, and review requirements end to end to keep both Android and iOS builds releasable without policy rejections.",
        },
        {
          title: "Client training from staff to director level",
          detail:
            "Paired POC and UAT cycles with structured operator documentation and live onboarding sessions so regional teams could run the centers independently after launch.",
        },
      ],
      outcome:
        "Banggai Command Center is live for the whole regency and all OPD, with Banggai Digital Service and Banggai Rapid Responder published on the App Store and Google Play. Palembang Command Center is in final development ahead of go-live, and the Berau engagement was completed as a planning study.",
    },
    {
      id: "enterprise-security",
      domain: "Enterprise Security",
      title: "One Stop Access, Visitor & ISO-Audited Systems",
      clientContext:
        "Enterprise sites across Indonesia · Caliana Indonesia (PT Data Nusantara Adhikarya)",
      summary:
        "Implemented AI-based visitor management, door access control, and surveillance across enterprise sites in Bangka Belitung, Maluku, Kupang, and Dumai, replacing manual guest logs with a digital check-in and integrated gate workflow.",
      previewImage: "/images/projects/enterprise-security.svg?v=3",
      previewAlt:
        "Visitor journey flow: arrive at security post, register at kiosk, gate opens via LPR, access doors via Access Door or Face, face detected on CCTV, visitor exits.",
      metrics: [
        { value: "Multi-site", label: "Bangka Belitung · Maluku · Kupang · Dumai" },
        { value: "50–100", label: "Visitors per day per site" },
        { value: "5 min → <1 min", label: "Visitor registration · before → after" },
      ],
      context:
        "Enterprise operators required tighter physical and digital control across visitor check-in, door access hardware, and surveillance, deployed across both on-premise and cloud environments at sites in Bangka Belitung, Maluku, Kupang (4 sites), and RU Dumai. Typical site scale is 2 gates (in and out), at least 1 kiosk or mini kiosk, more than 10 CCTV cameras, more than 5 access doors, and 50–100 visitors per day.",
      architectureDecisions: [
        {
          title: "Hardware abstraction for site peripherals",
          detail:
            "Standardized integration paths across CCTV cameras, access door locks, kiosk devices, mini kiosk devices, AI face recognition, AI license plate recognition, AI vehicle counting, AI OCR, and external webcams.",
        },
        {
          title: "Hybrid on-premise and cloud delivery model",
          detail:
            "Designed deployments to accommodate restricted site networks on-premise while preserving consistent backend workflows for cloud-connected facilities.",
        },
        {
          title: "Operational SOPs and security controls built into delivery",
          detail:
            "Built documented SOPs, backup procedures, code review checkpoints, and security hardening into every rollout so site teams could operate and recover systems reliably.",
        },
      ],
      outcome:
        "Replaced manual guest books with a digital, centralized visitor registration flow that speeds up check-in and reduces queues at site gates. Receptionists can approve, reject, or block visits, while leadership and admins see real-time daily, weekly, monthly, and periodic visitor counts in an executive dashboard.",
    },
    {
      id: "industrial-ai",
      domain: "Industrial AI",
      title: "On-Premise AI Surveillance for Compliance Checks",
      clientContext: "Manufacturer · On-premise factory deployment",
      summary:
        "Replaced manual factory-floor inspections with an on-site AI monitoring platform that turns live CCTV feeds into automated compliance checks, with dashboard, speaker, and stack-light alerts.",
      previewImage: "/images/projects/industrial-ai.svg?v=2",
      previewAlt:
        "Factory floor flow: machine empty, wire coil placed, coil tied on three sides, label attached, coil lifted; missed or out-of-order steps trigger dashboard, speaker, and stack light alerts.",
      metrics: [
        { value: "1 / machine", label: "CCTV camera per machine" },
        { value: "Q2 2026", label: "In production since" },
        { value: "3 alerts", label: "Dashboard · speaker · stack light" },
      ],
      context:
        "A manufacturer relied on manual inspection to verify floor compliance. Because plant video streams and operations needed to stay inside the local network, the solution runs entirely on-premise with zero external video egress. Each machine has one CCTV camera feeding the on-site AI compliance pipeline. In production since Q2 2026, the platform monitors a five-step process and raises a live dashboard alert plus a physical speaker alarm on any missed or out-of-order step. Stack lights show yellow for a non-conformity and red when the application or a camera is offline.",
      architectureDecisions: [
        {
          title: "Fully on-premise processing boundary",
          detail:
            "Scoped deployment and storage inside the factory environment so live CCTV feeds stay within plant infrastructure without depending on external cloud uptime.",
        },
        {
          title: "Automated check pipeline paired with operator review",
          detail:
            "Turned raw camera streams into structured compliance check events so teams spend time resolving exceptions rather than manually watching feeds.",
        },
        {
          title: "Operational handover with risk & backup planning",
          detail:
            "Validated the rollout through client POC and UAT stages, backed by documented recovery steps and direct training for plant staff and leadership.",
        },
      ],
      outcome:
        "Running in production since Q2 2026 on-premise, replacing manual floor inspection with live CCTV compliance checks and dashboard, speaker, and stack-light alerts.",
    },
  ],
  coreExpertise: [
    {
      id: "architecture",
      title: "Forward Deployed Architecture",
      summary:
        "Translate ambiguous client constraints into documented system designs, POCs, and UAT plans — whether on-premise inside restricted networks or on cloud infrastructure.",
      layerNote:
        "Scope discovery, interface contracts, failure modes, and handover SOPs are defined before implementation begins.",
      proof: "Owned end-to-end delivery across 4 parallel B2B/B2G tracks, including Banggai & Palembang Command Centers.",
      nodes: [
        { id: "discovery", label: "Discovery & POC", sublabel: "Requirements · constraints" },
        { id: "blueprint", label: "Architecture", sublabel: "On-prem / cloud split" },
        { id: "uat", label: "UAT & Rollout", sublabel: "Risk · backup plans" },
        { id: "training", label: "Handover", sublabel: "Staff to director level" },
      ],
    },
    {
      id: "backend-security",
      title: "Backend, Scale & Security",
      summary:
        "Design resilient Node.js and Fastify services backed by PostgreSQL, Cloud SQL, MySQL, MongoDB, Redis, Elasticsearch, and RabbitMQ — verified with load testing and security controls.",
      layerNote:
        "Data security practices, audit trails, and third-party API boundaries isolate external payment, PPOB, and video systems.",
      proof: "Virtual exchange backend (~30,000+ concurrent users) and national Subsidi Tepat platform (launch satgas).",
      nodes: [
        { id: "gateway", label: "API Gateway", sublabel: "Node.js · Fastify" },
        { id: "services", label: "Core Services", sublabel: "RabbitMQ · Redis" },
        { id: "storage", label: "Data Layer", sublabel: "PostgreSQL · Cloud SQL" },
        { id: "audit", label: "Security & Audit", sublabel: "Load test · ISO 27001" },
      ],
    },
    {
      id: "mobile-hardware",
      title: "Mobile & Hardware Integration",
      summary:
        "Ship cross-platform Flutter apps and Electron kiosk software integrated directly with physical sensors, scanners, printers, face recognition, and license plate recognition.",
      layerNote:
        "Device SDK adapters separate unreliable field peripherals from UI state and store-compliant release pipelines.",
      proof:
        "Shipped 10+ mobile apps on Android and iOS across public stores and private deployments, with 100% release compliance.",
      nodes: [
        { id: "peripherals", label: "Field Hardware", sublabel: "LPR · thermal · scanner" },
        { id: "adapter", label: "Device Adapter", sublabel: "Camera · badge printer" },
        { id: "client", label: "Flutter & Kiosk", sublabel: "Dart · GetX · Electron" },
        { id: "stores", label: "Store Release", sublabel: "Play Store · App Store" },
      ],
    },
    {
      id: "leadership",
      title: "Technical Leadership & Compliance",
      summary:
        "Guide a 12-person cross-functional team through code and product reviews, technical task breakdown, upskilling, and external ISO 9001 / ISO/IEC 27001 certification audits.",
      layerNote:
        "Process documentation and risk reviews keep quality steady across backend, frontend, mobile, QA, hardware, and UI/UX.",
      proof: "Led ISO 9001 (Guardian) and ISO/IEC 27001 (Bureau Veritas) audits to 100% compliance; represented Caliana at DTI-CX 2025.",
      nodes: [
        { id: "planning", label: "Task Breakdown", sublabel: "12-person squad" },
        { id: "review", label: "Code & Product", sublabel: "Quality gates" },
        { id: "iso", label: "ISO Governance", sublabel: "9001 & 27001 SOPs" },
        { id: "stakeholders", label: "Stakeholders", sublabel: "Clients · DTI-CX 2025" },
      ],
    },
  ],
  experience: {
    roles: [
      {
        id: "caliana-lead",
        role: "Technical Lead",
        company: "PT Data Nusantara Adhikarya (Caliana Indonesia)",
        period: "Feb 2024 – Present",
        highlights: [
          "Lead a 12-person cross-functional team (backend, frontend, mobile, QA, hardware, UI/UX) across B2B, B2G, and internal projects.",
          "Own client-facing delivery end to end: requirement gathering, architecture design and documentation, task breakdown, POC, UAT, and training from staff to director level.",
          "Delivered up to 4 parallel projects on time across command centers, a One Stop Solution on 4 enterprise sites, and an on-premise AI surveillance platform for a wire manufacturer.",
          "Represented Caliana at DTI-CX 2025 in Hangzhou, China to introduce products and explore partner opportunities.",
          "Led ISO 9001 (Guardian) and ISO/IEC 27001 (Bureau Veritas) audits to 100% compliance, authoring SOPs and process documentation.",
        ],
      },
      {
        id: "caliana-mobile",
        role: "Mobile App Developer",
        company: "PT Data Nusantara Adhikarya (Caliana Indonesia)",
        period: "May 2020 – Jan 2024",
        highlights: [
          "Built and shipped 10+ mobile apps with Flutter, Dart, and GetX across Android and iOS, including public releases on Google Play and Apple App Store plus private/internal apps such as Caliana Clockwise, MyZetta, and Banggai Digital Service.",
          "Built mobile apps and Electron kiosk software for event and visitor management used in Jakarta and Surabaya.",
          "Specialized in external hardware integration: webcam, thermal sensor, badge printer, kiosk device, QR/barcode scanner, face recognition, and license plate recognition (LPR).",
          "Managed full store release lifecycle with 100% compliance, including government developer account registration.",
        ],
      },
      {
        id: "caliana-backend",
        role: "Backend Developer",
        company: "PT Data Nusantara Adhikarya (Caliana Indonesia)",
        period: "May 2020 – Jan 2024",
        concurrentNote: "Concurrent with Mobile App Developer",
        highlights: [
          "Built the backend for a virtual exchange platform integrating BigBlueButton across Jakarta universities, serving approximately 30,000+ concurrent users with attendance and scheduling dashboards.",
          "Contributed to the national Subsidi Tepat platform (Node.js, Fastify, Cloud SQL) and joined the launch task force (satgas) to monitor systems and train client leadership.",
          "Built backend services integrating payment gateways, PPOB, video conferencing, thermal sensors, badge printers, and external webcams.",
          "Applied data security practices, load testing, and PostgreSQL across multiple client deployments.",
        ],
      },
      {
        id: "sherlock-mobile",
        role: "Mobile App Developer",
        company: "PT Sherlock Swiss Internasional",
        period: "Apr 2018 – Apr 2020",
        highlights: [
          "Developed Flutter apps for Android and iOS with full release to Apple App Store and Google Play Store.",
          "Coordinated project tasks and maintained compliance with technical standards.",
          "Conducted project analysis and surfaced engineering design deficiencies early.",
        ],
      },
      {
        id: "sherlock-web",
        role: "Web App Developer",
        company: "PT Sherlock Swiss Internasional",
        period: "Jul 2017 – Mar 2018",
        highlights: [
          "Designed and built responsive web application UIs, translating designs into standard code.",
          "Performed interface performance testing and optimization.",
        ],
      },
    ],
    stackGroups: [
      {
        group: "Backend & Data",
        items: [
          "Node.js",
          "Fastify",
          "JavaScript",
          "PostgreSQL",
          "Cloud SQL",
          "MySQL",
          "MongoDB",
          "Redis",
          "Elasticsearch",
          "RabbitMQ",
        ],
      },
      {
        group: "Mobile & Hardware",
        items: [
          "Flutter",
          "Dart",
          "GetX",
          "Electron Kiosk",
          "App Store & Play Store",
          "Webcam & Thermal Sensor",
          "Badge Printer & Scanner",
          "Face Recognition & LPR",
        ],
      },
      {
        group: "Cloud & Quality",
        items: ["GCP", "Docker", "Microservices", "Load Testing", "Jira", "Git"],
      },
      {
        group: "Leadership & Delivery",
        items: [
          "12-person team leadership",
          "Solution architecture",
          "Stakeholder management",
          "POC, UAT & client training",
          "Risk management & reviews",
          "SOP authoring",
        ],
      },
    ],
    compliance: [
      {
        standard: "ISO 9001",
        auditor: "Guardian",
        scope: "Quality Management System — SOP authoring, review gates, and delivery process documentation.",
        status: "100% compliant",
      },
      {
        standard: "ISO/IEC 27001",
        auditor: "Bureau Veritas",
        scope: "Information Security Management System — audit preparation, controls, and risk/backup documentation.",
        status: "100% compliant",
      },
    ],
    education: {
      degree: "Bachelor of Technology (S.Kom)",
      institution: "STMIK Dharma Negara, Bandung",
      period: "2017 – 2022",
      gpa: "GPA 3.69 / 4.00",
    },
    certifications: [
      { name: "ISO/IEC 27001: Information Security Management System", issuer: "Bureau Veritas" },
      { name: "ISO 9001: Quality Management System", issuer: "Guardian" },
      { name: "PBA-X Mandala Chain Edition", issuer: "Polkadot Blockchain Academy", date: "Jul 2025" },
      { name: "DevCoach 150: ML Android / ML Kit", issuer: "Dicoding Indonesia", date: "May 2024" },
      { name: "The Future of AI in Business", issuer: "Caliana Indonesia", date: "Mar 2024" },
      { name: "Microsoft Technology Associate: HTML5", issuer: "Microsoft", date: "May 2017" },
    ],
    mobileApps: [
      {
        name: "Caliana Clockwise",
        platforms: "Android, iOS",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.caliana.clockwise",
          },
          {
            store: "appstore",
            url: "https://apps.apple.com/id/app/caliana-clockwise/id6446073722",
          },
        ],
      },
      {
        name: "Caliana Access Control System",
        platforms: "Android",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.caliana.door_access",
          },
        ],
      },
      {
        name: "Caliana Mini Kiosk",
        platforms: "Android",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.dna.caliana_device",
          },
        ],
      },
      {
        name: "Zetta / MyZetta",
        platforms: "Android, iOS",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.caliana.zetta",
          },
          {
            store: "appstore",
            url: "https://apps.apple.com/id/app/myzetta/id6740265889",
          },
        ],
      },
      {
        name: "Banggai Digital Service",
        platforms: "Android, iOS",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.caliana.digitalServiceBanggai",
          },
          {
            store: "appstore",
            url: "https://apps.apple.com/id/app/banggai-digital-service/id6754150070",
          },
        ],
      },
      {
        name: "Banggai Rapid Responder",
        platforms: "Android",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=id.caliana.rapidResponderBanggai",
          },
        ],
      },
      {
        name: "MyCaliana - Operator",
        platforms: "iOS",
        links: [
          {
            store: "appstore",
            url: "https://apps.apple.com/id/app/mycaliana-operator/id6472122433",
          },
        ],
      },
      {
        name: "Ampera Hub",
        platforms: "Android, iOS",
        context: "Command Center Palembang",
        links: [
          {
            store: "play",
            url: "https://play.google.com/store/apps/details?id=com.hallopalembang",
          },
          {
            store: "appstore",
            url: "https://apps.apple.com/mo/app/ampera-hub/id6745464056",
          },
        ],
      },
    ],
  },
  recommendations: recommendationsFromJson,
  copyrightYear: 2026,
};

export const portfolioData: PortfolioData = portfolioSchema.parse(rawPortfolioData);
