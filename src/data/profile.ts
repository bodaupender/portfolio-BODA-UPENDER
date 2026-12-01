// Single source of truth for all portfolio content.
// Every statement here reflects the candidate's real projects, learning and experience.
// Statuses are deliberately conservative: "Completed", "Implemented · verifying",
// "Active learning" and "Planned" are kept distinct throughout the site.

export const profile = {
  name: "Boda Upender",
  shortName: "UPENDER",
  role: "Entry-Level Cybersecurity Professional",
  roleShort: "Entry-level cybersecurity professional",
  education: "B.Tech, Metallurgical & Materials Engineering · NIT Srinagar (2026)",
  email: "bodaupender888@gmail.com",
  linkedin: "https://www.linkedin.com/in/boda-upender-4b108824b/",
  github: "https://github.com/bodaupender",
  sentinelwatchRepo: "https://github.com/bodaupender/SentinelWatch",
  ciscoRepo: "https://github.com/bodaupender/Cisco-Networking-Security-Labs",
  location: "Telangana, India",
  availability: "Open to entry-level SOC & security roles",
};

export const navLinks = [
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Investigations", href: "#investigations" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

export const toolStack = [
  "Splunk",
  "Sysmon",
  "Wireshark",
  "Windows Event Viewer",
  "Kali Linux",
  "Ubuntu",
  "VMware",
  "Cisco Packet Tracer",
  "Python",
  "FastAPI",
  "Flask",
  "React",
  "TypeScript",
  "SQLite",
];

export const stats = [
  { value: 4, suffix: "", label: "Projects documented in this portfolio" },
  { value: 5, suffix: "", label: "Cybersecurity courses & certifications" },
  { value: 6, suffix: "", label: "Enterprise VLANs in my Cisco simulation" },
];

export const aboutFacts = [
  { label: "Based in", value: "Telangana, India" },
  { label: "Degree", value: "B.Tech, NIT Srinagar · 2026" },
  { label: "Career focus", value: "SOC operations & Blue Team security" },
  { label: "Seeking", value: "Entry-level security roles" },
];

export const journey = [
  {
    phase: "01",
    title: "Networking foundations",
    description:
      "Started with Cisco's Networking Basics and Introduction to Cyber Security courses, building a working understanding of TCP/IP, HTTP, DNS and how traffic moves between hosts.",
    tags: ["TCP/IP", "DNS", "HTTP", "Cisco courses"],
  },
  {
    phase: "02",
    title: "Designing and configuring networks",
    description:
      "Moved from theory to practice in Cisco Packet Tracer: VLANs, access and trunk ports, inter-VLAN routing, DHCP and switching, culminating in a segmented enterprise topology.",
    tags: ["VLANs", "Routing", "Switching", "Packet Tracer"],
  },
  {
    phase: "03",
    title: "Network security hardening",
    description:
      "Applied switch-level controls: port security with sticky MACs, PortFast, BPDU Guard, Root Guard, native and management VLAN hardening, and unused-port shutdown. Studied DHCP Snooping and Dynamic ARP Inspection concepts.",
    tags: ["Port security", "STP guards", "Hardening"],
  },
  {
    phase: "04",
    title: "Operating systems and virtualisation",
    description:
      "Worked across Windows, Ubuntu and Kali Linux virtual machines in VMware, building the environment needed to observe attacks and defences side by side.",
    tags: ["Windows", "Ubuntu", "Kali Linux", "VMware"],
  },
  {
    phase: "05",
    title: "Monitoring and investigation",
    description:
      "Built monitoring skills with Windows Event Viewer and Sysmon, and began Splunk and Wireshark work on failed logons, brute-force patterns, suspicious PowerShell and network traffic. Completed Hack The Box SIEM Fundamentals.",
    tags: ["Event Viewer", "Sysmon", "Splunk (learning)", "Wireshark"],
  },
  {
    phase: "06",
    title: "Security internships",
    description:
      "Joined CyArt Tech LLP as a SOC Analyst Intern, testing an email header investigation tool against synthetic phishing and authentication scenarios. At Unified Mentor, worked as a Cybersecurity Intern on a Windows process and service monitoring agent.",
    tags: ["Email security", "Endpoint monitoring", "Testing"],
  },
  {
    phase: "07",
    title: "Engineering my own security tools",
    description:
      "Developed a Flask-based email investigation tool and am building SentinelWatch, an endpoint monitoring platform with a FastAPI backend and React/TypeScript dashboard, which is still in active development.",
    tags: ["Python", "FastAPI", "React", "TypeScript"],
  },
];

export type SkillLevel = "Practical" | "Familiar" | "Learning";

export const skillLevels: Record<SkillLevel, { description: string; tone: string }> = {
  Practical: {
    description: "Used hands-on in a lab, tool or project",
    tone: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  },
  Familiar: {
    description: "Understood conceptually, with limited hands-on use",
    tone: "bg-sky-400/10 text-sky-300 border-sky-400/20",
  },
  Learning: {
    description: "Currently being learned, not claimed as expertise",
    tone: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  },
};

export const skillCategories: { title: string; icon: "network" | "activity" | "mail" | "server" | "terminal" | "layers"; items: { name: string; level: SkillLevel }[] }[] = [
  {
    title: "Networking",
    icon: "network",
    items: [
      { name: "TCP/IP fundamentals", level: "Practical" },
      { name: "Cisco switching & routing", level: "Practical" },
      { name: "VLANs & segmentation", level: "Practical" },
      { name: "Inter-VLAN routing & DHCP", level: "Practical" },
      { name: "HTTP & DNS fundamentals", level: "Familiar" },
      { name: "Port security, STP guards", level: "Familiar" },
      { name: "DHCP Snooping & DAI concepts", level: "Familiar" },
    ],
  },
  {
    title: "Security operations",
    icon: "activity",
    items: [
      { name: "SOC fundamentals", level: "Familiar" },
      { name: "Security log analysis", level: "Practical" },
      { name: "Windows Event ID review", level: "Practical" },
      { name: "IOC analysis", level: "Practical" },
      { name: "Anomaly & alert interpretation", level: "Familiar" },
      { name: "Investigation workflows & technical reporting", level: "Practical" },
      { name: "SIEM correlation", level: "Learning" },
    ],
  },
  {
    title: "Email security",
    icon: "mail",
    items: [
      { name: "Email header analysis", level: "Practical" },
      { name: "SPF, DKIM & DMARC interpretation", level: "Practical" },
      { name: "Authentication alignment", level: "Practical" },
      { name: "Return-Path & Received header inspection", level: "Practical" },
      { name: "Relay reconstruction", level: "Practical" },
      { name: "Sender & Reply-To analysis, risk scoring", level: "Practical" },
    ],
  },
  {
    title: "Endpoint security",
    icon: "server",
    items: [
      { name: "Windows process monitoring", level: "Practical" },
      { name: "Parent-child process relationships", level: "Practical" },
      { name: "Service configuration analysis", level: "Practical" },
      { name: "Startup entry review", level: "Practical" },
      { name: "Suspicious indicator identification", level: "Practical" },
      { name: "Suspicious PowerShell activity", level: "Learning" },
      { name: "Malware behaviour analysis", level: "Learning" },
    ],
  },
  {
    title: "Tools & platforms",
    icon: "terminal",
    items: [
      { name: "Sysmon", level: "Practical" },
      { name: "Windows Event Viewer", level: "Practical" },
      { name: "Wireshark", level: "Practical" },
      { name: "Cisco Packet Tracer", level: "Practical" },
      { name: "Windows & VMware", level: "Practical" },
      { name: "Kali Linux & Ubuntu", level: "Familiar" },
      { name: "Splunk", level: "Learning" },
    ],
  },
  {
    title: "Development",
    icon: "layers",
    items: [
      { name: "Python", level: "Practical" },
      { name: "Flask & FastAPI", level: "Practical" },
      { name: "React & TypeScript", level: "Practical" },
      { name: "Vite", level: "Practical" },
      { name: "SQLAlchemy & SQLite", level: "Practical" },
      { name: "REST APIs & JSON analysis", level: "Practical" },
      { name: "Technical documentation", level: "Practical" },
    ],
  },
];

export type ProjectStatus = "Completed" | "Active development" | "Ongoing learning";

export const projects = [
  {
    id: "soc-home-lab",
    index: "01",
    title: "SOC Home Lab",
    kind: "Detection & investigation lab",
    status: "Ongoing learning" as ProjectStatus,
    summary:
      "A VMware-based lab with Windows and Linux virtual machines and a SIEM server, used to collect endpoint telemetry and practise investigating security events. It is where I build the day-to-day habits of a SOC analyst.",
    highlights: [
      "Windows Event Viewer and Sysmon telemetry as the source of endpoint evidence",
      "Splunk, currently being learned, as the SIEM for searching and correlating events",
      "Wireshark for reviewing network traffic and understanding protocol behaviour",
      "Every scenario is documented as a question, evidence, conclusion and open items",
    ],
    tags: ["VMware", "Windows Event Viewer", "Sysmon", "Splunk (learning)", "Wireshark", "Kali Linux"],
    repo: null as string | null,
  },
  {
    id: "sentinelwatch",
    index: "02",
    title: "SentinelWatch SOC Dashboard",
    kind: "Endpoint monitoring platform",
    status: "Active development" as ProjectStatus,
    summary:
      "An independently developed Windows endpoint monitoring platform. A Windows agent collects process, service, startup and event telemetry, a FastAPI backend evaluates detection rules and stores evidence, and a React/TypeScript dashboard supports alert triage.",
    highlights: [
      "Process telemetry with PID, PPID, command line, executable path, hashes and network connections",
      "Service monitoring and startup inventory: Run keys, scheduled tasks, startup folders and WMI subscriptions",
      "Detection rule evaluation with MITRE ATT&CK mapping and alerts linked to raw evidence",
      "Alert triage workflow (new → investigating → resolved), RBAC, audit logging and TOTP MFA",
      "Local, advisory AI-assisted investigation through Ollama, read-only by design",
    ],
    tags: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "SQLite"],
    repo: "https://github.com/bodaupender/SentinelWatch",
  },
  {
    id: "email-header",
    index: "03",
    title: "Email Header Investigation Tool",
    kind: "Email security utility",
    status: "Completed" as ProjectStatus,
    summary:
      "A Python and Flask application for examining email headers to surface suspicious sender characteristics, possible impersonation and authentication-related risk. Developed during my CyArt Tech LLP internship and tested against synthetic scenarios.",
    highlights: [
      "Examines From, To, Reply-To, Return-Path, Message-ID and Received headers",
      "Interprets SPF, DKIM and DMARC results and evaluates authentication alignment",
      "Reconstructs the relay path from Received headers and flags suspicious hops",
      "Calculates a risk score from sender and authentication indicators",
      "Tested with synthetic phishing, impersonation and authentication-failure scenarios, with expected outputs validated",
    ],
    tags: ["Python", "Flask", "SPF / DKIM / DMARC", "Phishing triage", "Regression testing"],
    repo: null as string | null,
  },
  {
    id: "cisco-labs",
    index: "04",
    title: "Cisco Networking & Security Labs",
    kind: "Packet Tracer lab series",
    status: "Completed" as ProjectStatus,
    summary:
      "My foundation for SOC work: a progression of Cisco Packet Tracer labs from basic enterprise networking to a segmented enterprise topology with switch-level security hardening. Understanding how networks are built is what lets me interpret the traffic and logs I investigate.",
    highlights: [
      "Basic enterprise network: switching, VLANs, access and trunk ports, IP addressing and troubleshooting",
      "Security hardening: port security, sticky MACs, PortFast, BPDU Guard, Root Guard and unused-port shutdown",
      "Enterprise topology with HR, IT, Finance, Sales, Servers and Management VLANs, inter-VLAN routing and DHCP",
      "Management and native VLAN design, plus DHCP Snooping and Dynamic ARP Inspection concepts",
    ],
    tags: ["Cisco Packet Tracer", "VLANs", "Inter-VLAN routing", "DHCP", "STP security", "Port security"],
    repo: "https://github.com/bodaupender/Cisco-Networking-Security-Labs",
  },
];

