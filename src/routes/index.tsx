import { createFileRoute } from "@tanstack/react-router";
import profilePic from "@/assets/profile-picture.png.asset.json";
import profileImage from "../assets/photo_1.jpg";
import { Button } from "@/components/ui/button";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUp, Code2, ExternalLink, Github, GraduationCap, Briefcase, Layout,
  Linkedin, Mail, MapPin, Menu, Moon, Palette, Phone, Server, Smartphone, Sun, Wrench, X,
  Atom, FileDown,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G H PavanKumar — Software Developer Portfolio" },
      { name: "description", content: "G H PavanKumar is a Software Developer from Ballari building responsive web apps with React.js, Node.js and MongoDB." },
      { property: "og:title", content: "G H PavanKumar — Software Developer" },
      { property: "og:description", content: "Front-end and MERN stack developer. Projects, experience and contact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "pk6568528@gmail.com";
// const profilePic = "../as"
const GITHUB = "https://github.com/wd-coder2001";
const LINKEDIN = "https://www.linkedin.com/in/gh-pavan-kumar2001-dev/";
const NAV = ["Home", "About", "Services", "Projects", "Contact"];
const ROLES = ["Software Developer", "Front-End Developer", "React.js Developer", "MERN Stack Developer"];

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length] ?? "";
    const t = setTimeout(() => {
      if (!del && text === w) return setDel(true);
      if (del && text === "") { setDel(false); setI(i + 1); return; }
      setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1));
    }, !del && text === w ? 1600 : del ? 40 : 85);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const btn = "inline-flex max-w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const btnAccent = `${btn} bg-accent text-accent-foreground hover:brightness-105`;
const btnPrimary = `${btn} bg-primary text-primary-foreground`;
const btnGhost = `${btn} border border-hero-foreground/40 text-hero-foreground hover:bg-hero-foreground/10`;

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{children}</p>;
}

