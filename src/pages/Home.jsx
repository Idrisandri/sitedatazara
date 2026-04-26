import { useState, useEffect, useRef } from "react";
import {
  Bot, Zap, BarChart2, Globe,
  Search, Paintbrush, Rocket, Settings2,
  Mail, Phone, MapPin,
  Sparkles, Play, Pause,
} from "lucide-react";

// ─── Animated blob background ───────────────────────────────────────────────
const BlobBg = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      className="absolute rounded-full opacity-30 blur-[80px]"
      style={{
        width: 520, height: 520,
        background: "radial-gradient(circle, #4f46e5, #06b6d4)",
        top: -100, right: -80,
        animation: "blob 8s ease-in-out infinite",
      }}
    />
    <div
      className="absolute rounded-full opacity-30 blur-[80px]"
      style={{
        width: 360, height: 360,
        background: "radial-gradient(circle, #7c3aed, #3b82f6)",
        bottom: 0, left: -60,
        animation: "blob 8s ease-in-out infinite",
        animationDelay: "-4s",
      }}
    />
  </div>
);

// ─── Floating node ───────────────────────────────────────────────────────────
const FloatNode = ({ size, style }) => (
  <div
    className="absolute rounded-full"
    style={{
      width: size, height: size,
      background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
      animation: "float 4s ease-in-out infinite",
      ...style,
    }}
  />
);

// ─── Brain SVG ───────────────────────────────────────────────────────────────
const BrainSVG = () => (
  <svg
    viewBox="0 0 300 300"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    style={{
      width: 300, height: 300,
      filter: "drop-shadow(0 0 40px rgba(79,70,229,.5))",
      animation: "pulse 3s ease-in-out infinite",
    }}
  >
    <defs>
      <radialGradient id="bg1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity=".2" />
        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4f46e5" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <circle cx="150" cy="150" r="140" fill="url(#bg1)" />
    <g stroke="url(#g1)" strokeWidth="1.2" opacity=".5">
      {[
        [150,60,220,100],[150,60,90,110],[220,100,240,175],[90,110,70,175],
        [240,175,195,240],[70,175,110,235],[195,240,150,250],[110,235,150,250],
        [220,100,90,110],[240,175,70,175],[220,100,150,150],[90,110,150,150],
        [240,175,150,150],[70,175,150,150],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </g>
    {[
      [150,60,8,"url(#g1)"],[220,100,6,"url(#g2)"],[90,110,6,"url(#g1)"],
      [240,175,7,"url(#g2)"],[70,175,5,"url(#g1)"],[195,240,6,"url(#g2)"],
      [110,235,5,"url(#g1)"],[150,250,7,"url(#g2)"],
    ].map(([cx,cy,r,fill], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={fill} />
    ))}
    <circle cx="150" cy="150" r="28" fill="url(#g1)" opacity=".9" />
    <circle cx="150" cy="150" r="18" fill="white" opacity=".15" />
    <text x="150" y="156" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif">AI</text>
    <circle cx="150" cy="150" r="110" stroke="url(#g1)" strokeWidth="1" strokeDasharray="6 4" opacity=".3" />
    <circle cx="150" cy="150" r="46" stroke="url(#g1)" strokeWidth="1.5" opacity=".4" fill="none" />
    <circle cx="150" cy="150" r="70" stroke="url(#g2)" strokeWidth="1" opacity=".25" fill="none" />
  </svg>
);

// ─── Service Card ────────────────────────────────────────────────────────────
const ServiceCard = ({ icon, title, desc }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl border p-8 text-center cursor-default transition-all duration-300"
      style={{
        background: "#f0f5ff",
        borderColor: hovered ? "#c7d2fe" : "#e2e8f0",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 48px rgba(79,70,229,.12)" : "none",
      }}
    >
      <div
        className="w-[70px] h-[70px] mx-auto mb-5 rounded-[18px] flex items-center justify-center text-3xl"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
          boxShadow: "0 8px 24px rgba(79,70,229,.25)",
        }}
      >
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Syne', sans-serif", color: "#0f172a" }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{desc}</p>
    </div>
  );
};