export const vlanSegments = [
  { id: 10, name: "HR", net: "192.168.10.0/24" },
  { id: 20, name: "IT", net: "192.168.20.0/24" },
  { id: 30, name: "Finance", net: "192.168.30.0/24" },
  { id: 40, name: "Sales", net: "192.168.40.0/24" },
  { id: 50, name: "Servers", net: "192.168.50.0/24" },
  { id: 99, name: "Management", net: "192.168.99.0/24" },
];

export type InvestigationStatus = "Completed" | "Implemented · verifying" | "Active learning" | "Planned";

export const investigationStatus: Record<InvestigationStatus, string> = {
  Completed: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  "Implemented · verifying": "bg-sky-400/10 text-sky-300 border-sky-400/20",
  "Active learning": "bg-amber-400/10 text-amber-300 border-amber-400/20",
  Planned: "bg-white/5 text-slate-300 border-white/10",
};

export const investigations: {
  title: string;
  status: InvestigationStatus;
  description: string;
  tools: string[];
  connection: string;
}[] = [
  {
    title: "Email header investigation",
    status: "Completed",
    description:
      "Reading raw headers to trace the sender, the relay path and the authentication results, then scoring the message's risk.",
    tools: ["Email Header Investigation Tool", "Received headers"],
    connection: "Email Header Investigation Tool",
  },
  {
    title: "Authentication failure analysis",
    status: "Completed",
    description:
      "Interpreting SPF, DKIM and DMARC outcomes and checking whether the authenticated domain aligns with the visible From address.",
    tools: ["SPF / DKIM / DMARC", "Synthetic test cases"],
    connection: "Email Header Investigation Tool",
  },
  {
    title: "Suspicious process identification",
    status: "Implemented · verifying",
    description:
      "Using process telemetry (PID, PPID, command line, path) to spot unusual parent-child relationships and executables running from unexpected locations.",
    tools: ["SentinelWatch process telemetry"],
    connection: "SentinelWatch",
  },
  {
    title: "Endpoint service configuration review",
    status: "Implemented · verifying",
    description:
      "Reviewing service state, start type, binary path and service account to find services that look misconfigured or out of place.",
    tools: ["SentinelWatch service monitoring", "Windows services"],
    connection: "SentinelWatch",
  },
  {
    title: "Startup entry analysis",
    status: "Completed",
    description:
      "Reviewing Run keys, scheduled tasks and startup folders for persistence-style entries during my Unified Mentor internship.",
    tools: ["Windows startup locations"],
    connection: "Unified Mentor internship",
  },
  {
    title: "Windows Event ID investigation",
    status: "Active learning",
    description:
      "Working through common Security and Sysmon event IDs in Event Viewer to understand what each event records and how events link together.",
    tools: ["Windows Event Viewer", "Sysmon"],
    connection: "SOC Home Lab",
  },
  {
    title: "Failed login & brute-force analysis",
    status: "Active learning",
    description:
      "Examining failed authentication events to tell a few mistyped passwords apart from a repeated, automated guessing pattern.",
    tools: ["Windows Event Viewer", "Splunk (learning)"],
    connection: "SOC Home Lab",
  },
  {
    title: "Suspicious PowerShell activity",
    status: "Active learning",
    description:
      "Reviewing PowerShell process and command-line evidence to understand what encoded or unusual commands look like in logs.",
    tools: ["Sysmon", "Windows Event Viewer"],
    connection: "SOC Home Lab",
  },
  {
    title: "Network traffic investigation",
    status: "Active learning",
    description:
      "Using Wireshark to read protocol conversations, DNS and HTTP traffic and to build intuition for what normal looks like.",
    tools: ["Wireshark"],
    connection: "SOC Home Lab",
  },
  {
    title: "Malware behaviour analysis",
    status: "Active learning",
    description:
      "Learning how to observe a sample's process, file and network behaviour safely inside an isolated virtual machine.",
    tools: ["VMware", "Sysmon"],
    connection: "SOC Home Lab",
  },
  {
    title: "Correlation searches in Splunk",
    status: "Planned",
    description:
      "Writing searches that join Windows event and Sysmon telemetry from the lab into a single investigation view.",
    tools: ["Splunk"],
    connection: "SOC Home Lab",
  },
];

