import { useState, useEffect, useRef } from "react";

/* ─── Real assets from onehorizonproductions.com ────── */
const LOGO_WHITE = "https://onehorizonproductions.com/wp-content/uploads/2023/01/Logo-White-e1694184157273.png";
const LOGO_OHP = "https://onehorizonproductions.com/wp-content/uploads/2025/12/OHP-logo.png";
const HERO_VIDEO = "https://onehorizonproductions.com/wp-content/uploads/2024/08/OHP-Banner-video.mp4";
const SEC2 = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Section-2.webp";
const SEC3 = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Section-3.webp";
const SEC4 = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Section-4.webp";
const SEC5 = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Section-5.webp";
const ATELIER = "https://onehorizonproductions.com/wp-content/uploads/2024/08/6.-The-atelier-section.webp";
const RAGINI_VID = "https://onehorizonproductions.com/wp-content/uploads/2024/08/ragini-video.mp4";
const ORN_WEDDING = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Wedding-Photography-Rudraksham.png";
const ORN_PRE = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Pre-Wedding-Kamalam.png";
const ORN_BRIDE = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Bride-Annam.png";
const ORN_GROOM = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Groom-Iruthalaipakshi.png";
const ORN_COUPLE = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Couple-Manga.png";
const RAGINI_SVG = "https://onehorizonproductions.com/wp-content/uploads/2024/08/Homepage-contact-us-about-us-ragini.svg";

/* ─── Palette ─────────────────────────────────────── */
const maroon = "#7A0026";
const white = "#FFFFFF";
const offwhite = "#F5F5F3";
const dark = "#111111";
const ornClr = "#A47060";

/* ─── White separator bar ─────────────────────────── */
function WhiteBar({ img, size = 52 }) {
  return (
    <div style={{ background: offwhite, display: "flex", alignItems: "center", justifyContent: "center", padding: "18px 0" }}>
      {img
        ? <img src={img} alt="" style={{ width: size, height: size, objectFit: "contain", opacity: .9 }} />
        : <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          {[0, 45, 90, 135].map((a, i) => (
            <ellipse key={i} cx="18" cy="18" rx="2.5" ry="8" fill={ornClr} opacity=".5" transform={`rotate(${a} 18 18)`} />
          ))}
          <circle cx="18" cy="18" r="2.5" fill={ornClr} opacity=".8" />
        </svg>}
    </div>
  );
}

/* ─── Full-bleed category section ─────────────────── */
function CategorySection({ img, video, label, height = "100svh" }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ position: "relative", height, minHeight: 400, overflow: "hidden", background: dark }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {video
        ? <video autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.62)", transition: "transform .9s", transform: hov ? "scale(1.04)" : "scale(1)" }}>
          <source src={video} type="video/mp4" />
        </video>
        : <img src={img} alt={label} loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.62)", transition: "transform .9s", transform: hov ? "scale(1.04)" : "scale(1.0)" }} />
      }
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: "clamp(60px,10vh,120px)", gap: 18, textAlign: "center" }}>
        <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(26px,4vw,52px)", fontWeight: 400, letterSpacing: "0.25em", color: white, textTransform: "uppercase" }}>{label}</p>
        <button
          style={{ padding: "11px 34px", border: "1px solid rgba(255,255,255,.75)", background: "transparent", color: white, fontSize: 10, letterSpacing: "0.25em", fontFamily: "'Jost',sans-serif", fontWeight: 300, textTransform: "uppercase", transition: "all .3s", cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.15)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          EXPLORE
        </button>
      </div>
    </div>
  );
}