// ─── Process Step ────────────────────────────────────────────────────────────
const Step = ({ icon, label }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="flex flex-col items-center text-center px-4 py-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ flex: 1, minWidth: 120, maxWidth: 180 }}
    >
      <div
        className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-3xl mb-4 transition-transform duration-300"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
          boxShadow: "0 8px 24px rgba(79,70,229,.3)",
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        {icon}
      </div>
      <h4 className="font-bold text-base" style={{ fontFamily: "'Syne', sans-serif", color: "#0f172a" }}>{label}</h4>
    </div>
  );
};

// ─── Video section ───────────────────────────────────────────────────────────
const AboutVideo = () => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  return (
    <div className="relative">
      <div
        className="relative rounded-3xl overflow-hidden w-full cursor-pointer"
        style={{ aspectRatio: "1/1", background: "#0f172a", boxShadow: "0 24px 64px rgba(79,70,229,.28)" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={toggleVideo}
      >
        {/* Actual video */}
        <video
          ref={videoRef}
          src="/Avatar_IV_Video.mp4"
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          style={{ display: "block", objectPosition: "top" }}
        />

        {/* Dark gradient overlay for depth */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: "linear-gradient(to top, rgba(15,23,42,.7) 0%, rgba(15,23,42,.15) 50%, transparent 100%)",
            opacity: playing && !hovered ? 0.4 : 1,
          }}
        />

        {/* Center play/pause button */}
        <button
          onClick={e => { e.stopPropagation(); toggleVideo(); }}
          className="absolute inset-0 flex items-center justify-center z-10 bg-transparent border-0 transition-all duration-300"
          aria-label={playing ? "Pause" : "Play"}
          style={{ opacity: playing && !hovered ? 0 : 1 }}
        >
          <div
            className="w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: "rgba(255,255,255,.18)",
              backdropFilter: "blur(10px)",
              border: "2px solid rgba(255,255,255,.4)",
              boxShadow: "0 8px 32px rgba(0,0,0,.25)",
              transform: hovered ? "scale(1.1)" : "scale(1)",
            }}
          >
            {playing ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                <rect x="5" y="3" width="4" height="18" rx="1" /><rect x="15" y="3" width="4" height="18" rx="1" />
              </svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 4 }}>
                <polygon points="5,3 21,12 5,21" />
              </svg>
            )}
          </div>
        </button>

        {/* Bottom left: small play/pause pill */}
        <div
          className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full z-20 text-xs font-semibold text-white"
          style={{ background: "rgba(255,255,255,.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,.25)" }}
        >
          {playing ? <Pause size={11} /> : <Play size={11} />}
          <span>{playing ? "En lecture" : "Aperçu"}</span>
        </div>

        {/* Badge */}
        <div
          className="absolute bottom-4 right-4 bg-white rounded-2xl px-4 py-2.5 flex items-center gap-2 text-sm font-semibold z-20"
          style={{ boxShadow: "0 8px 24px rgba(0,0,0,.18)", color: "#0f172a" }}
        >
          <Sparkles size={15} color="#4f46e5" /> Innovation IA
        </div>
      </div>
    </div>
  );
};

// ─── Contact Form ────────────────────────────────────────────────────────────
const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your actual form submission logic
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 bg-white"
    + " border border-[#e2e8f0] focus:border-[#4f46e5] focus:shadow-[0_0_0_3px_rgba(79,70,229,.1)] font-['DM_Sans']";

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <input className={inputClass} type="text" placeholder="Nom complet" required
          value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input className={inputClass} type="email" placeholder="Email" required
          value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      </div>
      <input className={inputClass} type="text" placeholder="Sujet"
        value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
      <textarea
        className={inputClass + " min-h-[110px] resize-y"}
        placeholder="Votre message…"
        value={form.message}
        onChange={e => setForm({...form, message: e.target.value})}
      />
      <button
        type="submit"
        className="self-start px-8 py-3.5 rounded-xl font-bold text-base text-white transition-all duration-200 hover:-translate-y-0.5"
        style={{
          fontFamily: "'Syne', sans-serif",
          background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
          boxShadow: sent ? "0 0 0 3px rgba(6,182,212,.4)" : "0 8px 24px rgba(79,70,229,.3)",
        }}
      >
        {sent ? "Message envoyé ✅" : "Envoyer le message ✈️"}
      </button>
    </form>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────