function Index() {
  const role = useTyping(ROLES);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useReveal();
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="portfolio min-w-0">
      {/* HERO */}
      <header id="home" className="relative bg-hero text-hero-foreground">
        <nav className="fixed inset-x-0 top-0 z-50 bg-hero" aria-label="Main navigation">
          <div className="mx-auto grid h-20 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:flex lg:justify-between">
          <a href="#home" onClick={() => setOpen(false)} className="min-w-0 font-display text-xl font-bold">Pavan<span className="text-accent">.</span></a>
          <ul className="hidden gap-8 text-sm lg:flex">
            {NAV.map((n) => <li key={n}><a className="opacity-80 hover:opacity-100 hover:text-accent" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setDark(!dark)} className="h-11 w-11 rounded-full border border-hero-foreground/30 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <a href="#contact" className={`${btnAccent} max-sm:hidden`}>Hire Me</a>
            <Button variant="ghost" size="icon" aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="h-11 w-11 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground lg:hidden">{open ? <X /> : <Menu />}</Button>
          </div>
          </div>
        {open && (
          <ul id="mobile-navigation" className="max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-hero-foreground/20 bg-hero px-4 py-3 lg:hidden">
            {NAV.map((n) => <li key={n}><a onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-hero-foreground/10" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
          </ul>
        )}
        </nav>
        <div className="dots absolute left-4 top-28 hidden h-24 w-6 opacity-70 lg:block" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-28 sm:gap-12 sm:px-6 sm:pb-24 sm:pt-32 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="reveal min-w-0">
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Hello, I'm<br />G H PavanKumar
            </h1>
            <p className="mt-3 min-h-14 text-xl font-semibold text-accent sm:min-h-18 sm:text-3xl"><span className="caret pr-1">{role}</span></p>
            <p className="mt-5 max-w-xl leading-relaxed opacity-85">
              I'm a passionate Software Developer with hands on experience in building web applications using HTML, CSS, JavaScript, React.js, Node.js, and MongoDB. I enjoy learning new technologies and applying my skills to develop effective solutions that contribute to company growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={btnAccent}>View My Projects <ArrowRight size={16} /></a>
              <a href="https://drive.google.com/file/d/1QU_MUeVecfAczX9bKF5JDfJMzYW5_Ab3/view?usp=drive_link" className={btnGhost}><FileDown size={16} /> Request Resume</a>
              <a href="#contact" className={btnGhost}>Contact Me</a>
            </div>
            <div className="mt-8 flex gap-3">
              <a aria-label="GitHub" href={GITHUB} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-hero-foreground/10 hover:bg-accent hover:text-accent-foreground"><Github size={18} /></a>
              <a aria-label="LinkedIn" href={LINKEDIN} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-hero-foreground/10 hover:bg-accent hover:text-accent-foreground"><Linkedin size={18} /></a>
            </div>
          </div>
          <div className="reveal relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-full bg-accent" />
            <div className="absolute inset-6 overflow-hidden rounded-full bg-primary/90 ring-8 ring-accent/40">
              <img src={profileImage} alt="G H PavanKumar" className="h-full w-full object-cover object-top" />
            </div>
            <div className="floaty absolute right-0 top-10 rounded-xl bg-card px-3 py-3 text-card-foreground shadow-card sm:-right-2 sm:px-4">
              <p className="font-display text-sm font-bold">MERN Stack</p>
              <p className="text-xs text-muted-foreground">JSPiders trained</p>
            </div>
            <div className="floaty absolute bottom-10 left-0 flex items-center gap-2 rounded-xl bg-card px-3 py-3 text-card-foreground shadow-card [animation-delay:1.5s] sm:-left-4 sm:px-4">
              <Atom className="text-primary" size={20} /><span className="text-sm font-semibold">React.js</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Services />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <CTA />
        <Contact />
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center text-sm text-muted-foreground lg:flex-row">
          <span className="font-display text-lg font-bold text-foreground">Pavan<span className="text-accent">.</span></span>
          <ul className="flex flex-wrap justify-center gap-6">{NAV.map((n) => <li key={n}><a className="hover:text-primary" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
          <span>© {new Date().getFullYear()} G H PavanKumar</span>
        </div>
      </footer>

      {showTop && (
        <a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-card hover:-translate-y-1 transition">
          <ArrowUp size={20} />
        </a>
      )}
    </div>
  );
}

const SERVICES = [
  { icon: Code2, title: "Front-End Web Development", text: "Clean, semantic interfaces built with HTML, CSS and JavaScript." },
  { icon: Smartphone, title: "Responsive Website Design", text: "Layouts that work beautifully on desktop, tablet and mobile." },
  { icon: Atom, title: "React.js Development", text: "Component driven, maintainable single-page applications." },
  { icon: Server, title: "Full-Stack Web Development", text: "MERN stack apps with Node.js APIs and MongoDB data." },
  { icon: Wrench, title: "Website Maintenance & Bug Fixing", text: "Keeping existing sites healthy, fast and consistent." },
  { icon: Palette, title: "UI/UX Design", text: "Usable, consistent interfaces focused on the people using them." },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <div className="reveal mx-auto max-w-2xl text-center">
        <Eyebrow>Services</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What I can build for you</h2>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, text }) => (
          <article key={title} className="reveal group rounded-2xl border bg-card p-8 text-center transition duration-300 hover:-translate-y-2 hover:bg-primary hover:text-primary-foreground hover:shadow-card">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-secondary text-primary transition group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground"><Icon size={28} /></div>
            <h3 className="mt-6 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/85">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const TRAITS = ["Continuous learning", "Hardworking", "Time management", "Problem solving", "Adaptability"];

function About() {
  return (
    <section id="about" className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
        <div className="reveal relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40" />
          <div className="absolute inset-8 rounded-full bg-accent" />
          <div className="absolute inset-10 overflow-hidden rounded-full ring-8 ring-primary/20">
            <img src={profileImage} alt="G H PavanKumar" className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <div className="reveal">
          <Eyebrow>About me</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Building solutions, not just screens</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">I'm a passionate Software Developer with hands on experience in frontend development and MERN stack technologies. I enjoy creating responsive, user friendly websites and solving real world problems through technology.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">I believe in continuous learning, effective time management, and hard work. My goal is to apply my existing skills while learning new technologies to contribute to organizational growth.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {TRAITS.map((t) => <li key={t} className="rounded-full bg-card px-4 py-2 text-sm font-medium shadow-card">{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="reveal text-center">
        <Eyebrow>Journey</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Experience & Education</h2>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <article className="reveal rounded-2xl border bg-card p-8 shadow-card">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 sm:gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Briefcase size={22} /></div>
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Internship · 1 Year</span>
              <h3 className="mt-3 text-xl font-semibold">Junior Software Developer – Front End Designer (Intern)</h3>
              <p className="text-sm text-muted-foreground">Ohyasys Media and Entertainment Pvt. Ltd.</p>
            </div>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {["Designed and developed responsive website layouts.", "Maintained existing websites.", "Identified and fixed frontend bugs.", "Improved website usability and interface consistency.", "Explored new development tools and technologies."].map((r) => (
              <li key={r} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />{r}</li>
            ))}
          </ul>
        </article>
        <div className="grid gap-6">
          <article className="reveal rounded-2xl border bg-card p-8">
            <GraduationCap className="text-primary" size={28} />
            <h3 className="mt-4 text-lg font-semibold">B.E. in Computer Science and Engineering</h3>
            <p className="text-sm text-muted-foreground">Ballari Institute of Technology and Management, Ballari</p>
            <p className="mt-2 text-sm font-semibold text-primary">Graduated 2023</p>
          </article>
          <article className="reveal rounded-2xl border bg-card p-8">
            <Layout className="text-primary" size={28} />
            <h3 className="mt-4 text-lg font-semibold">MERN Stack Development</h3>
            <p className="text-sm text-muted-foreground">Additional training · JSPiders</p>
          </article>
        </div>
      </div>
    </section>
  );
}

const SKILLS = [
  { name: "HTML5", note: "Semantic markup" },
  { name: "CSS3", note: "Responsive layouts" },
  { name: "JavaScript", note: "Interactive logic" },
  { name: "React.js", note: "Component UIs" },
  { name: "Node.js", note: "Server & APIs" },
  { name: "MongoDB", note: "Data storage" },
];

function Skills() {
  return (
    <section id="skills" className="bg-soft">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="reveal text-center">
          <Eyebrow>Skills</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">My technical toolkit</h2>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {SKILLS.map((s, i) => (
            <div key={s.name} className="reveal min-w-0 rounded-2xl bg-card p-4 shadow-card transition hover:-translate-y-1 sm:p-6">
              <h3 className="font-display text-lg font-semibold">{s.name}</h3>
              <p className="text-sm text-muted-foreground">{s.note}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div className="grow h-full w-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ animationDelay: `${i * 120}ms` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  { title: "Drive and Listen", url: "https://driveandlisten.app/", text: "Virtually drive through different cities with real time street visuals and ambient city sounds. An immersive, responsive and user friendly interface.", tags: ["React.js", "Immersive UI"] },
  { title: "OpenSchool", url: "https://openscool.netlify.app/", text: "An educational platform helping students understand concepts independently through chapter summaries and topic related videos.", tags: ["React.js", "Education"] },
  { title: "The Art and Artist", url: "https://theart-and-artist.netlify.app/", text: "An OTT style platform showcasing short films so writers and actors can present their creative work to a wider audience.", tags: ["React.js", "OTT"] },
  { title: "HR Labs Company Website", url: "https://www.hrlabs.in", text: "A company website designed and developed to showcase its services and online presence.", tags: ["React.js", "Business"] },
];

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <div className="reveal text-center">
        <Eyebrow>Portfolio</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Digital product showcase</h2>
      </div>
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <article key={p.title} className="reveal group overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-card">
            <div className={`relative grid aspect-[16/9] place-items-center overflow-hidden ${i % 2 ? "bg-accent" : "bg-primary"}`}>
              <div className="dots absolute inset-0 opacity-30" />
              <div className="relative w-3/4 rounded-xl bg-card p-3 shadow-card transition duration-500 group-hover:scale-105">
                <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive" /><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-primary" /></div>
                <p className="mt-3 font-display text-base font-bold text-card-foreground sm:mt-4 sm:text-xl">{p.title}</p>
                <p className="truncate text-xs text-muted-foreground">{p.url.replace(/https?:\/\//, "")}</p>
                <div className="mt-3 space-y-1.5"><div className="h-2 w-full rounded bg-secondary" /><div className="h-2 w-2/3 rounded bg-secondary" /></div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{t}</span>)}</div>
              <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              <a href={p.url} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-5 px-5 py-2.5`}>Live Demo <ExternalLink size={14} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative bg-hero text-hero-foreground">
      <div className="dots absolute right-10 top-10 h-16 w-24 opacity-50" />
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-20 md:flex-row md:items-center">
        <div className="reveal min-w-0">
          <h2 className="text-3xl font-bold sm:text-4xl">Got a project? Let's talk.</h2>
          <p className="mt-2 opacity-85">I'm open to developer roles and freelance web projects.</p>
        </div>
        <a href="#contact" className={`${btnAccent} relative`}>Contact Me <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const g = (k: string) => String(fd.get(k) ?? "");
    const f = { name: g("name"), email: g("email"), subject: g("subject"), message: g("message") };
    const er: Errors = {};
    if (!f.name.trim()) er.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = "Please enter a valid email";
    if (!f.subject.trim()) er.subject = "Please add a subject";
    if (f.message.trim().length < 10) er.message = "Message should be at least 10 characters";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send("service_nyxu3if", "template_6jyoaro", {
        name: f.name, from_name: f.name, email: f.email, from_email: f.email, reply_to: f.email,
        subject: f.subject, title: f.subject, message: f.message,
      }, { publicKey: "rhjA9TLRx3T0rt8Jj" });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };
  const field = "mt-1 min-w-0 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus:ring-2 focus:ring-ring";
  const info = [
    { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Phone, label: "+91 8088171991", href: "tel:+918088171991" },
    { icon: MapPin, label: "Ballari, Karnataka, India" },
    { icon: Github, label: "wd-coder2001", href: GITHUB },
    { icon: Linkedin, label: "LinkedIn profile", href: LINKEDIN },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="reveal min-w-0">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Let's build something together</h2>
          <ul className="mt-8 space-y-4">
            {info.map(({ icon: Icon, label, href }) => (
              <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 sm:gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon size={18} /></span>
                {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="min-w-0 break-words hover:text-primary">{label}</a> : <span className="min-w-0 break-words">{label}</span>}
              </li>
            ))}
          </ul>
        </div>
        <form noValidate onSubmit={onSubmit} className="reveal min-w-0 space-y-4 rounded-2xl border bg-card p-4 shadow-card sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {(["name", "email"] as const).map((k) => (
              <label key={k} className="block text-sm font-medium capitalize">{k}
                <input name={k} type={k === "email" ? "email" : "text"} className={field} aria-invalid={!!errors[k]} />
                {errors[k] && <span className="mt-1 block text-xs text-destructive">{errors[k]}</span>}
              </label>
            ))}
          </div>
          <label className="block text-sm font-medium">Subject
            <input name="subject" className={field} aria-invalid={!!errors.subject} />
            {errors.subject && <span className="mt-1 block text-xs text-destructive">{errors.subject}</span>}
          </label>
          <label className="block text-sm font-medium">Message
            <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} />
            {errors.message && <span className="mt-1 block text-xs text-destructive">{errors.message}</span>}
          </label>
          <Button type="submit" disabled={status === "sending"} className={`${btnPrimary} h-auto w-full justify-center disabled:opacity-60`}>{status === "sending" ? "Sending..." : "Send Message"} <ArrowRight size={16} /></Button>
          {status === "sent" && <p role="status" className="text-center text-sm font-medium text-primary">Thanks! Your message has been sent.</p>}
          {status === "error" && <p role="alert" className="text-center text-sm text-destructive">Sorry, the message couldn't be sent. Please try again or email me directly.</p>}
        </form>
      </div>
    </section>
  );
}
