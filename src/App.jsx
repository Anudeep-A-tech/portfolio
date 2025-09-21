import React, { useEffect, useMemo, useState, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Linkedin, Mail, Phone, Download, Sun, Moon, Filter, Globe } from "lucide-react";

/* ======================================
   Dark / Light theme hook
   -------------------------------------- */
function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return { dark, setDark };
}

/* ======================================
   Typewriter (rotating phrases)
   -------------------------------------- */
function Typewriter({ phrases, typeSpeed = 45, eraseSpeed = 28, hold = 1100 }) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | holding | erasing

  useEffect(() => {
    let t;
    const current = phrases[i % phrases.length];

    if (phase === "typing") {
      if (text.length < current.length) t = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
      else setPhase("holding");
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("erasing"), hold);
    } else if (phase === "erasing") {
      if (text.length > 0) t = setTimeout(() => setText(current.slice(0, text.length - 1)), eraseSpeed);
      else {
        setI((p) => p + 1);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, i, phrases, typeSpeed, eraseSpeed, hold]);

  return (
    <span className="font-medium text-slate-700 dark:text-slate-300">
      {text}
      <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-slate-400 dark:bg-slate-200 align-middle" />
    </span>
  );
}

/* ======================================
   Animated starfield backdrop
   -------------------------------------- */
function StarsCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const DPR = window.devicePixelRatio || 1;
    const stars = [];
    const STAR_COUNT = 200;
    const SPEED = 0.06;

    function resize() {
      w = canvas.width = window.innerWidth * DPR;
      h = canvas.height = window.innerHeight * DPR;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          r: Math.random() * Math.min(w, h) * 0.55,
          a: Math.random() * Math.PI * 2,
          s: 0.2 + Math.random() * 1.2,
          b: 0.6 + Math.random() * 0.4,
        });
      }
    }

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      t += SPEED;

      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h) * 0.6);
      grad.addColorStop(0, "rgba(56,189,248,0.10)"); // sky-400
      grad.addColorStop(1, "rgba(96,165,250,0.06)"); // blue-400
      ctx.fillStyle = grad;
      ctx.fillRect(-w, -h, w * 2, h * 2);

      for (const s of stars) {
        const x = Math.cos(s.a + t / (200 - s.r * 0.05)) * s.r;
        const y = Math.sin(s.a + t / (200 - s.r * 0.05)) * s.r;
        ctx.globalAlpha = s.b;
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.arc(x, y, s.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-50 opacity-[0.35] dark:opacity-50" />;
}

/* ======================================
   Data
   -------------------------------------- */
const PROFILE = {
  name: "Anudeep A",
  title: "Senior .NET Full Stack Developer",
  subtitle: "10+ years • Open to C2C Contracts",
  location: "USA (Kansas)",
  email: "anudeepa.dotnet@gmail.com",
  phone: "+1 (913) 583-0016",
  linkedin: "https://www.linkedin.com/in/anudeep-a-214a98198",
  resumeUrl: "/Anudeep_A_Resume.pdf", // place in /public
};

const SKILLS = [
  ".NET 6/7/8",
  "C# / LINQ",
  "ASP.NET Core Web API",
  "ASP.NET MVC / Razor / Blazor",
  "Entity Framework Core / Dapper",
  "SQL Server / Oracle / PostgreSQL",
  "Azure (App Service, Functions, AKS)",
  "AWS (Lambda, S3, API GW)",
  "Docker / Kubernetes / Helm",
  "OAuth2 / OIDC (Azure AD, Okta)",
  "Kafka / RabbitMQ / Service Bus",
  "xUnit / NUnit / Cypress / Jest",
  "Swagger / OpenAPI",
  "CI/CD (Azure DevOps, GitHub Actions)",
  "WCAG 2.1 / Accessibility",
];

const EXPERIENCES = [
  {
    company: "ADP (Lenexa, KS)",
    role: "Senior .NET Full Stack Developer",
    period: "Mar 2024 – Present",
    bullets: [
      "Built ASP.NET Core 8 APIs with CQRS (MediatR), FluentValidation, and global middleware for logging/exception handling.",
      "Angular 14 + Blazor components; SignalR dashboards for real-time payroll/time-tracking updates.",
      "Azure DevOps & GitHub Actions CI/CD; containers on AKS with Helm; feature flags via App Config; App Insights/KQL dashboards.",
      "Kafka/Event Bus integrations, Redis caching, and JMeter performance tuning (P95 latency ↓ 38%).",
    ],
    stack: [".NET 8", "Angular 14", "AKS", "Azure", "Kafka", "Redis", "App Insights"],
  },
  {
    company: "Frontier Communications (Stamford, CT)",
    role: ".NET Full Stack Developer",
    period: "Nov 2022 – Feb 2024",
    bullets: [
      "Refactored WCF to .NET Core microservices; AWS Lambda + API Gateway; Elastic/Kibana logging.",
      "Angular 12 SPA with NgRx; Redis caching (latency ↓ 45%); IdentityServer4 JWT auth + RBAC.",
      "Evented order/billing flows with Kafka; background Hosted Services with Polly resilience.",
    ],
    stack: [".NET 7", "Angular 12", "AWS", "Kafka", "Redis", "IdentityServer4"],
  },
  {
    company: "American Express (Sunrise, FL)",
    role: "Software Engineer (.NET)",
    period: "Oct 2021 – Oct 2022",
    bullets: [
      "Domain-driven microservices on Azure App Service; API Mgmt; Cosmos DB; Redis for hot paths.",
      "Angular 11 dashboards for transaction review; Cypress E2E; OKTA OAuth2 scopes; PCI-aligned controls.",
      "Polly retries/circuit breakers; App Insights monitoring and Kusto dashboards.",
    ],
    stack: [".NET 6", "Azure", "Cosmos DB", "Redis", "OKTA", "Cypress"],
  },
  {
    company: "KPMG (Hyderabad, IN)",
    role: "Full Stack .NET Developer",
    period: "May 2019 – Jun 2021",
    bullets: [
      "CQRS (MediatR), Quartz.NET/Hangfire schedulers; Blazor internal tools with SignalR.",
      "AKS deployments via Docker/Helm; Key Vault secrets; Power BI Embedded with RLS.",
    ],
    stack: [".NET Core 3.1", "Blazor", "AKS", "Key Vault", "Power BI"],
  },
  {
    company: "CSC (Hyderabad, IN)",
    role: ".NET Developer",
    period: "Jul 2015 – Apr 2019",
    bullets: [
      "ASP.NET MVC 5 + Razor; ADO.NET/EF6; SSRS reports; jQuery/AJAX for SPA-like behavior.",
      "WCF integrations; Windows Services; SQL Server 2012/2014 tuning (indexes, plans).",
    ],
    stack: ["ASP.NET MVC", "EF6", "SSRS", "WCF", "SQL Server"],
  },
];

const PROJECTS = [
  {
    title: "Claims & Eligibility API (HIPAA)",
    tags: [".NET", "API", "Healthcare"],
    desc: "FHIR-aware .NET 7 Web API with EF Core + SQL Server, PHI masking and audit trails; Redis/RabbitMQ for resilience.",
    links: { live: "#", code: "#" },
  },
  {
    title: "Scheduling & Notifications",
    tags: ["Background", "Azure", "SignalR"],
    desc: "Hangfire/Azure Functions jobs with SignalR real-time notifications; multi-tenant routing and throttling.",
    links: { live: "#", code: "#" },
  },
  {
    title: "Realtime Payroll Dashboard",
    tags: ["Angular", "SignalR"],
    desc: "Angular + SignalR dashboard for payroll processing states, approvals, and alerts; WebSocket fallbacks handled.",
    links: { live: "#", code: "#" },
  },
  {
    title: "Infra as Code Modules",
    tags: ["Terraform", "Helm"],
    desc: "Reusable Terraform/Helm modules for App Service, AKS, Key Vault, NSGs, and Service Bus with opinionated defaults.",
    links: { live: "#", code: "#" },
  },
];

/* ======================================
   Motion variants + helpers
   -------------------------------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: "easeOut" },
  }),
};

function TiltCard({ children }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  function onMove(e) {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateZ(0)`,
    });
  }
  function onLeave() {
    setStyle({ transform: "rotateX(0deg) rotateY(0deg)" });
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="transform-gpu transition-transform duration-200 motion-reduce:transform-none"
      style={style}
    >
      {children}
    </div>
  );
}

/* ======================================
   Section wrapper
   -------------------------------------- */
const Section = ({ id, title, children }) => (
  <section
    id={id}
    className="scroll-mt-28 py-24 bg-gradient-to-b from-transparent via-slate-900/5 to-transparent dark:via-slate-50/5"
  >
    <div className="mx-auto max-w-7xl px-6">
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {title}
      </motion.h2>
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

/* ======================================
   Chip pill
   -------------------------------------- */
const Chip = ({ children, size = "lg" }) => {
  const sizes = {
    sm: "px-3 py-1 text-xs rounded-xl",
    md: "px-4 py-2 text-sm rounded-xl",
    lg: "px-5 py-2.5 text-base rounded-2xl",
  };
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.06 }}
      className={[
        sizes[size],
        "inline-flex items-center font-semibold shadow-sm border",
        "border-[color:var(--accent)]/40 bg-[color:var(--accent)]/10 text-sky-900",
        "dark:text-sky-100",
      ].join(" ")}
    >
      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[color:var(--accent)]/80" />
      {children}
    </motion.span>
  );
};