export default function DataZara() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = ["home","services","about","process","contact"];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    }).filter(Boolean);
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const navLinks = [
    { href: "home", label: "Home" },
    { href: "services", label: "Services" },
    { href: "about", label: "À propos" },
    { href: "process", label: "Process" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const gradientText = {
    background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  const services = [
    { icon: <Bot size={28} color="white" />, title: "Intelligence Artificielle", desc: "Des solutions IA sur mesure pour automatiser vos processus, personnaliser l'expérience client et générer de la valeur à partir de vos données." },
    { icon: <Zap size={28} color="white" />, title: "Automatisation", desc: "Experts en IA, analyse et automatisation avancée pour transformer vos flux de travail et maximiser votre efficacité opérationnelle." },
    { icon: <BarChart2 size={28} color="white" />, title: "Data & Analytics", desc: "DATA ZARA combine expertise, innovation et smart data pour vous offrir des solutions analytiques puissantes et des insights actionnables." },
    { icon: <Globe size={28} color="white" />, title: "Développement Digital", desc: "De la conception au déploiement, nous créons des applications web et mobiles robustes, scalables et orientées performance." },
  ];

  return (
    <>
      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; }
        @keyframes blob {
          0%,100% { transform: scale(1) translate(0,0); }
          50% { transform: scale(1.1) translate(20px,-20px); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse {
          0%,100% { filter: drop-shadow(0 0 30px rgba(79,70,229,.5)); }
          50% { filter: drop-shadow(0 0 60px rgba(6,182,212,.6)); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to { opacity:1; transform:translateY(0); }
        }
        .fade-up { animation: fadeUp .7s ease both; }
        .fade-up-1 { animation: fadeUp .7s .15s ease both; }
        .fade-up-2 { animation: fadeUp .7s .30s ease both; }
      `}</style>

      <div style={{ background: "#f0f5ff", color: "#0f172a", overflowX: "hidden" }}>

        {/* ── NAV ─────────────────────────────────────── */}
        <nav
          className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-[6%] h-[68px] transition-all duration-300"
          style={{
            background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.85)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          {/* Logo */}
            <button onClick={() => scrollTo("home")} className="flex items-center gap-2.5 bg-transparent border-0 cursor-pointer">
                <img src="/logo.png" alt="DATA ZARA" style={{ height: 38 }} />
            </button>

          {/* Desktop links */}
          <ul className="hidden md:flex list-none gap-8 items-center m-0 p-0">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <button
                  onClick={() => scrollTo(href)}
                  className="text-sm font-medium transition-colors duration-200 bg-transparent border-0 cursor-pointer"
                  style={{ color: activeSection === href ? "#4f46e5" : "#64748b" }}
                >
                  {label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollTo("contact")}
                className="text-sm font-semibold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-85"
                style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {[0,1,2].map(i => (
              <span key={i} className="block w-5 h-0.5 bg-slate-600 transition-all" />
            ))}
          </button>

          {/* Mobile dropdown */}
          {mobileOpen && (
            <div className="absolute top-[68px] left-0 w-full bg-white border-t border-[#e2e8f0] shadow-lg flex flex-col p-4 gap-3">
              {navLinks.map(({ href, label }) => (
                <button key={href} onClick={() => scrollTo(href)} className="text-left text-sm font-medium text-slate-700 bg-transparent border-0 cursor-pointer py-1">{label}</button>
              ))}
              <button onClick={() => scrollTo("contact")} className="text-sm font-semibold px-4 py-2 rounded-full text-white w-fit" style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}>Contact</button>
            </div>
          )}
        </nav>

        {/* ── HERO ──────────────────────────────────────── */}
        <section
          id="home"
          className="relative min-h-screen pt-[120px] pb-20 px-[6%] grid items-center gap-12 overflow-hidden"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          <BlobBg />

          <div className="relative z-10">
            <h1
              className="fade-up font-extrabold leading-[1.15]"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", color: "#0f172a" }}
            >
              On transforme vos idées en{" "}
              <span style={gradientText}>solutions digitales</span>
            </h1>
            <p
              className="fade-up-1 mt-5 mb-8 text-base leading-[1.7] max-w-[420px]"
              style={{ color: "#64748b" }}
            >
              Experts en IA, automatisation et data pour accélérer votre croissance et propulser votre business vers l'avenir.
            </p>
            <div className="fade-up-2 flex gap-4 flex-wrap">
              <button
                onClick={() => scrollTo("services")}
                className="px-6 py-3 rounded-full text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)", boxShadow: "0 8px 24px rgba(79,70,229,.35)" }}
              >
                Découvrir nos services
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-full text-base font-semibold transition-all duration-200 hover:bg-[#4f46e5] hover:text-white"
                style={{ border: "2px solid #4f46e5", color: "#4f46e5", background: "transparent" }}
              >
                Contactez-nous
              </button>
            </div>
          </div>

          {/* Brain visual — hidden on mobile */}
          <div className="relative z-10 hidden md:flex items-center justify-center">
            <div className="relative" style={{ width: 420, height: 360 }}>
              <FloatNode size={12} style={{ top: "10%", right: "10%", animationDelay: "0s" }} />
              <FloatNode size={8}  style={{ top: "70%", left: "5%",  animationDelay: "1s" }} />
              <FloatNode size={16} style={{ bottom: "15%", right: "20%", animationDelay: "2s" }} />
              <FloatNode size={6}  style={{ top: "40%", right: "5%",  animationDelay: ".5s" }} />
              <div
                className="w-full h-full flex items-center justify-center rounded-full"
                style={{
                  background: "radial-gradient(ellipse at 40% 40%, rgba(79,70,229,.15), transparent 70%), radial-gradient(ellipse at 70% 70%, rgba(6,182,212,.12), transparent 60%)",
                }}
              >
                <BrainSVG />
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ────────────────────────────────── */}
        <section id="services" className="py-[90px] px-[6%] bg-white">
          <h2
            className="font-extrabold text-center mb-12"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#0f172a" }}
          >
            Nos <span style={gradientText}>Services</span>
          </h2>
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {services.map((s, i) => <ServiceCard key={i} {...s} />)}
          </div>
        </section>

        {/* ── ABOUT ───────────────────────────────────── */}
        <section
          id="about"
          className="py-[90px] px-[6%] grid gap-16 items-center"
          style={{ background: "#f0f5ff", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <AboutVideo />

          <div>
            <h2
              className="font-extrabold mb-4"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#0f172a" }}
            >
              Qui <span style={gradientText}>sommes-nous ?</span>
            </h2>
            <p className="text-[.95rem] leading-[1.75] mb-4" style={{ color: "#64748b" }}>
              DATA ZARA, c'est une équipe de passionnés du digital qui met son expertise en IA, automatisation et analytics au service de votre croissance.
            </p>
            <p className="text-[.95rem] leading-[1.75]" style={{ color: "#64748b" }}>
              Nous croyons en l'innovation dirigée par les données : chaque solution que nous construisons est personnalisée, mesurable et conçue pour générer un impact réel sur votre business.
            </p>
            <div className="flex gap-8 mt-6">
              {[["50+","Projets livrés"],["98%","Satisfaction client"],["5+","Années d'expertise"]].map(([num, label]) => (
                <div key={label} className="text-center">
                  <div className="font-extrabold text-4xl mb-1" style={{ fontFamily: "'Syne', sans-serif", ...gradientText }}>{num}</div>
                  <div className="text-xs" style={{ color: "#64748b" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ─────────────────────────────────── */}
        <section id="process" className="py-[90px] px-[6%] bg-white">
          <h2
            className="font-extrabold text-center mb-12"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#0f172a" }}
          >
            Notre <span style={gradientText}>Process</span>
          </h2>
          <div className="flex items-center justify-center flex-wrap">
            {[
              [<Search size={28} color="white" />,"Analyse"],[<Paintbrush size={28} color="white" />,"Conception"],[<Rocket size={28} color="white" />,"Déploiement"],[<Settings2 size={28} color="white" />,"Optimisation"]
            ].map(([icon, label], i, arr) => (
              <div key={label} className="flex items-center">
                <Step icon={icon} label={label} />
                {i < arr.length - 1 && (
                  <span className="hidden md:block text-2xl pb-8 opacity-50" style={{ color: "#3b82f6" }}>›</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────── */}
        <section
          id="cta"
          className="relative py-[90px] px-[6%] text-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
          />
          <p className="relative text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(255,255,255,.65)" }}>
            Call To Action
          </p>
          <h2
            className="relative font-extrabold text-white mb-6"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Prêt à automatiser<br />votre business ?
          </h2>
          <button
            onClick={() => scrollTo("contact")}
            className="relative inline-block px-9 py-4 rounded-full text-base font-bold transition-all duration-200 hover:-translate-y-1"
            style={{ background: "white", color: "#4f46e5", boxShadow: "0 8px 32px rgba(0,0,0,.15)" }}
          >
            Contactez-nous →
          </button>
        </section>

        {/* ── CONTACT ─────────────────────────────────── */}
        <section id="contact" className="py-[90px] px-[6%]" style={{ background: "#f0f5ff" }}>
          <h2
            className="font-extrabold text-center mb-12"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#0f172a" }}
          >
            Nous <span style={gradientText}>Contacter</span>
          </h2>
          <div className="grid gap-16 items-start" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            <div>
              <h3 className="font-bold text-2xl mb-4" style={{ fontFamily: "'Syne', sans-serif", color: "#0f172a" }}>
                Parlons de votre projet
              </h3>
              <p className="text-[.95rem] leading-[1.7] mb-6" style={{ color: "#64748b" }}>
                Vous avez un projet en tête ? Notre équipe est disponible pour étudier votre besoin et vous proposer une solution adaptée.
              </p>
              {[
                [<Mail size={16} color="white" />,"contact@datazara.com"],
                [<Phone size={16} color="white" />,"+057 623 57 58"],
                [<MapPin size={16} color="white" />,"Adresse Claim Street, Ghik As Zara"],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
                  >{icon}</div>
                  <span className="text-sm" style={{ color: "#64748b" }}>{text}</span>
                </div>
              ))}
            </div>
            <ContactForm />
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────── */}
        <footer className="px-[6%] pt-12 pb-7" style={{ background: "#0f172a", color: "rgba(255,255,255,.65)" }}>
          <div className="grid gap-10 mb-10" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
            <div>
              <div className="flex items-center gap-2.5 mb-4 font-extrabold text-white text-xl" style={{ fontFamily: "'Syne', sans-serif" }}>
                <div
                  className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-white font-black text-base"
                  style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
                >DZ</div>
                DATA <strong>ZARA</strong>
              </div>
              <p className="text-[.85rem] leading-[1.7] max-w-[220px]">
                Experts en IA, automatisation et data pour accélérer votre croissance digitale.
              </p>
            </div>

            <div>
              <h5 className="font-bold text-sm text-white mb-4 uppercase tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>Navigation</h5>
              <ul className="list-none space-y-2">
                {["home","services","about","process"].map(id => (
                  <li key={id}>
                    <button onClick={() => scrollTo(id)} className="text-[.85rem] bg-transparent border-0 cursor-pointer transition-colors hover:text-[#06b6d4]" style={{ color: "rgba(255,255,255,.55)" }}>
                      {id.charAt(0).toUpperCase() + id.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-sm text-white mb-4 uppercase tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>Services</h5>
              <ul className="list-none space-y-2">
                {["Intelligence Artificielle","Automatisation","Data & Analytics","Développement Digital"].map(s => (
                  <li key={s}><span className="text-[.85rem]" style={{ color: "rgba(255,255,255,.55)" }}>{s}</span></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-sm text-white mb-4 uppercase tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>Contact</h5>
              <div className="space-y-2 text-[.85rem]" style={{ color: "rgba(255,255,255,.65)" }}>
                <p className="flex items-center gap-2"><Mail size={13} /> contact@datazara.com</p>
                <p className="flex items-center gap-2"><Phone size={13} /> +057 623 57 58</p>
                <p className="flex items-center gap-2"><MapPin size={13} /> Adresse Claim Street, Ghik As Zara</p>
              </div>
            </div>
          </div>

          <div
            className="pt-6 flex justify-between items-center flex-wrap gap-4"
            style={{ borderTop: "1px solid rgba(255,255,255,.08)" }}
          >
            <p className="text-xs">© 2025 DATA ZARA. Tous droits réservés.</p>
            <div className="flex gap-6">
              {["Mentions légales","Privacy Policy"].map(l => (
                <button key={l} className="text-xs bg-transparent border-0 cursor-pointer" style={{ color: "rgba(255,255,255,.4)" }}>{l}</button>
              ))}
            </div>
            <div className="flex gap-3">
              {[["Instagram"],["LinkedIn"],["Twitter"],["GitHub"]].map(([title]) => (
                <button
                  key={title}
                  title={title}
                  className="w-[34px] h-[34px] rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:scale-105"
                  style={{ background: "rgba(255,255,255,.08)", color: "rgba(255,255,255,.55)" }}
                >
                  {title.slice(0, 2)}
                </button>
              ))}
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}