/* ─── Fade-in on scroll ────────────────────────────── */
function FadeUp({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: `opacity .8s ease ${delay}ms, transform .8s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ─── Packages ─────────────────────────────────────── */
const PACKAGES = [
  {
    name: "SILVER",
    price: "₹80,000",
    tag: "Getting Started",
    note: "Starting from",
    features: ["Traditional Photography", "Candid Photography", "1 Photographer", "Traditional Videography", "Online Gallery Delivery", "Basic Editing"],
    highlight: false,
  },
  {
    name: "GOLD",
    price: "₹1,50,000",
    tag: "Most Popular",
    note: "Starting from",
    features: ["Everything in Silver", "2 Photographers", "Candid Videography", "Drone Cinematography", "Highlight Film (5 min)", "Fine Art Photobook", "360° Spinny Booth"],
    highlight: true,
  },
  {
    name: "PLATINUM",
    price: "₹3,00,000",
    tag: "Complete Legacy",
    note: "Starting from",
    features: ["Everything in Gold", "3-Day Full Coverage", "Cinematic Film (10 min)", "Live Web Streaming", "Hand-Bound Album", "Digital Wedding Invite", "Dedicated Roadie Team"],
    highlight: false,
  },
];

const TESTIMONIALS = [
  { q: "The way they captured every emotion — I had tears looking at my own photos. Truly beyond photography.", a: "Shweta & Rohit", l: "Bangalore" },
  { q: "Not once did they feel intrusive. The photos tell our full story without us even noticing a camera.", a: "Priya & Arjun", l: "Mumbai" },
  { q: "Delivered within 28 days, every image a masterpiece. Absolutely exceeded our expectations.", a: "Kavya & Nikhil", l: "Hyderabad" },
];

/* ══════════════════════════════════════════════════ */
export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tIdx, setTIdx] = useState(0);
  const [hovBrides, setHovBrides] = useState(false);
  const navLinks = ["Weddings", "Pre-weddings", "Brides", "Grooms", "About us", "Contact us"];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTIdx(i => (i + 1) % 3), 5000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setNavOpen(false); };

  return (
    <div style={{ background: white, color: dark, fontFamily: "'Jost','Segoe UI',sans-serif", fontWeight: 300, minHeight: "100vh", overflowX: "hidden" }}>

      {/* ─ GLOBAL STYLES ─ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@200;300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        img{display:block;} button{cursor:pointer;font-family:inherit;background:none;border:none;}
        textarea,input{font-family:inherit;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:${ornClr};border-radius:4px;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

        /* NAV */
        .oh-nav{
          position:fixed;top:0;left:0;right:0;z-index:500;
          display:flex;flex-direction:column;align-items:center;
          padding:12px 0 8px;
          transition:background .4s,box-shadow .4s;
        }
        .oh-nav.scrolled{background:rgba(255,255,255,.97);box-shadow:0 1px 0 rgba(0,0,0,.09);}
        .oh-nav-logo{display:block;height:64px;object-fit:contain;margin-bottom:6px;}
        .oh-nav-links{display:flex;gap:40px;list-style:none;align-items:center;}
        .oh-nav-link{
          font-size:16px;font-weight:500;letter-spacing:2px;text-transform:capitalize;
          color:rgba(255,255,255,.78);transition:color .3s;border:none;background:none;padding:0;
        }
        .oh-nav.scrolled .oh-nav-link{color:rgba(0,0,0,.55);}
        .oh-nav-link:hover,.oh-nav.scrolled .oh-nav-link:hover{color:${ornClr}!important;}
        .oh-burger{display:none;flex-direction:column;gap:5px;position:absolute;right:20px;top:28px;padding:4px;}
        .oh-burger span{display:block;width:22px;height:1.5px;background:${white};transition:all .3s;}
        .oh-nav.scrolled .oh-burger span{background:${dark};}

        /* BRIDES 3-col */
        .brides-grid{display:grid;grid-template-columns:1fr 1fr 1fr;height:clamp(300px,68vw,680px);}

        /* RAGINI 3-col */
        .ragini-grid{display:grid;grid-template-columns:1fr 1fr 1fr;height:clamp(260px,55vw,560px);}

        /* PRICING */
        .pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);}

        /* FOOTER LINKS */
        .footer-links{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;}

        /* ABOUT GRID */
        .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;}

        @media(max-width:860px){
          .oh-nav-links{display:none!important;}
          .oh-burger{display:flex!important;}
          .brides-grid{grid-template-columns:1fr;height:auto;}
          .brides-grid>div{height:55vw!important;min-height:220px;}
          .ragini-grid{grid-template-columns:1fr;height:auto;}
          .ragini-grid>div{height:55vw!important;min-height:220px;}
          .pricing-grid{grid-template-columns:1fr;}
          .footer-links{grid-template-columns:1fr 1fr;gap:24px;}
          .about-grid{grid-template-columns:1fr;gap:28px;}
        }
        @media(max-width:520px){
          .footer-links{grid-template-columns:1fr;}
        }
      `}</style>

      {/* ─ MOBILE OVERLAY ─ */}
      {navOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,10,10,.97)", zIndex: 490, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          <button onClick={() => setNavOpen(false)} style={{ position: "absolute", top: 22, right: 22, fontSize: 26, color: white }}>✕</button>
          <img src={LOGO_WHITE} alt="One Horizon" style={{ height: 60, objectFit: "contain", marginBottom: 16, opacity: .9 }} />
          {navLinks.map(l => (
            <button key={l} style={{ fontSize: 15, letterSpacing: "3px", textTransform: "capitalize", color: white }}
              onClick={() => scrollTo(l.toLowerCase().replace(/\s+/g, "-"))}>{l}</button>
          ))}
          <button onClick={() => scrollTo("pricing")}
            style={{ marginTop: 12, padding: "11px 32px", border: `1px solid ${ornClr}`, color: ornClr, fontSize: 10, letterSpacing: "3px", textTransform: "uppercase" }}>
            GET A QUOTE
          </button>
        </div>
      )}

      {/* ════════════════════════════════════════
          NAV
      ════════════════════════════════════════ */}
      <nav className={`oh-nav${scrolled ? " scrolled" : ""}`}>
        <img src={scrolled ? LOGO_OHP : LOGO_WHITE} alt="One Horizon Productions"
          className="oh-nav-logo" onClick={() => scrollTo("top")}
          style={{ filter: scrolled ? "none" : "none" }} />
        <ul className="oh-nav-links">
          {navLinks.map(l => (
            <li key={l}>
              <button className="oh-nav-link"
                onClick={() => scrollTo(l.toLowerCase().replace(/\s+/g, "-"))}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="oh-burger" onClick={() => setNavOpen(true)} aria-label="Menu" style={{ display: "flex" }}>
          <span /><span /><span />
        </button>
      </nav>

      {/* ════════════════════════════════════════
          HERO — Real video from reference site
      ════════════════════════════════════════ */}
      <section id="top" style={{ position: "relative", height: "100svh", minHeight: 500, overflow: "hidden", background: dark }}>
        <video autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.65)" }}>
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.18)" }} />
        {/* Bottom headline */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 24px clamp(40px,8vh,90px)", textAlign: "center", animation: "fadeUp 1.2s ease .4s both" }}>
          <h1 style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(20px,4.2vw,54px)", fontWeight: 400, letterSpacing: "0.22em", color: white, textTransform: "uppercase", lineHeight: 1.1 }}>
            BEYOND WEDDING PHOTOGRAPHY
          </h1>
        </div>
      </section>

      {/* ════════════════════════════════════════
          ATELIER INTRO — Ornament + tagline
      ════════════════════════════════════════ */}
      <div style={{ background: offwhite, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "28px 24px" }}>
        <img src={ORN_WEDDING} alt="" style={{ width: 48, height: 48, objectFit: "contain", opacity: .85 }} />
        <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(14px,1.8vw,20px)", fontWeight: 400, letterSpacing: "0.06em", color: dark, marginTop: 14, textAlign: "center" }}>
          The Atelier of Unforgettable Moments
        </p>
      </div>

      {/* ════════════════════════════════════════
          WEDDINGS — Section-2.webp
      ════════════════════════════════════════ */}
      <section id="weddings">
        <CategorySection img={SEC2} label="WEDDINGS" height="100svh" />
      </section>

      <WhiteBar img={ORN_PRE} size={48} />

      {/* ════════════════════════════════════════
          PRE-WEDDINGS — Section-3.webp
      ════════════════════════════════════════ */}
      <section id="pre-weddings">
        <CategorySection img={SEC3} label="PRE-WEDDINGS" height="100svh" />
      </section>

      <WhiteBar img={ORN_BRIDE} size={48} />

      {/* ════════════════════════════════════════
          BRIDES — 3-col triptych (Section-4)
      ════════════════════════════════════════ */}
      <section id="brides" style={{ position: "relative", height: "clamp(300px,68vw,680px)", overflow: "hidden", background: dark }}
        onMouseEnter={() => setHovBrides(true)} onMouseLeave={() => setHovBrides(false)}>
        {/* Full-width center with overlay */}
        <img src={SEC4} alt="Brides" loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", filter: "brightness(.5)", transition: "transform .9s", transform: hovBrides ? "scale(1.04)" : "scale(1)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: "clamp(60px,10vh,120px)", gap: 18 }}>
          <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(24px,3.5vw,46px)", fontWeight: 400, letterSpacing: "0.25em", color: white }}>BRIDES</p>
          <button style={{ padding: "11px 34px", border: "1px solid rgba(255,255,255,.75)", background: "transparent", color: white, fontSize: 10, letterSpacing: "0.25em", fontFamily: "'Jost',sans-serif", transition: "all .3s", textTransform: "uppercase" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.15)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>EXPLORE</button>
        </div>
      </section>

      <WhiteBar img={ORN_GROOM} size={48} />

      {/* ════════════════════════════════════════
          GROOMS — Section-5.webp
      ════════════════════════════════════════ */}
      <section id="grooms">
        <CategorySection img={SEC5} label="GROOMS" height="100svh" />
      </section>

      <WhiteBar img={ORN_COUPLE} size={48} />

      {/* ════════════════════════════════════════
          RAGINI PRAJWAL — Real video 3-col
      ════════════════════════════════════════ */}
      <section style={{ position: "relative", height: "clamp(260px,55vw,560px)", overflow: "hidden", background: dark }}>
        {/* Center — video with label */}
        <video autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.52)" }}>
          <source src={RAGINI_VID} type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: "clamp(60px,10vh,120px)", gap: 18 }}>
          <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(18px,2.5vw,34px)", fontWeight: 400, letterSpacing: "0.2em", color: white, textAlign: "center", lineHeight: 1.3 }}>
            RAGINI<br />PRAJWAL
          </p>
          <button style={{ padding: "11px 34px", border: "1px solid rgba(255,255,255,.75)", background: "transparent", color: white, fontSize: 10, letterSpacing: "0.25em", fontFamily: "'Jost',sans-serif", transition: "all .3s", textTransform: "uppercase" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.15)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>EXPLORE</button>
        </div>
      </section>

      {/* "Beyond Photography" bar */}
      <div style={{ background: offwhite, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, padding: "18px 24px" }}>
        <img src={ORN_WEDDING} alt="" style={{ width: 36, height: 36, objectFit: "contain", opacity: .75 }} />
        <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(12px,1.5vw,16px)", letterSpacing: "0.1em", color: dark, opacity: .62, textAlign: "center" }}>
          One Horizon Productions &nbsp;|&nbsp; Beyond Photography
        </p>
        <img src={ORN_WEDDING} alt="" style={{ width: 36, height: 36, objectFit: "contain", opacity: .75, transform: "scaleX(-1)" }} />
      </div>

      {/* ════════════════════════════════════════
          THE ATELIER — Real image
      ════════════════════════════════════════ */}
      <section>
        <CategorySection img={ATELIER} label="THE ATELIER" height="90svh" />
      </section>

      {/* ════════════════════════════════════════
          ABOUT / RAGINI SVG SECTION
      ════════════════════════════════════════ */}
      <section id="about-us" style={{ padding: "72px 48px", background: offwhite }}>
        <div className="about-grid" style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeUp>
            <h2 style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 400, letterSpacing: "0.06em", color: dark, lineHeight: 1.2, marginBottom: 22 }}>
              We go beyond<br />what's visible.
            </h2>
            <p style={{ fontSize: 13, color: "rgba(10,10,10,.5)", lineHeight: 2, marginBottom: 14 }}>
              One Horizon Productions is a boutique wedding photography and filmmaking studio based in Bangalore, India. With over 20 years of experience, we've documented love stories across India and worldwide.
            </p>
            <p style={{ fontSize: 13, color: "rgba(10,10,10,.5)", lineHeight: 2 }}>
              We believe the best photographs happen when you forget we're there — which is exactly what we work toward on every wedding day.
            </p>
          </FadeUp>
          <FadeUp delay={100}>
            <img src={RAGINI_SVG} alt="About One Horizon" style={{ width: "100%", height: "auto", maxHeight: 360, objectFit: "contain" }} />
          </FadeUp>
        </div>
      </section>

      <WhiteBar img={ORN_PRE} size={44} />

      {/* ════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════ */}
      <section style={{ padding: "68px 24px", background: white, textAlign: "center" }}>
        <FadeUp>
          <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: ornClr, marginBottom: 8 }}>Kind Words</p>
          <h2 style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(24px,4vw,40px)", fontWeight: 400, letterSpacing: "0.06em", color: dark, marginBottom: 44 }}>What Our Couples Say</h2>
        </FadeUp>
        <div style={{ maxWidth: 680, margin: "0 auto", minHeight: 130, position: "relative" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ position: i === 0 ? "relative" : "absolute", inset: 0, opacity: tIdx === i ? 1 : 0, transition: "opacity .9s ease", pointerEvents: tIdx === i ? "auto" : "none" }}>
              <div style={{ fontSize: 48, fontFamily: "'EB Garamond',serif", color: ornClr, opacity: .35, lineHeight: 1, marginBottom: 4 }}>"</div>
              <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(16px,2.2vw,22px)", fontStyle: "italic", fontWeight: 400, color: dark, lineHeight: 1.85, marginBottom: 18 }}>"{t.q}"</p>
              <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: ornClr }}>— {t.a}, {t.l}</p>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 34 }}>
          {[0, 1, 2].map(i => (
            <button key={i} onClick={() => setTIdx(i)} style={{ width: tIdx === i ? 24 : 8, height: 8, borderRadius: 4, background: tIdx === i ? ornClr : "rgba(164,112,96,.3)", border: "none", transition: "all .4s", cursor: "pointer" }} />
          ))}
        </div>
      </section>

      <WhiteBar img={ORN_BRIDE} size={44} />

      {/* ════════════════════════════════════════
          PRICING
      ════════════════════════════════════════ */}
      <section id="pricing" style={{ padding: "72px 40px", background: offwhite }}>
        <FadeUp style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: ornClr, marginBottom: 10 }}>Investment</p>
          <h2 style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(28px,4.5vw,52px)", fontWeight: 400, letterSpacing: "0.08em", color: dark, lineHeight: 1.1 }}>Our Packages</h2>
          <p style={{ fontSize: 12, color: "rgba(10,10,10,.4)", marginTop: 12 }}>All packages include delivery within 30 days. GST applicable.</p>
        </FadeUp>

        <div className="pricing-grid" style={{ maxWidth: 1080, margin: "0 auto", border: "1px solid rgba(0,0,0,.1)" }}>
          {PACKAGES.map((pkg, i) => (
            <FadeUp key={pkg.name} delay={i * 100} style={{ display: "contents" }}>
              <div style={{ padding: "48px 36px", borderRight: i < 2 ? "1px solid rgba(0,0,0,.1)" : "none", background: pkg.highlight ? dark : white, position: "relative" }}>
                {pkg.highlight && (
                  <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", background: ornClr, color: white, fontSize: 8, letterSpacing: "3px", textTransform: "uppercase", padding: "5px 20px", whiteSpace: "nowrap" }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ textAlign: "center", marginBottom: 28, paddingTop: pkg.highlight ? 14 : 0 }}>
                  <p style={{ fontSize: 9, letterSpacing: "4px", textTransform: "uppercase", color: ornClr, marginBottom: 10 }}>{pkg.name}</p>
                  <p style={{ fontSize: 10, color: pkg.highlight ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.38)", marginBottom: 14 }}>{pkg.note}</p>
                  <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(34px,4.5vw,52px)", fontWeight: 400, lineHeight: 1, color: pkg.highlight ? white : dark }}>{pkg.price}</div>
                  <p style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: ornClr, marginTop: 6 }}>{pkg.tag}</p>
                </div>
                <div style={{ height: 1, background: pkg.highlight ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.1)", marginBottom: 22 }} />
                <ul style={{ listStyle: "none", marginBottom: 32 }}>
                  {pkg.features.map(f => (
                    <li key={f} style={{ fontSize: 12, color: pkg.highlight ? "rgba(255,255,255,.5)" : "rgba(10,10,10,.55)", padding: "10px 0", borderBottom: `1px solid ${pkg.highlight ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.06)"}`, display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: ornClr, fontSize: 10, flexShrink: 0 }}>◆</span>{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => scrollTo("contact-us")}
                  style={{ display: "block", width: "100%", padding: "14px", background: "transparent", border: `1px solid ${pkg.highlight ? ornClr : dark}`, color: pkg.highlight ? ornClr : dark, fontSize: 9, letterSpacing: "3px", textTransform: "uppercase", transition: "all .3s", fontFamily: "'Jost',sans-serif" }}
                  onMouseEnter={e => { e.currentTarget.style.background = ornClr; e.currentTarget.style.color = white; e.currentTarget.style.borderColor = ornClr; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = pkg.highlight ? ornClr : dark; e.currentTarget.style.borderColor = pkg.highlight ? ornClr : dark; }}>
                  GET A QUOTE
                </button>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={200} style={{ maxWidth: 1080, margin: "14px auto 0" }}>
          <div style={{ padding: "16px 28px", border: "1px solid rgba(0,0,0,.1)", background: white, textAlign: "center" }}>
            <p style={{ fontSize: 11, color: "rgba(10,10,10,.45)" }}>
              <span style={{ fontSize: 9, letterSpacing: "3px", textTransform: "uppercase", color: ornClr }}>Add-ons: </span>
              Drone Shoot · Live Web Streaming · 360° Spinny Booth · Digital Wedding Invite · BTS Coverage · Photo Book
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ════════════════════════════════════════
          CONTACT
      ════════════════════════════════════════ */}
      <section id="contact-us" style={{ padding: "72px 48px", background: white }}>
        <FadeUp style={{ textAlign: "center", marginBottom: 44 }}>
          <p style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: ornClr, marginBottom: 10 }}>Contact Us</p>
          <h2 style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 400, letterSpacing: "0.08em", color: dark }}>Let's Create Your Story</h2>
        </FadeUp>
        <form onSubmit={e => { e.preventDefault(); alert("Thank you! We'll be in touch within 24 hours."); }}
          style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[["Your Name", "text"], ["Email Address", "email"], ["Phone Number", "tel"], ["Wedding Date", "date"]].map(([pl, type]) => (
              <input key={pl} type={type} placeholder={pl}
                style={{ padding: "14px 16px", border: "1px solid rgba(0,0,0,.15)", fontSize: 12, color: dark, background: offwhite, outline: "none", transition: "border-color .3s" }}
                onFocus={e => e.target.style.borderColor = ornClr}
                onBlur={e => e.target.style.borderColor = "rgba(0,0,0,.15)"} />
            ))}
          </div>
          <textarea placeholder="Tell us about your wedding…" rows={4}
            style={{ padding: "14px 16px", border: "1px solid rgba(0,0,0,.15)", fontSize: 12, color: dark, background: offwhite, outline: "none", resize: "vertical", transition: "border-color .3s" }}
            onFocus={e => e.target.style.borderColor = ornClr}
            onBlur={e => e.target.style.borderColor = "rgba(0,0,0,.15)"} />
          <button type="submit"
            style={{ padding: "15px", background: dark, color: white, fontSize: 10, letterSpacing: "3.5px", textTransform: "uppercase", border: "none", transition: "background .3s", fontFamily: "'Jost',sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.background = ornClr}
            onMouseLeave={e => e.currentTarget.style.background = dark}>
            SEND MESSAGE
          </button>
        </form>
      </section>

      {/* ════════════════════════════════════════
          FOOTER — Deep maroon
      ════════════════════════════════════════ */}
      <footer style={{ background: maroon, padding: "56px 48px 28px" }}>
        <div className="footer-links" style={{ marginBottom: 44 }}>
          {/* Brand col */}
          <div>
            <img src={LOGO_WHITE} alt="One Horizon Productions" style={{ height: 72, objectFit: "contain", marginBottom: 16, opacity: .9 }} />
            <p style={{ fontSize: 11, color: "rgba(255,255,255,.38)", lineHeight: 1.9, maxWidth: 200 }}>
              Highly experienced wedding photographers in Bangalore, India covering Pre-wedding, Engagement, Weddings and Receptions across India.
            </p>
          </div>
          {/* The Atelier */}
          <div>
            <p style={{ fontSize: 9, letterSpacing: "3px", textTransform: "uppercase", color: "rgba(255,255,255,.45)", marginBottom: 16 }}>The Atelier</p>
            {["Brides", "Grooms", "Ceremonies", "Wedding", "Pre-Wedding"].map(l => (
              <p key={l} style={{ fontSize: 11, color: "rgba(255,255,255,.38)", marginBottom: 10, cursor: "pointer", transition: "color .3s" }}
                onMouseEnter={e => e.currentTarget.style.color = white}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.38)"}>{l}</p>
            ))}
          </div>
          {/* Beyond Photography */}
          <div>
            <p style={{ fontSize: 9, letterSpacing: "3px", textTransform: "uppercase", color: "rgba(255,255,255,.45)", marginBottom: 16 }}>Beyond Photography</p>
            {["Wedding Planners in Bangalore", "Wedding Decorators", "Wedding Caterers", "Bridal Makeup Artists", "Sound & DJ Services"].map(l => (
              <p key={l} style={{ fontSize: 11, color: "rgba(255,255,255,.38)", marginBottom: 10, cursor: "pointer", transition: "color .3s" }}
                onMouseEnter={e => e.currentTarget.style.color = white}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.38)"}>{l}</p>
            ))}
          </div>
          {/* Quick Links */}
          <div>
            <p style={{ fontSize: 9, letterSpacing: "3px", textTransform: "uppercase", color: "rgba(255,255,255,.45)", marginBottom: 16 }}>Quick Links</p>
            {["About Us", "Blogs", "Contact Us", "Pricing", "Wedding Poses", "Wedding Venues"].map(l => (
              <p key={l} style={{ fontSize: 11, color: "rgba(255,255,255,.38)", marginBottom: 10, cursor: "pointer", transition: "color .3s" }}
                onMouseEnter={e => e.currentTarget.style.color = white}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.38)"}>{l}</p>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {[["📷", "Instagram"], ["📘", "Facebook"], ["▶", "YouTube"], ["💬", "WhatsApp"], ["🎨", "Behance"]].map(([icon, label]) => (
              <button key={label} title={label}
                style={{ fontSize: 15, color: "rgba(255,255,255,.42)", transition: "color .3s" }}
                onMouseEnter={e => e.currentTarget.style.color = white}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.42)"}>
                {icon}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,.2)" }}>
            © 2025 One Horizon Productions. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
