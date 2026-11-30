export type ExperienceItem = {
  organization: string;
  role: string;
  type?: string;
  dates: string;
  duration?: string;
  location?: string;
  mode?: string;
  description?: string;
  skills?: string[];
  note?: string;
};

export const experience: ExperienceItem[] = [
  { organization: "GFG Campus Body BV(DU)COEP", role: "Technical Team", type: "Full-time", dates: "October 2026 – Present", duration: "2 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["C++", "Public Relations", "4 additional skills not individually specified"] },
  { organization: "ITSA BVDUCOE", role: "Technical Volunteer", type: "Full-time", dates: "October 2026 – Present", duration: "2 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["SQL", "C++", "9 additional skills not individually specified"] },
  { organization: "Google Developer Group – Bharati Vidyapeeth's College of Engineering (GDG BVP)", role: "Technical Altruistic", type: "Full-time", dates: "October 2026 – Present", duration: "2 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["C++", "DevOps", "5 additional skills not individually specified"] },
  { organization: "IEEE Computational Intelligence Society", role: "Technical Services", type: "Full-time", dates: "September 2026 – Present", duration: "3 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["Public Relations", "Technical Leadership", "1 additional skill not individually specified"] },
  { organization: "EvoCopilot Student Chapter BV(DU)COEP", role: "Technical, Public Relations", type: "Full-time", dates: "September 2026 – Present", duration: "3 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["SQL", "C++", "10 additional skills not individually specified"] },
  { organization: "ACM – Association for Computing Machinery BV(DU) COEP", role: "Public Relations", type: "Full-time", dates: "August 2026 – Present", duration: "4 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["Public Relations", "Public Affairs", "1 additional skill not individually specified"] },
  { organization: "Institution's Innovation Council (IIC-BVCOE)", role: "Technical Volunteer", type: "Full-time", dates: "August 2026 – Present", duration: "4 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site", skills: ["Analytics", "CLI", "4 additional skills not individually specified"] },
  { organization: "Crack The Clock", role: "Team Lead", type: "Full-time", dates: "October 2026", duration: "1 month (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site" },
  { organization: "Smart India Hackathon", role: "Team Lead", type: "Full-time", dates: "September 2026 – October 2026", duration: "2 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site" },
  { organization: "Eureka", role: "Team Lead", type: "Full-time", dates: "August 2026", duration: "1 month (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site" },
  { organization: "Techfest, IIT Bombay", role: "Campus Ambassador", dates: "September 2026 – October 2026", duration: "2 months (as supplied)", location: "Maharashtra, India", description: "Intern at IIT Bombay Techfest CA program.", skills: ["Node.js"] },
  { organization: "Techfest, IIT Bombay", role: "Campus Ambassador", type: "Internship", dates: "February 2025 – July 2026", duration: "1 year 6 months (as supplied)", location: "India", note: "Separate role under the same organization as the Web Development Intern entry." },
  { organization: "Techfest, IIT Bombay", role: "Web Development Intern", type: "Internship", dates: "September 2025 – December 2025", duration: "4 months (as supplied)", location: "Maharashtra, India", note: "Separate role under the same organization as the Campus Ambassador entry." },
  { organization: "IIT Bombay", role: "Campus Ambassador", type: "Internship", dates: "September 2025 – December 2025", duration: "4 months (as supplied)", location: "Mumbai, Maharashtra, India", mode: "On-site", description: "Campus ambassador IIT B.", note: "Proud to secure rank under 2000.", skills: ["CLI"] },
  { organization: "Indian Institute of Technology Delhi", role: "College Ambassador", type: "Internship", dates: "January 2025 – May 2025", duration: "5 months (as supplied)", location: "India", mode: "Hybrid", description: "Represented and promoted academic, technical, and student-driven initiatives through event promotion, student outreach, and coordination between organizing teams and the student community. The supplied description also references earlier campus ambassador work at IIT Bombay; that reference is retained as description context, not merged as a role.", skills: ["Communication", "Strategic Communications"], note: "The supplied position title is College Ambassador." },
  { organization: "Istanbul University Model United Nations Club", role: "Public Relations Consultant", type: "Apprenticeship", dates: "September 2026", duration: "1 month (as supplied)", location: "Delhi, India", mode: "On-site", note: "Associated item supplied: Law Enforcement Conference thumbnail." },
  { organization: "Malaysian National Model United Nations", role: "UN General Conference", type: "Apprenticeship", dates: "August 2026", duration: "1 month (as supplied)", location: "Pune District, Maharashtra, India", mode: "Remote", note: "Associated item supplied: Law Enforcement Consultant thumbnail." },
  { organization: "United Nations", role: "Public Relations Coordinator", type: "Apprenticeship", dates: "June 2026", duration: "1 month (as supplied)", location: "India", mode: "On-site", note: "Associated item supplied: Best Delegate at General Assembly, Delhi, UN thumbnail. The supplied description fragment is not treated as a separate verified achievement." },
  { organization: "Model United Nations at the University of Washington", role: "Public Relations Representative", type: "Apprenticeship", dates: "April 2026", duration: "1 month (as supplied)", location: "Delhi, India", mode: "On-site", note: "Associated item supplied: Indian law enforcement representative at UN General Conference, Delhi, India." },
  { organization: "AI for Good", role: "Team Lead", type: "Apprenticeship", dates: "January 2026 – April 2026", duration: "4 months (as supplied)", location: "New Delhi, Delhi, India", mode: "On-site" },
  { organization: "Google", role: "Frontend Developer", type: "Internship", dates: "June 2026 – September 2026", duration: "4 months (as supplied)", location: "Bengaluru, Karnataka, India", mode: "Remote", note: "Organization and position are displayed as supplied; no team, department, or program is inferred." },
  { organization: "Dynamite Webtech", role: "Frontend Development Intern", type: "Internship", dates: "May 2026 – September 2026", duration: "5 months (as supplied)", location: "India", mode: "Remote", note: "Associated item supplied: frontend development intern at Dynamite Web Technology Pvt Ltd." },
  { organization: "Army Public School (APS) – Innovation & Development Society", role: "Technical Lead", type: "Part-time", dates: "April 2024 – January 2025", duration: "10 months (as supplied)", location: "Pune/Pimpri-Chinchwad Area", mode: "On-site" },
  { organization: "Innovate For Impact", role: "Technical Lead", type: "Apprenticeship", dates: "March 2024 – July 2024", duration: "5 months (as supplied)", location: "Pune City, Maharashtra, India", mode: "On-site" }
];

export type ProjectItem = {
  name: string;
  category: string;
  period?: string;
  description?: string;
  technologies?: string[];
  highlights?: string[];
  github?: string;
  live?: string;
  note?: string;
};

const gh = "https://github.com/uttax3007-lgtm";
export const projects: ProjectItem[] = [
  { name: "MediSense AI", category: "Artificial Intelligence", period: "June 2026 – Present", description: "A smart healthcare solution designed to make medical insights more accessible, efficient, and data-driven. It explores AI/ML analysis of healthcare-related data to support decision-making.", technologies: ["Full-Stack Development", "FastAPI"], highlights: ["AI-driven medical data analysis", "Health insights and predictions", "Accessible, user-focused approach"], note: "Not clinically validated and not presented as a medical diagnostic tool." },
  { name: "BloodConnect", category: "Social Impact", period: "November 2026", description: "A web-based platform aimed at simplifying blood donor discovery and connecting people in need of blood with potential donors. Users can search by blood group and location, register as donors, and create or view blood requests.", technologies: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas"], github: gh + "/Blood-connect", live: "https://bloodconnect-utkarsh-7295.vercel.app", note: "Under active development; further improvements and features are planned." },
  { name: "Employee Management System", category: "Software Development", period: "November 2026", description: "A software development project.", technologies: ["C"] },
  { name: "PROXY – PRODIGY (CLI)", category: "Software Development", period: "November 2026", description: "A command-line/software development project.", technologies: ["C++", "C Level Management", "Kernel", "Distributed Control System (DCS)"] },
  { name: "PhishingGuard", category: "Cybersecurity", period: "November 2026", description: "A project designed to analyze URLs and help identify potentially malicious or suspicious links before users interact with them.", technologies: ["Python", "Flask", "WhoIs", "Scikit-Learn", "Cyber Threat Intelligence", "Classification", "Security Testing"], highlights: ["URL pattern analysis", "Suspicious-link awareness", "Safer browsing education"], note: "Does not claim perfect detection or guaranteed security." },
  { name: "WhatsApp OTP Bypasser", category: "Cybersecurity", period: "September 2026 – November 2026", description: "An educational cybersecurity and security-testing project.", technologies: ["Python", "Security Testing", "HTTP", "API Testing", "Rate Limiting", "Automation"], note: "Educational purpose only. No operational guidance for bypassing authentication or accessing third-party accounts is provided." },
  { name: "AI Report Card Generator", category: "Artificial Intelligence", period: "April 2026 – June 2026", description: "A Python project that automates analysis of student performance and generates structured, understandable report cards.", technologies: ["Python", "Ubuntu", "Matplotlib", "Machine Learning"], highlights: ["Student performance analysis", "AI-assisted insights", "Report card generation", "Subject-wise summaries and feedback"], github: gh + "/Ai-report-card-generator" },
  { name: "Bank Management System – BankCore", category: "Software Development", description: "A programming and software-engineering project focused on core banking-system concepts.", technologies: ["C++", "Algorithms", "Data Structures", "OOP", "STL", "DCS", "Secure Authentication"], github: gh + "/BankCore", note: "No banking integrations or real financial transaction functionality are claimed." },
  { name: "BhoomiSetu AI", category: "Artificial Intelligence", description: "A Smart India Hackathon project concept for modernizing land-record management and property-ownership workflows through a digital platform with unique identifiers for land parcels and users.", technologies: ["Full-Stack Development", "Digital Identity", "Document Verification", "Property Management"], highlights: ["Unique land and user UIDs", "Digital land records", "Ownership-transfer workflows", "Document verification", "Centralized record management"], note: "No official government integration is claimed." },
  { name: "BVP Buddy", category: "Education Technology", description: "A student-focused web-development project.", technologies: ["HTML5", "Frontend Development", "API Development", "Netlify", "Web Development"], github: gh + "/Bvp-Buddy" },
  { name: "Code Helper", category: "Software Development", description: "A web-development project.", technologies: ["HTML5", "CSS", "JavaScript", "Netlify", "User Interface Design"] },
  { name: "Study Together", category: "Education Technology", period: "Project period not supplied", description: "A collaborative learning platform designed to support students with structured resources, study materials, and planning tools.", technologies: ["Front-End Development", "HTML5", "Educational Content Structuring", "UX Design"], highlights: ["Class notes", "JEE Main PYQs 2015–2025", "One-shot revision modules", "Curated study plans", "Physics, Mathematics and Chemistry resources", "Class 11 and Class 12 learning resources"], live: "https://study-tog.netlify.app/" },
  { name: "Logic Gates Simulator with Binary Analysis", category: "Digital Electronics", description: "An interactive simulator demonstrating fundamental digital logic gates and binary evaluation.", technologies: ["Digital Electronics", "Programming", "Boolean Algebra"], highlights: ["AND, OR, NOT, NAND, NOR, XOR and XNOR", "Truth-table generation", "Real-time logical-expression evaluation", "Gate-behaviour visualization"] },
  { name: "Password Strength Analyzer", category: "Cybersecurity", description: "A Python-based reusable package that evaluates password strength and promotes better password hygiene.", technologies: ["Python", "PyPI", "Cybersecurity", "Package Development", "Input Validation"], highlights: ["Length validation", "Character-diversity checks", "Number and special-character checks", "Strength classification"], note: "The supplied install command uses TestPyPI: pip install -i https://test.pypi.org/simple/ simple-password-checker==1.0.0" }
];

export const education = [
  { institution: "Bharati Vidyapeeth", qualification: "Bachelor of Technology", field: "Information Technology", dates: "July 2026 – July 2030", detail: "Bharati Vidyapeeth College of Engineering, Pune" },
  { institution: "Army Public School (APS)", qualification: "Class 10th", field: "Grade: A" },
  { institution: "SPG SCHOOLS PRIVATE LIMITED", qualification: "Education record", field: "Python (Programming Language), Command Prompt, and 1 additional skill not specified", detail: "No grade, year, board, or qualification was supplied." }
];

export const certifications = [
  ["Digital Transformation", "Coursera", "November 2026"],
  ["Power & Foreign Policy in IR", "Coursera", "November 2026"],
  ["Gemini University Certification for Student", "Google", "January 2026"],
  ["Cyber Security & Ethical Hacking Workshop", "TTU Security PVT LTD", "January 2026"],
  ["C++ Development on Distributed Systems", "W3Schools", "Date not supplied"],
  ["Data Analysis (Excel, Power BI, SQL, Python, CSV)", "Microsoft Azure", "Date not supplied"],
  ["Digital Marketing by Google", "Google", "Date not supplied"],
  ["Digital Marketing Master Certificate", "Issuer not supplied", "Date not supplied"],
  ["Diplomacy & Public Relations", "Alison", "Date not supplied"],
  ["Frontend Development (Web)", "Simplii Learn", "Date not supplied"],
  ["Generative AI by Microsoft Azure", "Microsoft Azure", "Date not supplied"],
  ["IEEE CIS MIT ADT Conference", "Issuer not supplied", "Date not supplied"],
  ["IEEE CIS VIT Conference", "Issuer not supplied", "Date not supplied"],
  ["Internal SIH", "BVP COE Pune", "Date not supplied"],
  ["JavaScript Development", "Alison", "Date not supplied"],
  ["Project Management", "Google Skill Upgrade", "Date not supplied"],
  ["Python", "Google", "Date not supplied"],
  ["Team Management", "Accenture", "Date not supplied"],
  ["Fundamentals of Arduino", "Alison", "Date not supplied"],
  ["Vibethon", "Bharati Vidyapeeth College of Engineering, Pune", "Date not supplied"]
].map(([name, issuer, date]) => ({ name, issuer, date }));

export const skillGroups = [
  { name: "Programming languages", skills: ["Python", "C", "C++", "JavaScript"] },
  { name: "Frontend development", skills: ["HTML5", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Front-End Development", "User Interface Design", "Frontend Development"] },
  { name: "Backend and APIs", skills: ["Node.js", "FastAPI", "Flask", "API Development", "Back-End Web Development", "Web Applications", "HTTP", "API Testing"] },
  { name: "Databases and data", skills: ["SQL", "PostgreSQL", "MongoDB", "Redis", "Data Analysis", "Matplotlib", "Scikit-Learn", "CSV", "Excel", "Power BI"] },
  { name: "AI and machine learning", skills: ["Generative AI", "Machine Learning", "AI-assisted analysis", "Classification", "Intelligence Recognition"] },
  { name: "Cybersecurity", skills: ["Cybersecurity", "Ethical Hacking", "Security Testing", "Cyber Threat Intelligence (CTI)", "WhoIs", "Prompt Injection", "Secure Authentication", "Rate Limiting", "Automation"] },
  { name: "Systems and tools", skills: ["Ubuntu", "Kali Linux", "Command Prompt", "CLI", "Kernel", "Git / Version Control", "Netlify", "Vercel", "Render", "Firebase", "Postman API", "Google Sheets", "Microsoft Office", "Microsoft Word", "Microsoft Excel"] },
  { name: "Computer science fundamentals", skills: ["Algorithms", "Data Structures", "Object-Oriented Programming", "Standard Template Library (STL)", "C Level Management", "Distributed Control System (DCS)", "Production Handling"] },
  { name: "Leadership and management", skills: ["Leadership", "Team Management", "Technical Leadership", "Team Coordination", "Strategy", "Project Management", "Analytics", "Project Coordination"] },
  { name: "Communication and professional", skills: ["Public Relations", "Public Affairs", "Communication", "Strategic Communications", "Public Diplomacy", "Diplomacy", "Networking", "IT Integration", "IT Consulting"] },
  { name: "Other industry knowledge", skills: ["Engineering", "Environmental Engineering", "Information Technology", "Software as a Service (SaaS)", "Web 2.0", "Open-Source Software", "Classification", "Data Analysis"] }
];

export const languages = [
  ["Awadhi", "Elementary proficiency"],
  ["English", "Professional working proficiency"],
  ["Hindi", "Professional working proficiency"],
  ["Marathi", "Elementary proficiency"]
];

export const communities = [
  "Bharati Vidyapeeth College of Engineering",
  "GFG Campus Body",
  "ITSA BV(DU)COEP",
  "GDG BVP",
  "IEEE Computational Intelligence Society",
  "ACM BV(DU)COEP",
  "EvoCopilot Student Chapter",
  "Institution's Innovation Council",
  "Techfest, IIT Bombay",
  "IIT Delhi",
  "Model United Nations communities",
  "AI for Good",
  "Innovate For Impact"
];
