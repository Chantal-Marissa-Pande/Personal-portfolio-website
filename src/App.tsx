import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Download, Github, Linkedin, Mail, MapPin, Phone, Code2, Lightbulb, Target, Users, BookOpen, Sparkles, Database, GitBranch, Braces, Layers, Globe, Search, PenTool, Rocket, ChartNoAxesCombined, BriefcaseBusiness, GraduationCap, Menu, X, ShieldCheck, Sprout, MessageCircle } from 'lucide-react';
import './portfolio.css';
const github = 'https://github.com/Chantal-Marissa-Pande';
const smartEntryDemoUrl = 'https://smartentry-web.onrender.com/';
const otakuDemoUrl = 'https://otaku254.vercel.app/';
const demoLogins = new Map([
  [smartEntryDemoUrl, { email: 'reception@acme-holdings.example.com', password: 'SmartEntry123!' }],
  [otakuDemoUrl, { email: 'otaku254-demo@example.com', password: 'P@ssword123' }],
]);
const projects = [
{ name:'SmartEntry', category:'VISITOR & SECURITY MANAGEMENT', description:'Making organizational access simpler with visitor tracking, incident reporting, analytics, and secure role-based workflows.', stack:['Django REST','JavaScript','PostgreSQL'], repo:'SmartEntry', demoUrl:import.meta.env.VITE_SMARTENTRY_DEMO_URL?.trim() || smartEntryDemoUrl, icon:ShieldCheck, color:'peach' },
{ name:'Otaku254', category:'AI-POWERED COMMUNITY', description:'A home for pop culture. Community content, personalized profiles, and conversational discovery with an integrated AI chatbot.', stack:['React','TypeScript','Firebase'], repo:'otaku254', demoUrl:import.meta.env.VITE_OTAKU254_DEMO_URL?.trim() || otakuDemoUrl, icon:Sparkles, color:'lilac' },
{ name:'Ex-change', category:'SKILL EXCHANGE PLATFORM', description:'Connecting people through what they know. Skill listings, secure real-time messaging, and recommendations across 20+ API endpoints.', stack:['React','Node.js','PostgreSQL'], repo:'Ex-change', demoUrl:import.meta.env.VITE_EX_CHANGE_DEMO_URL?.trim(), icon:MessageCircle, color:'blue' },
{ name:'E-shamba', category:'AGRICULTURAL MARKETPLACE', description:'Connecting Kenyan farmers with vendors and markets through produce listings, ordering, and dashboards for every role.', stack:['React','Django REST','PostgreSQL'], repo:'eshamba', demoUrl:import.meta.env.VITE_ESHAMBA_DEMO_URL?.trim(), icon:Sprout, color:'green' }
];
const experience = [
{date:'OCT 2026 — PRESENT',role:'Technical Business Analyst Intern',company:'RiverCross Tracking Limited',copy:'Translating business needs into system requirements, supporting software QA, and exploring AI and automation to improve operations.'},
{date:'AUG — SEP 2026',role:'Software Development Intern',company:'Eclectics International',copy:'Built customer-facing Angular features for SM-Intelligence, designed Figma prototypes, and researched product architecture and API integration.'},
{date:'JAN — APR 2026',role:'Technology Division Intern',company:'KCB Group',copy:'Supported technology planning, workflow analysis, and stakeholder communication in an enterprise fintech environment.'}
];
const skills = [[Braces,'JavaScript'],[Code2,'Python & Java'],[Layers,'React & Angular'],[Globe,'Node.js'],[Code2,'Django REST'],[Database,'PostgreSQL'],[Sparkles,'Generative AI'],[GitBranch,'Git & GitHub']] as const;
const traits = [[Lightbulb,'Problem solver'],[Target,'Detail oriented'],[Code2,'Thoughtful code'],[BookOpen,'Always learning'],[Users,'Team player'],[Sparkles,'Product minded']] as const;
const process = [[Search,'Discover','Understand the people and the problem.'],[PenTool,'Design','Shape clear, intuitive experiences.'],[Code2,'Develop','Build the interface and the systems behind it.'],[Rocket,'Test & deploy','Check the details and bring it to life.'],[ChartNoAxesCombined,'Improve','Listen, learn, and keep refining.']] as const;
function Heading({label,title}:{label:string;title:string}){return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}<span>.</span></h2></div>}
export default function App(){
const [menuOpen,setMenuOpen]=useState(false);
return <><a className="skip-link" href="#main">Skip to content</a><header className="header"><div className="wrap header-inner"><a href="#home" className="logo" aria-label="Chantal Pande home">cp<span>.</span></a><button className="menu-toggle" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><nav id="navigation" className={menuOpen?'navigation open':'navigation'} aria-label="Main navigation">{[['Home','home'],['About','about'],['Skills','skills'],['Work','projects'],['Experience','experience']].map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="talk" href="https://wa.me/254793276421" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={()=>setMenuOpen(false)}>Let's talk <ArrowUpRight size={16}/></a></nav></div></header>
<main id="main"><section className="hero wrap" id="home"><div className="hero-copy"><span className="hello">Hi, I'm Chantal <span className="wave">✳</span></span><h1>Chantal Marissa<br/><span>Pande.</span></h1><p className="hero-role">Software Engineer & Full-Stack Developer</p><p className="hero-description">Thoughtful code. Meaningful experiences.<br/>I turn ideas into useful digital products — from intuitive interfaces to the APIs behind them.</p><div className="actions"><a className="button primary" href="#projects">View my work <ArrowRight size={18}/></a><a className="button secondary" href="/Chantal-Marissa-Pande-CV.pdf" download>Download CV <Download size={18}/></a></div><div className="hero-note"><span/> Based in Nairobi, Kenya <span className="note-line"/> Building with purpose</div></div><div className="hero-portrait">
  <img src="/assets/chantal-pande.png" alt="Chantal Marissa Pande in graduation regalia" width={253} height={402} fetchPriority="high"/>
</div></section>
<section className="about wrap" id="about"><div className="about-note"><span className="eyebrow">THE PERSON BEHIND THE CODE</span><div className="note-symbol">&lt;/&gt;<span>✳</span></div><p>Curious mind.<br/>Builder at heart.</p><span className="handwritten">Always learning, always making.</span></div><div><Heading label="A LITTLE ABOUT ME" title="Technology with a human touch"/><p className="body-copy">I'm a Software Engineering graduate from USIU–Africa, passionate about building software that makes everyday life a little easier. My work brings together full-stack development, thoughtful UI/UX, and a curiosity for what AI can make possible.</p><p className="body-copy">From financial products to community platforms, I enjoy understanding the problem, collaborating with people, and turning complex requirements into clear, useful experiences.</p><div className="traits">{traits.map(([Icon,label])=><span key={label}><Icon size={21}/>{label}</span>)}</div></div></section>
<section className="skills-section wrap" id="skills"><Heading label="MY TOOLKIT" title="Skills & technologies"/><div className="skills-grid">{skills.map(([Icon,name])=><div className="skill" key={name}><Icon size={29} strokeWidth={1.5}/><span>{name}</span></div>)}</div><details className="more-skills"><summary>Beyond the stack <span>UI/UX, cloud, mobile & more <span aria-hidden="true">+</span></span></summary><p>Figma · Docker · Postman · Firebase Firestore · MySQL · Flask · Express.js · Kotlin · Android Studio · Capacitor · AWS · Microsoft Azure · Google Cloud · Pandas · NumPy · Agile · Testing & debugging · Requirements gathering · Usability testing · Prompt engineering</p></details></section>
<section className="work wrap" id="projects"><div className="heading-row"><Heading label="IDEAS INTO REALITY" title="Selected work"/><a className="text-link" href={github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={18}/></a></div><div className="project-grid">
  {projects.map((project, index) => {
    const demoLogin = project.demoUrl ? demoLogins.get(project.demoUrl) : undefined;
    return (
      <article className="project-card" key={project.name}>
        <div className={`project-visual ${project.color}`}>
          <span className="project-number">0{index + 1} /</span>
          <div className="project-emblem">
            <project.icon size={42} strokeWidth={1.3}/>
            <strong>{project.name}</strong>
            <span>{project.category}</span>
          </div>
        </div>
        <div className="project-content">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="stack">{project.stack.map(skill => <span key={skill}>{skill}</span>)}</div>
          <div className="project-actions">
            {project.demoUrl && (
              <a className="button primary" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Try demo for ${project.name}`}>
                Try demo <ArrowUpRight size={16}/>
              </a>
            )}
            <a className="button secondary" href={`${github}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View source for ${project.name}`}>
              View source <Github size={16}/>
            </a>
          </div>
          {demoLogin && (
            <details className="demo-login">
              <summary>Demo login</summary>
              <dl>
                <dt>Email</dt><dd>{demoLogin.email}</dd>
                <dt>Password</dt><dd>{demoLogin.password}</dd>
              </dl>
            </details>
          )}
        </div>
      </article>
    );
  })}
</div></section>
<section className="experience wrap" id="experience"><Heading label="LEARNING THROUGH DOING" title="My journey so far"/><div className="experience-grid">{experience.map(job=><article className="job" key={job.company}><span className="job-icon"><BriefcaseBusiness size={23} strokeWidth={1.5}/></span><span className="job-date">{job.date}</span><h3>{job.role}</h3><p className="company">{job.company}</p><p>{job.copy}</p></article>)}</div><div className="education"><GraduationCap size={27}/><div><h3>BSc. Software Engineering</h3><p>United States International University – Africa</p></div><span>2022 — 2026</span></div></section>
<section className="process wrap"><Heading label="FROM FIRST QUESTION TO FINAL DETAIL" title="How I approach a project"/><div className="process-grid">{process.map(([Icon,title,description],i)=><div className="process-step" key={title}><div className="process-icon"><Icon size={28} strokeWidth={1.5}/></div><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section></main>
<footer id="contact"><div className="wrap"><div className="footer-grid"><div><span className="eyebrow">HAVE AN IDEA IN MIND?</span><h2>Let's build something<br/>meaningful <span>together.</span></h2><a className="text-link" href="mailto:chantalpande123@gmail.com">Say hello <ArrowUpRight size={18}/></a></div><div className="contact-links"><a href="mailto:chantalpande123@gmail.com"><Mail size={18}/>chantalpande123@gmail.com</a><a href="tel:+254793276421"><Phone size={18}/>+254 793 276 421</a><span><MapPin size={18}/>Nairobi, Kenya</span></div><div className="socials"><h3>Find me elsewhere</h3><div><a href={github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github/></a><a href="https://linkedin.com/in/chantal-pande-2b930730a" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin/></a><a href="mailto:chantalpande123@gmail.com" aria-label="Email"><Mail/></a></div></div></div><div className="footer-bottom"><a className="logo" href="#home" aria-label="Back to top">cp<span>.</span></a><p>© {new Date().getFullYear()} Chantal Marissa Pande</p><span>Made with care & a little curiosity <span className="orange">✳</span></span></div></div></footer></>;
}