/* ======================================
   Magnetic hover hook (for the Contact CTA)
   -------------------------------------- */
function useMagnetic(ref, strength = 18) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function onMove(e) {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    }
    function reset() {
      el.style.transform = "translate(0,0)";
    }
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, [ref, strength]);
}

/* ======================================
   Main component
   -------------------------------------- */
export default function Portfolio() {
  const { dark, setDark } = useDarkMode();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 });

  const [tag, setTag] = useState("All");
  const tags = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))], []);
  const filteredProjects = useMemo(() => (tag === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(tag))), [tag]);

  const ctaRef = useRef(null);
  useMagnetic(ctaRef);

  return (
    <div
      className="
        min-h-screen
        bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100
        antialiased
        text-[18px] sm:text-[19px] md:text-[20px]
        leading-relaxed
      "
    >
      {/* noise texture */}
      <div
        className="fixed inset-0 -z-40 opacity-30 mix-blend-soft-light pointer-events-none dark:opacity-50"
        style={{ backgroundImage: "url(/noise.svg)" }}
      />
      <StarsCanvas />

      {/* Scroll progress bar */}
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-[color:var(--accent)]" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Anudeep<span className="text-[color:var(--accent)]">.</span>
          </a>

          <nav className="hidden gap-8 md:flex">
            {[
              ["About", "about"],
              ["Skills", "skills"],
              ["Experience", "experience"],
              ["Projects", "projects"],
              ["Certifications", "certs"],
              ["Contact", "contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={`#${href}`}
                className="relative text-base md:text-lg font-medium text-slate-600 dark:text-slate-300
                           after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0
                           after:bg-[color:var(--accent)] after:transition-all after:duration-300 hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              aria-label="Toggle theme"
              className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:bg-slate-100 transition dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
              onClick={() => setDark(!dark)}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              href={PROFILE.resumeUrl}
              className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-base font-semibold shadow-sm hover:bg-slate-100 md:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <Download className="mr-2 h-5 w-5" /> Resume
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden pb-14 pt-20 sm:pt-28">
        {/* ambient radial glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_10%,var(--glow),transparent_60%)]" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-[1.25fr,0.75fr]">
          {/* Left */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="
                text-[clamp(44px,10vw,112px)]
                md:text-[clamp(56px,8vw,128px)]
                lg:text-[clamp(64px,7vw,144px)]
                font-extrabold tracking-tight leading-none whitespace-nowrap
                text-transparent bg-clip-text
                bg-gradient-to-br from-slate-900 via-slate-900 to-[color:var(--accent)]
                dark:from-white dark:via-white dark:to-[color:var(--accent)]
                [background-size:200%_100%] animate-[shimmer_4s_linear_infinite]
              "
            >
              {PROFILE.name}
            </motion.h1>

            <p className="mt-3 text-xl">
              <Typewriter phrases={["Senior .NET Full Stack Developer", "ASP.NET Core • C# • Azure", "Open to C2C Contracts"]} />
            </p>

            <p className="mt-1 text-[color:var(--accent-600)] dark:text-[color:var(--accent)]">{PROFILE.subtitle}</p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-5 max-w-2xl text-slate-700 dark:text-slate-300"
            >
              I build secure, high-availability systems using ASP.NET Core (Web API/MVC), EF Core, SQL Server/Oracle, Azure/AWS, and
              modern DevOps. Strong in OAuth2/OIDC (Azure AD/Okta), messaging (Kafka/RabbitMQ), and real-time UIs (SignalR).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-7 flex flex-wrap gap-4"
            >
              <a
                ref={ctaRef}
                href="#contact"
                className="inline-flex items-center rounded-2xl bg-[color:var(--accent)] px-6 py-3.5 text-lg font-semibold text-white shadow-lg hover:brightness-105 transition-transform duration-200 motion-reduce:transform-none"
              >
                Contact <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                className="inline-flex items-center rounded-2xl border px-6 py-3.5 text-lg font-semibold shadow-sm border-slate-300 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 transition"
              >
                <Download className="mr-2 h-5 w-5" /> Download Résumé
              </a>
            </motion.div>

<div className="mt-6 text-base md:text-lg text-slate-200 space-y-2">
  <div className="flex flex-wrap items-center gap-4">
    <span className="flex items-center gap-1">📍 {PROFILE.location}</span>
    <a href={`mailto:${PROFILE.email}`} className="underline hover:text-[color:var(--accent)] transition">
      {PROFILE.email}
    </a>
    <a href={`tel:${PROFILE.phone}`} className="underline hover:text-[color:var(--accent)] transition">
      {PROFILE.phone}
    </a>
  </div>

  <div className="flex flex-wrap items-center gap-5">
    <a className="inline-flex items-center gap-2 underline hover:text-[color:var(--accent)] transition"
       href={PROFILE.linkedin} target="_blank" rel="noreferrer">
      <Linkedin size={20} /> LinkedIn
    </a>
    <a className="inline-flex items-center gap-2 underline hover:text-[color:var(--accent)] transition"
       href="#projects">
      <Globe size={20} /> Portfolio
    </a>
  </div>
</div>

          </div>

          {/* Right */}
          <div className="relative justify-self-center md:justify-self-end">
            <div className="absolute -inset-8 -z-10 rounded-full blur-3xl opacity-60 bg-[radial-gradient(closest-side,var(--glow),transparent_65%)]" />
            <TiltCard>
              <motion.img
                src="/profile.jpg"
                alt="Anudeep A"
                initial={{ opacity: 0, scale: 0.97, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7 }}
                whileHover={{ scale: 1.02, rotate: 1 }}
                className="h-64 w-64 rounded-full border border-slate-300 object-cover shadow-2xl ring-1 ring-black/5 dark:border-slate-700/40 dark:ring-white/10 md:h-80 md:w-80"
              />
            </TiltCard>
          </div>
        </div>

        {/* Quick skill chips */}
        <div className="mx-auto mt-12 max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {SKILLS.slice(0, 12).map((s, i) => (
              <Chip key={i} size="lg">
                {s}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl text-slate-700 dark:text-slate-300 text-xl md:text-[22px] leading-8 md:leading-9"
        >
          Senior .NET developer with a decade of experience across healthcare (HIPAA/PHI), finance, and telecom. I specialize in
          scalable APIs, evented backends, and resilient cloud deployments. I enjoy clean architecture, measurable performance wins,
          and mentoring teams.
        </motion.p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s, i) => (
            <TiltCard key={i}>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="relative rounded-3xl border border-white/10 bg-white/70 dark:bg-slate-900/60
                           backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,.06)] ring-1 ring-slate-900/5
                           p-7 motion-reduce:transition-none
                           before:absolute before:inset-0 before:-z-10 before:rounded-[inherit]
                           before:opacity-0 hover:before:opacity-100 before:transition before:blur-2xl
                           before:bg-[radial-gradient(120px_80px_at_var(--x,50%)_0%,var(--glow),transparent)]"
                onMouseMove={(e) => {
                  const x = (e.nativeEvent.offsetX / e.currentTarget.clientWidth) * 100;
                  e.currentTarget.style.setProperty("--x", `${x}%`);
                }}
              >
                <h3 className="text-lg md:text-xl font-semibold">{s}</h3>
                <div className="mt-4 h-2 rounded-full bg-[color:var(--accent)]/70" style={{ width: `${80 + (i % 4) * 5}%` }} />
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </Section>

{/* Experience (bigger cards) */}
<Section id="experience" title="Experience">
  <div className="mx-auto max-w-5xl">  {/* wider than before (was 3xl) */}
    <ul className="space-y-10">
      {EXPERIENCES.map((e, idx) => (
        <motion.li
          key={idx}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-700 bg-slate-900/80 p-8 md:p-10 
                     shadow-lg ring-1 ring-white/10 backdrop-blur"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-100">
              {e.role} — {e.company}
            </h3>
            <span className="text-lg text-slate-400">{e.period}</span>
          </div>

          {/* Accordion */}
          <details className="group mt-5">
            <summary className="flex cursor-pointer list-none items-center justify-between 
                                rounded-2xl bg-slate-800/70 px-4 py-3 
                                text-lg text-slate-200 hover:bg-slate-800/90 transition">
              Highlights
              <span className="transition group-open:rotate-180">▾</span>
            </summary>
            <ul className="mt-4 list-disc space-y-3 pl-7 text-lg text-slate-300">
              {e.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </details>

          {/* Tech stack chips */}
          <div className="mt-5 flex flex-wrap gap-3 text-base">
            {e.stack.map((s, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-2xl border border-sky-500/30 
                           bg-sky-500/10 px-4 py-1.5 font-medium text-sky-300 shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.li>
      ))}
    </ul>
  </div>
</Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Filter className="h-5 w-5" />
          {tags.map((t) => (
            <motion.button
              whileTap={{ scale: 0.95 }}
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-2xl px-4 py-2 text-base transition ${
                tag === t
                  ? "bg-[color:var(--accent)]/15 text-[color:var(--accent)] border border-[color:var(--accent)]/40 shadow-[inset_0_1px_0_rgba(255,255,255,.08)]"
                  : "border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {t}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((p, i) => (
            <TiltCard key={i}>
              <motion.article
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6, rotate: -0.2 }}
                className="group rounded-3xl border border-white/10 bg-white/70 dark:bg-slate-900/60
                           p-7 md:p-8 shadow-sm ring-1 ring-slate-900/5 backdrop-blur transition
                           motion-reduce:transform-none"
              >
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-base md:text-lg text-slate-700 dark:text-slate-300">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm md:text-base">
                  {p.tags.map((t, i2) => (
                    <Chip key={i2} size="md">
                      {t}
                    </Chip>
                  ))}
                </div>
                <div className="mt-5 flex gap-3 text-base">
                  <a
                    href={p.links.live}
                    className="rounded-2xl border border-slate-300 px-4 py-2 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 transition"
                  >
                    Live
                  </a>
                  <a
                    href={p.links.code}
                    className="rounded-2xl border border-slate-300 px-4 py-2 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 transition"
                  >
                    Code
                  </a>
                </div>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certs" title="Certifications">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            "AWS Certified Solutions Architect – Associate",
            "Microsoft Certified: Azure Administrator Associate (AZ-104)",
          ].map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-white/10 bg-white/80 p-7 text-lg font-semibold shadow-sm ring-1 ring-slate-900/5 dark:bg-slate-900/70"
            >
              {c}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Get in touch">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center text-xl text-slate-700 dark:text-slate-300"
        >
          Open to <strong>C2C contract roles</strong> (remote/hybrid). Reach out for quick screenings or project discussions.
        </motion.p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center rounded-2xl bg-[color:var(--accent)] px-6 py-3.5 text-lg font-semibold text-white shadow hover:brightness-105 transition"
          >
            <Mail className="mr-2 h-5 w-5" />
            Email
          </a>
          <a
            href={`tel:${PROFILE.phone}`}
            className="inline-flex items-center rounded-2xl border px-6 py-3.5 text-lg font-semibold shadow-sm border-slate-300 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 transition"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call (913) 583-0016
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-2xl border px-6 py-3.5 text-lg font-semibold shadow-sm border-slate-300 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 transition"
          >
            <Linkedin className="mr-2 h-5 w-5" />
            LinkedIn
          </a>
        </div>
        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </Section>

      {/* Footer */}
      <footer className="pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-white p-5 text-center text-xs text-slate-500 shadow ring-1 ring-slate-900/5 dark:bg-slate-900 dark:text-slate-400">
            Built with React, Tailwind CSS, and Framer Motion. Deployed on GitHub Pages/Netlify/Vercel.
          </div>
        </div>
      </footer>
    </div>
  );
}