export const experience = [
  {
    role: "SOC Analyst Intern",
    org: "CyArt Tech LLP",
    focus: "Email security & application testing",
    points: [
      "Worked on the Email Header Investigation Tool, examining how it parses headers and reports authentication results.",
      "Tested the application with synthetic phishing, impersonation and authentication-failure scenarios.",
      "Validated expected outputs against the tool's results and identified technical issues in its behaviour.",
      "Documented findings and recommended corrective actions and regression tests for the development team.",
    ],
  },
  {
    role: "Cybersecurity Intern",
    org: "Unified Mentor",
    focus: "Windows endpoint monitoring",
    points: [
      "Worked on a Windows Service and Process Monitoring Agent project.",
      "Reviewed process and service data for suspicious indicators.",
      "Analysed parent-child process relationships to understand how processes start and what launched them.",
      "Reviewed startup entries as part of Windows security investigation.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology, Metallurgical & Materials Engineering",
  institution: "National Institute of Technology Srinagar",
  year: "Completed 2026",
  cgpa: "CGPA 6.0 / 10",
  note: "Pursued cybersecurity alongside my engineering degree through self-directed labs, Cisco training and internships.",
};

export const certifications = [
  { title: "Introduction to Cyber Security", issuer: "Cisco", area: "Security fundamentals" },
  { title: "Networking Basics", issuer: "Cisco", area: "Networking" },
  { title: "Getting Started with Cisco Packet Tracer", issuer: "Cisco", area: "Network simulation" },
  { title: "SIEM Fundamentals", issuer: "Hack The Box", area: "Security monitoring" },
  { title: "Cyber Security Course", issuer: "Tech Mahindra", area: "Cybersecurity" },
];

export const targetRoles = [
  {
    title: "SOC Analyst L1",
    focus: "Alert review, log analysis and escalation with clear documentation.",
    icon: "activity" as const,
  },
  {
    title: "Junior Security Analyst",
    focus: "Email security, endpoint investigation and technical reporting.",
    icon: "search" as const,
  },
  {
    title: "Cybersecurity Intern",
    focus: "Hands-on learning on live security tooling with mentorship.",
    icon: "target" as const,
  },
  {
    title: "Security Operations Associate",
    focus: "Monitoring, triage and structured investigation workflows.",
    icon: "eye" as const,
  },
  {
    title: "Information Security Analyst",
    focus: "Network and endpoint security controls, risk checks and reporting.",
    icon: "shield" as const,
  },
  {
    title: "Junior Cybersecurity Engineer",
    focus: "Security tooling, automation in Python and monitoring solutions.",
    icon: "terminal" as const,
  },
];

export const approach = [
  {
    title: "Detect",
    description: "Start from telemetry: what happened, on which host, and which event or traffic shows it.",
  },
  {
    title: "Investigate",
    description: "Pivot across logs, processes, services and headers to establish the sequence and the scope.",
  },
  {
    title: "Assess",
    description: "Separate confirmed evidence from hypotheses and state the confidence level plainly.",
  },
  {
    title: "Document",
    description: "Write findings clearly enough that another analyst can follow the reasoning without a walkthrough.",
  },
  {
    title: "Improve",
    description: "Turn lessons into better searches, validation tests and checks for the next investigation.",
  },
];

export const faqs = [
  {
    q: "What roles are you looking for?",
    a: "Entry-level positions such as SOC Analyst L1, Junior Security Analyst, Cybersecurity Intern, Security Operations Associate, Information Security Analyst and Junior Cybersecurity Engineer.",
  },
  {
    q: "Is SentinelWatch production-ready?",
    a: "No. It is an actively developed platform. The backend, dashboard and agent are implemented, but runtime and production acceptance checks are still in progress, and it has not been validated across multiple endpoints. The repository documents its current status in detail.",
  },
  {
    q: "Do you have professional SOC experience?",
    a: "My professional experience is through internships: a SOC Analyst Intern role at CyArt Tech LLP and a Cybersecurity Intern role at Unified Mentor. My SOC skills are otherwise built through my home lab and projects, and I am transparent about which areas are still being learned.",
  },
  {
    q: "What is your Splunk experience?",
    a: "I am currently learning Splunk and am building searches against my home lab telemetry. I would describe it as early-stage learning, not advanced expertise.",
  },
  {
    q: "Where can I see your code?",
    a: "SentinelWatch and the Cisco Networking & Security Labs are public on GitHub. The Email Header Investigation Tool was developed during my internship and does not have a public repository, so I can walk through it on a call.",
  },
  {
    q: "Are you open to remote or hybrid work?",
    a: "I am based in Telangana, India, and am open to discussing remote, hybrid and on-site roles. Please reach out by email to discuss location and work authorisation directly.",
  },
];
