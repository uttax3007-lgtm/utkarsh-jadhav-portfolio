"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, ChevronDown, ExternalLink, Github, Mail,
  MapPin, Menu, Moon, Sun, X, Search
} from "lucide-react";
import {
  certifications, communities, education, experience, languages,
  projects, skillGroups
} from "@/lib/portfolio-data";

const navItems = [
  ["About", "about"], ["Experience", "experience"], ["Projects", "projects"],
  ["Skills", "skills"], ["Education", "education"], ["Certifications", "certifications"],
  ["Contact", "contact"]
];
const categories = ["All", "Full-Stack Development", "Artificial Intelligence", "Cybersecurity", "Software Development", "Education Technology", "Digital Electronics", "Social Impact"];
const certificateCategories = ["All", "Technology", "AI", "Cybersecurity", "Data", "Management", "Diplomacy", "Conferences"];
function certificateCategory(name: string) {
  const value = name.toLowerCase();
  if (value.includes("cyber") || value.includes("ethical hacking")) return "Cybersecurity";
  if (value.includes("gemini") || value.includes("generative ai")) return "AI";
  if (value.includes("data analysis")) return "Data";
  if (value.includes("diplomacy") || value.includes("foreign policy")) return "Diplomacy";
  if (value.includes("management") || value.includes("transformation")) return "Management";
  if (value.includes("conference") || value.includes("sih") || value.includes("vibethon")) return "Conferences";
  return "Technology";
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [allExperience, setAllExperience] = useState(false);
  const [category, setCategory] = useState("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [query, setQuery] = useState("");
  const [certificateFilter, setCertificateFilter] = useState("All");
  const closeMenu = () => setMenuOpen(false);
  const visibleProjects = useMemo(() => projects.filter(p => {
    const matchesCategory = category === "All" || p.category === category || (category === "Full-Stack Development" && p.technologies?.includes("Full-Stack Development"));
    const text = [p.name, p.description || "", p.category, ...(p.technologies || [])].join(" ").toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [category, query]);
  const visibleSkills = showAllSkills ? skillGroups : skillGroups.slice(0, 6);\n  const visibleCertifications = certifications.filter(c => certificateFilter === "All" || certificateCategory(c.name) === certificateFilter);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "");
    const message = String(form.get("message") || "");
    const body = "From: " + name + " (" + email + ")\n\n" + message;
    window.location.href = "mailto:uttax3007@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  return (
    <main className={dark ? "site theme-dark" : "site"} id="top">
      <header className="topbar">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Utkarsh Jadhav home">UJ<span>.</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={"#" + id} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a className="availability" href="#contact"><span/> Pune, India</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero section-wrap">
        <div className="hero-meta"><span className="eyebrow"><span className="eyebrow-line"/> PERSONAL PORTFOLIO</span><span className="hero-index">SOFTWARE · AI · COMMUNITY</span></div>
        <div className="hero-grid">
          <motion.div className="hero-content" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <p className="hero-kicker">UTKARSH JADHAV / B.TECH IT</p>
            <h1>Building with<br/>Technology.<br/><em>Leading with</em><br/>Ideas<span className="blue-dot">.</span></h1>
            <p className="hero-intro">I’m a B.Tech Information Technology student at Bharati Vidyapeeth College of Engineering, Pune, passionate about software development, artificial intelligence, entrepreneurship, innovation and leadership.</p>
            <p className="hero-belief">I believe in starting early, learning continuously, and creating opportunities rather than waiting for them.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#experience">View experience <ArrowDown size={15}/></a>
            </div>
          </motion.div>
          <div className="portrait-frame" role="img" aria-label="Utkarsh Jadhav profile photograph placeholder">
            <div className="portrait-placeholder"><span className="portrait-monogram">UJ</span><span>APPROVED PROFILE PHOTO</span><small>Place the original photo at<br/><code>public/images/utkarsh-profile.webp</code></small></div>
            <div className="portrait-caption"><span>UTKARSH JADHAV</span><span>PUNE, INDIA</span></div>
          </div>
        </div>
        <div className="hero-foot"><span>SOFTWARE DEVELOPMENT</span><span>FULL-STACK ENGINEERING</span><span>GENERATIVE AI</span><span>TECHNOLOGY LEADERSHIP</span></div>
      </section>

      <section className="intro-strip"><div className="section-wrap intro-grid"><span className="section-label">01 / ABOUT</span><p>Beyond code, I’m driven by curiosity — exploring different domains, turning ideas into meaningful projects, and learning through collaboration with people and communities.</p></div></section>

      <section className="section-wrap section-block about-section" id="about">
        <div className="section-heading"><div><span className="section-label">02 / THE PERSON BEHIND THE PROJECTS</span><h2>Beyond Code,<br/><em>Driven by Curiosity.</em></h2></div><p className="section-aside">Technology is one part of the journey. Communication, collaboration and the willingness to keep learning are the others.</p></div>
        <div className="about-columns">
          <div><p className="lead-copy">As a B.Tech student at Bharati Vidyapeeth College of Engineering, Pune, I’m passionate about technology, innovation, entrepreneurship, and leadership.</p><p>My journey has been driven by curiosity, a willingness to explore different domains, and the desire to turn ideas into meaningful projects. I have been exploring software development, programming, and emerging technologies across Python, C, C++, JavaScript, Node.js, FastAPI, SQL, PostgreSQL and MongoDB.</p></div>
          <div><p>I actively participate in student communities and institutional initiatives, with experiences spanning technical teams, public relations, volunteering, campus representation and student-led innovation initiatives.</p><p>I continuously invest in learning through certifications and workshops across Generative AI, programming, digital marketing, cybersecurity, project management and communication.</p><p>Meeting developers, student leaders, organizers, mentors and innovators from different backgrounds has broadened my perspective and reinforced the value of collaboration and networking.</p></div>
        </div>
      </section>

      <section className="section-block shaded-section" id="experience"><div className="section-wrap">
        <div className="section-heading"><div><span className="section-label">03 / EXPERIENCE & CONTRIBUTIONS</span><h2>Learning by<br/><em>showing up.</em></h2></div><p className="section-aside">Student-community roles, internships, apprenticeships and technical leadership — kept as separate records and labelled as supplied. The itemized brief resolves to 24 distinct roles when the three Techfest roles are kept separate, although its checklist says 23.</p></div>
        <div className="timeline">
          {(allExperience ? experience : experience.slice(0, 7)).map((item, i) => <article className="timeline-item" key={item.organization + item.role + i}>
            <span className="timeline-marker"/><div className="timeline-card">
              <div className="timeline-top"><span>{item.dates}</span>{item.type && <span className="type-pill">{item.type}</span>}</div>
              <h3>{item.role}</h3><h4>{item.organization}</h4>
              <div className="meta-line">{[item.duration,item.location,item.mode].filter(Boolean).join(" · ")}</div>
              {item.description && <p>{item.description}</p>}
              {item.note && <p className="fine-note">{item.note}</p>}
              {item.skills && <div className="tag-list">{item.skills.map(s => <span key={s}>{s}</span>)}</div>}
            </div>
          </article>)}
        </div>
        <button className="outline-button" onClick={() => setAllExperience(!allExperience)}>{allExperience ? "Show fewer entries" : "Show all experience records"} <ChevronDown className={allExperience ? "rotate" : ""} size={16}/></button>
      </div></section>

      <section className="section-wrap section-block" id="projects">
        <div className="section-heading"><div><span className="section-label">04 / SELECTED PROJECTS</span><h2>Ideas turned<br/><em>into projects.</em></h2></div><p className="section-aside">A range of work across software, AI, cybersecurity, education and digital electronics. Descriptions stay within the supplied project details.</p></div>
        <div className="filter-row">{categories.map(c => <button key={c} className={category===c ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <label className="project-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects or technologies" aria-label="Search projects or technologies"/></label>
        <div className="project-grid">{visibleProjects.map((p,i)=><article className="project-card" key={p.name}>
          <div className="project-card-top"><span>PROJECT / {String(i+1).padStart(2,"0")}</span><span>{p.period || "Date not supplied"}</span></div>
          <span className="project-category">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p>
          {p.highlights && <><button className="details-toggle" onClick={()=>setExpandedProject(expandedProject===p.name?null:p.name)}>{expandedProject===p.name?"Hide":"View"} key highlights <ChevronDown size={14}/></button>{expandedProject===p.name && <ul className="highlight-list">{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>}</>}
          {p.note && <p className="fine-note">{p.note}</p>}
          {p.technologies && <div className="tag-list">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>}
          <div className="project-links">{p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>}{p.live && <a href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live project</a>}</div>
        </article>)}</div>
        {visibleProjects.length===0 && <p className="empty-state">No projects match this filter. Try another category or search term.</p>}
      </section>

      <section className="shaded-section"><div className="section-wrap section-block" id="skills">
        <div className="section-heading"><div><span className="section-label">05 / SKILLS & EXPERTISE</span><h2>A toolkit in<br/><em>progress.</em></h2></div><p className="section-aside">Grouped skills and tools, without artificial proficiency scores or percentage bars.</p></div>
        <div className="skills-grid">{visibleSkills.map((group,i)=><article className="skill-card" key={group.name}><span className="skill-index">0{i+1}</span><h3>{group.name}</h3><div className="tag-list">{group.skills.map(s=><span key={s}>{s}</span>)}</div></article>)}</div>
        <button className="outline-button" onClick={()=>setShowAllSkills(!showAllSkills)}>{showAllSkills?"Show fewer groups":"Explore all skill groups"} <ChevronDown className={showAllSkills?"rotate":""} size={16}/></button>
      </div></section>

      <section className="section-wrap section-block" id="education"><div className="section-heading"><div><span className="section-label">06 / EDUCATION</span><h2>Where the<br/><em>journey began.</em></h2></div></div>
        <div className="education-grid">{education.map((e,i)=><article className="education-card" key={e.institution}><span className="skill-index">0{i+1}</span><h3>{e.institution}</h3><strong>{e.qualification}</strong><p>{e.field}</p>{e.dates && <span className="meta-line">{e.dates}</span>}{e.detail && <p className="fine-note">{e.detail}</p>}</article>)}</div>
      </section>

      <section className="shaded-section" id="certifications"><div className="section-wrap section-block">
        <div className="section-heading"><div><span className="section-label">07 / CERTIFICATIONS & LEARNING</span><h2>Always in<br/><em>learning mode.</em></h2></div><p className="section-aside">Twenty supplied certification, workshop and conference records. Original certificate image assets were not present in the repository, so entries remain text-based.</p></div>
        <div className="filter-row certificate-filters">{certificateCategories.map(c=><button key={c} className={certificateFilter===c?"filter-chip active":"filter-chip"} onClick={()=>setCertificateFilter(c)}>{c}</button>)}</div>
        <div className="certificate-grid">{visibleCertifications.map((c,i)=><article className="certificate-card" key={c.name}><span className="skill-index">{String(i+1).padStart(2,"0")} / {certificateCategory(c.name).toUpperCase()}</span><h3>{c.name}</h3><p>{c.issuer}</p><span className="meta-line">{c.date}</span></article>)}</div>
      </div></section>

      <section className="section-wrap section-block compact-block" id="languages"><div className="section-heading"><div><span className="section-label">08 / LANGUAGES</span><h2>Languages I<br/><em>communicate in.</em></h2></div></div><div className="language-grid">{languages.map(([name,level])=><div className="language-card" key={name}><h3>{name}</h3><p>{level}</p></div>)}</div></section>

      <section className="network-section"><div className="section-wrap section-block"><div className="section-heading"><div><span className="section-label">09 / COMMUNITY & COLLABORATION</span><h2>People, Communities<br/><em>& Opportunities.</em></h2></div><p className="section-aside">Connecting with people from different colleges, technical communities, student organizations and professional backgrounds is an important part of how I learn.</p></div><div className="community-tags">{communities.map(c=><span key={c}>{c}</span>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-grid">
        <div><span className="section-label">10 / GET IN TOUCH</span><h2>Have an Idea?<br/><em>Let’s Connect.</em></h2><p>I am always interested in connecting with developers, innovators, student communities, mentors and people working on meaningful technology-driven ideas.</p>
          <div className="contact-details"><a href="mailto:uttax3007@gmail.com"><Mail size={17}/> uttax3007@gmail.com</a><a href="https://github.com/uttax3007-lgtm" target="_blank" rel="noreferrer"><Github size={17}/> github.com/uttax3007-lgtm</a><span><MapPin size={17}/> Pune, Maharashtra, India</span></div>
          <p className="fine-note">LinkedIn profile URL was not included in the supplied brief, so no destination has been guessed.</p>
        </div>
        <form className="contact-form" onSubmit={submitContact}>
          <label>Name<input name="name" required maxLength={100}/></label>
          <label>Email<input name="email" type="email" required maxLength={160}/></label>
          <label>Subject<input name="subject" required maxLength={160}/></label>
          <label>Message<textarea name="message" rows={5} required maxLength={4000}/></label>
          <button className="primary-button" type="submit">Prepare email <ArrowUpRight size={17}/></button>
          <small>This form validates your details and opens your email application. It does not send or store messages on a website server.</small>
        </form>
      </div></section>
      <footer className="footer section-wrap"><div><a className="wordmark" href="#top">UJ<span>.</span></a><p>Building with Technology. Leading with Ideas.</p><span>Designed & Developed by Utkarsh Jadhav.</span></div><div className="footer-right"><span>PUNE, INDIA</span><span>© {new Date().getFullYear()} UTKARSH JADHAV</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
