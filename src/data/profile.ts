export const profile = {
  name: "Hrushikesh Madhav Khandare",
  shortName: "Hrishi Khandare",
  location: "Dallas, TX",
  phone: "(469) 756-2625",
  email: "hrishikwork1@gmail.com",
  linkedin: "https://www.linkedin.com/in/-hrishi-k",
  headline:
    "Supply chain professional focused on planning, material flow, and supplier coordination.",
  summary:
    "MS Supply Chain Management at UT Dallas. 4+ years driving procurement, supply planning, and operations across multi-location environments. Authorized to work in the U.S. via OPT.",
  focus: ["Manufacturing", "Automotive", "Operations Planning"],
  education: [
    {
      degree: "Master of Science, Supply Chain Management",
      school: "University of Texas at Dallas",
      date: "Dec 2026",
      coursework: [
        "Operations Management",
        "Supply Chain Analytics",
        "Lean Six Sigma",
        "Logistics & Transportation Management",
      ],
    },
    {
      degree: "Bachelor of Computer Science",
      school: "University of Mumbai",
      date: "May 2021",
      coursework: [],
    },
  ],
  skills: {
    "Supply Chain Systems": [
      "Lean Six Sigma",
      "Risk Identification",
      "Simulation",
      "Replenishment Planning",
    ],
    Planning: [
      "Logistics & Transportation Optimization",
      "Budget Forecasting",
      "Inventory Planning",
      "Root Cause Analysis",
    ],
    Analytics: ["SQL", "Python", "Excel", "MS Azure", "Snowflake"],
  },
  experience: [
    {
      role: "Supply Chain Assistant",
      company: "Optimystix Entertainment India Pvt Ltd.",
      dates: "Jul 2021 – Sep 2024",
      highlights: [
        "Promoted from Production Associate after improving procurement coordination and inventory tracking across departments, enabling demand forecasting and supply planning with historical data.",
        "Owned end-to-end material flow, supplier coordination, and schedule alignment across concurrent operations using Excel-based tracking to monitor inventory, identify bottlenecks, and improve replenishment visibility.",
        "Planned production across 8+ departments and 4–6 concurrent operations, integrating procurement timelines and capacity plans — improving workflow efficiency by ~25%.",
        "Coordinated with 5–7 external suppliers, reducing costs through vendor negotiation and eliminating emergency purchases — ~7–9% cost savings with maintained material availability.",
        "Implemented load consolidation and supplier coordination processes, reducing inbound delays by 12% and ensuring continuous material flow.",
      ],
      metrics: [
        { value: "~25%", label: "Workflow efficiency" },
        { value: "7–9%", label: "Cost savings" },
        { value: "12%", label: "Fewer inbound delays" },
      ],
    },
    {
      role: "IT & Production Systems Intern",
      company: "Optimystix Entertainment India Pvt Ltd.",
      dates: "Jul 2020 – Jun 2021",
      highlights: [
        "Administered production hardware including computers and camera systems, minimizing downtime and keeping workflows uninterrupted.",
        "Configured network infrastructure and data systems — connectivity, media storage, and backups — to safeguard assets and improve accessibility across operations.",
      ],
      metrics: [],
    },
  ],
  projects: [
    {
      title: "Supermarket Management System",
      type: "Website project",
      description:
        "Multi-location inventory system with real-time stock visibility, automated updates, and demand signals for procurement and replenishment planning.",
    },
    {
      title: "Classroom RFID Attendance & Energy Management",
      type: "IoT system",
      description:
        "RFID-based system that automated attendance, captured real-time occupancy, and optimized energy use through dynamic lighting control.",
    },
    {
      title: "GE Aerospace Supply Chain Simulation",
      type: "Forage",
      description:
        "Analyzed supplier bids using total cost of ownership; modeled inventory and logistics to cut stockouts and holding costs.",
    },
    {
      title: "Siemens Operations Industrial Engineer Simulation",
      type: "Forage",
      description:
        "Simulated production workflows to spot bottlenecks; applied lean methods and capacity analysis to boost throughput and cut delays.",
    },
  ],
  leadership: [
    {
      title: "Treasurer",
      org: "MMM, UT Dallas",
      description:
        "Managed budget and guest coordination for cultural events engaging 250+ students.",
    },
    {
      title: "Logistics Co-ordinator",
      org: "Cultural Festival (Undergrad)",
      description:
        "End-to-end logistics for festivals engaging 1,500+ students; boosted participation by 20%. Oversaw vendors, material flow, and on-site operations.",
    },
    {
      title: "Emergency Operations Lead",
      org: "Optimystix — Madh Island shoot",
      description:
        "Led safe evacuation of crew and equipment during severe flooding (Jul 2023) — zero incidents, operational continuity maintained.",
    },
  ],
} as const;
