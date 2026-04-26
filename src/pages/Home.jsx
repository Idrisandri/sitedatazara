import { useState, useEffect } from "react";

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrollY;
}

const Device = ({ size = 1, rotate = 0 }) => {
  const w = 140 * size;
  const h = 258 * size;
  const br = 70 * size;
  return (
    <div style={{
      width: w, height: h, borderRadius: br, flexShrink: 0,
      background: "linear-gradient(160deg, #23283a 0%, #161a26 50%, #0d1018 100%)",
      boxShadow: `inset -6px -6px 18px rgba(255,255,255,0.035),inset 6px 6px 18px rgba(0,0,0,0.5),0 30px 80px rgba(0,0,0,0.7),0 0 0 1px rgba(255,255,255,0.06)`,
      position: "relative", transform: `rotate(${rotate}deg)`,
    }}>
      <div style={{ position:"absolute", top:16*size, left:16*size, right:16*size, height:78*size, borderRadius:`${50*size}px ${50*size}px ${30*size}px ${30*size}px`, background:"linear-gradient(180deg,rgba(255,255,255,0.09) 0%,transparent 100%)" }} />
      <div style={{ position:"absolute", top:36*size, left:14*size, right:14*size, height:98*size, borderRadius:38*size, background:"linear-gradient(180deg,#0b1220 0%,#060a12 100%)", boxShadow:"inset 0 2px 10px rgba(0,0,0,0.9)", border:"1px solid rgba(255,255,255,0.05)" }} />
      <div style={{ position:"absolute", right:-4*size, top:90*size, width:5*size, height:28*size, background:"linear-gradient(180deg,#333848,#1e2130)", borderRadius:`0 ${3*size}px ${3*size}px 0` }} />
      {[158,192,218].map((t,i)=>(
        <div key={i} style={{ position:"absolute", left:"50%", top:t*size, transform:"translateX(-50%)", width:(i===1?26:20)*size, height:(i===1?26:20)*size, borderRadius:"50%", background:"radial-gradient(circle at 35% 35%,#323748,#0d1018)", border:"1px solid rgba(255,255,255,0.08)", boxShadow:"0 2px 8px rgba(0,0,0,0.6)" }} />
      ))}
      <div style={{ position:"absolute", bottom:12*size, left:"50%", transform:"translateX(-50%)", width:28*size, height:4*size, background:"rgba(255,255,255,0.06)", borderRadius:2*size }} />
    </div>
  );
};

function SpecRow({ label, children, last=false }) {
  return (
    <div style={{ borderBottom: last?"none":"1px solid rgba(255,255,255,0.06)", paddingBottom:28, marginBottom:28 }}>
      <p style={{ fontSize:10, color:"rgba(255,255,255,0.3)", letterSpacing:"1.2px", textTransform:"uppercase", marginBottom:12 }}>{label}</p>
      {children}
    </div>
  );
}

const NAV = ["About","Store","Login"];

export default function ColboPage() {
  const scrollY = useScrollY();
  const VH = typeof window !== "undefined" ? window.innerHeight : 800;

  // Phase 0: hero initial (device right, title visible) — scroll 0 → VH
  // Phase 1: hero transform (device slides left, info appears) — scroll VH → 2VH
  // Phase 2: specs page — scroll 2VH → 3VH

  const p0 = Math.min(Math.max(scrollY / VH, 0), 1);
  const p1 = Math.min(Math.max((scrollY - VH) / VH, 0), 1);

  // device: starts at x=58% (right), at end of p0 it's at x=14% (left)
  const deviceLeft = 58 - p0 * 44;
  const deviceRotate = -20 + p0 * 20;
  const deviceScale = 1.3 - p0 * 0.3;

  const titleOpacity = Math.max(1 - p0 * 1.8, 0);
  const subtitleOpacity = Math.max(1 - p0 * 2.5, 0);
  const panelOpacity = Math.min(Math.max(p0 * 2 - 0.6, 0), 1);

  // Hero fades out as specs fade in
  const heroOpacity = 1 - p1;
  const specsOpacity = p1;
  const specsY = (1 - p1) * 50;

  return (
    <div style={{ fontFamily:"'DM Sans',Helvetica,sans-serif", background:"#0b0e1a", color:"#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Space+Grotesk:wght@700;800&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        ::-webkit-scrollbar{width:0;}
      `}</style>

      {/* Scroll driver: 4 screens tall */}
      <div style={{ height:"400vh" }}>

        {/* Fixed viewport */}
        <div style={{ position:"fixed", inset:0, overflow:"hidden", background:"#0b0e1a" }}>

          {/* ── HERO PAGE ── */}
          <div style={{
            position:"absolute", inset:0,
            opacity: heroOpacity,
            pointerEvents: p1 > 0.8 ? "none" : "auto",
            transition:"none",
          }}>
            {/* BG glow */}
            <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 80% 70% at 55% 50%, rgba(14,24,52,0.85) 0%, transparent 80%)", pointerEvents:"none" }} />

            {/* NAV */}
            <nav style={{ position:"absolute", top:0, left:0, right:0, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"28px 52px", zIndex:10 }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:17 }}>
                colbo<span style={{ color:"#4ade80", fontSize:19 }}>°</span>
              </div>
              <div style={{ display:"flex", gap:40, alignItems:"center" }}>
                {NAV.map(l=>(
                  <a key={l} href="#" style={{ color:"rgba(255,255,255,0.42)", fontSize:13, textDecoration:"none" }}>{l}</a>
                ))}
                <div style={{ width:34, height:34, borderRadius:"50%", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, color:"rgba(255,255,255,0.5)" }}>⚙</div>
              </div>
            </nav>

            {/* BIG TITLE */}
            <div style={{
              position:"absolute", bottom:90, left:52,
              fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
              fontSize:"clamp(88px,11.5vw,150px)", lineHeight:0.88, letterSpacing:"-4px",
              opacity: titleOpacity, userSelect:"none",
            }}>Colbo</div>

            {/* Subtitle */}
            <div style={{ position:"absolute", bottom:44, left:52, display:"flex", alignItems:"center", gap:12, opacity:subtitleOpacity }}>
              <div style={{ width:28, height:1, background:"rgba(255,255,255,0.3)" }} />
              <span style={{ fontSize:10, color:"rgba(255,255,255,0.38)", letterSpacing:"2px", textTransform:"uppercase" }}>Vegetables, and other food products.</span>
            </div>

            {/* RIGHT INFO PANEL */}
            <div style={{ position:"absolute", right:60, top:"50%", transform:"translateY(-50%)", width:248, opacity:panelOpacity }}>
              <p style={{ fontSize:10, color:"rgba(255,255,255,0.38)", letterSpacing:"1px", textTransform:"uppercase", marginBottom:6 }}>
                Pocket tester <span style={{ color:"rgba(255,255,255,0.22)" }}>( for vegetables )</span>
              </p>
              <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:28, fontWeight:700, letterSpacing:"-0.5px", marginBottom:14 }}>$385.00</p>
              <p style={{ fontSize:11.5, color:"rgba(255,255,255,0.38)", lineHeight:1.82, marginBottom:24 }}>
                A pocket-sized device that allows consumers to test the nitrate levels in their food. These testers use a colorimetric method to detect the presence of nitrates in meat, vegetables, and other food products.
              </p>
              <div style={{ display:"flex", gap:8, marginBottom:28, alignItems:"center" }}>
                {[1,2,3,4,5].map(i=>(
                  <div key={i} style={{ width:i===1?18:7, height:7, borderRadius:4, background:i===1?"#fff":"rgba(255,255,255,0.18)" }} />
                ))}
              </div>
              <button style={{ width:"100%", padding:"13px 0", background:"#fff", color:"#0b0e1a", border:"none", borderRadius:100, fontSize:12, fontWeight:600, letterSpacing:"0.5px", cursor:"pointer" }}>
                Add to card
              </button>
            </div>

            {/* ANIMATED DEVICE */}
            <div style={{
              position:"absolute",
              left:`${deviceLeft}%`,
              top:"50%",
              transform:`translate(-50%,-50%) rotate(${deviceRotate}deg) scale(${deviceScale})`,
              zIndex:5,
            }}>
              <Device size={1.6} rotate={0} />
            </div>
          </div>

          {/* ── SPECS PAGE ── */}
          <div style={{
            position:"absolute", inset:0,
            opacity: specsOpacity,
            transform:`translateY(${specsY}px)`,
            pointerEvents: p1 < 0.1 ? "none" : "auto",
            background:"#0b0e1a",
          }}>
            {/* NAV */}
            <nav style={{ position:"absolute", top:0, left:0, right:0, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"28px 52px", zIndex:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:17 }}>
                colbo<span style={{ color:"#4ade80", fontSize:19 }}>°</span>
              </div>
              <div style={{ display:"flex", gap:40, alignItems:"center" }}>
                {NAV.map(l=>(
                  <a key={l} href="#" style={{ color:"rgba(255,255,255,0.42)", fontSize:13, textDecoration:"none" }}>{l}</a>
                ))}
                <div style={{ width:34, height:34, borderRadius:"50%", background:"rgba(74,222,128,0.1)", border:"1px solid rgba(74,222,128,0.22)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, color:"#4ade80" }}>⚙</div>
              </div>
            </nav>

            {/* SPECS GRID */}
            <div style={{ position:"absolute", inset:0, top:88, display:"grid", gridTemplateColumns:"1fr 1fr", padding:"40px 52px", gap:0, alignItems:"start" }}>

              {/* LEFT */}
              <div style={{ paddingRight:56 }}>
                <SpecRow label="Measurement range">
                  <p style={{ fontSize:12, color:"rgba(255,255,255,0.42)", lineHeight:1.9 }}>
                    0~1500μm (0~68.1mil)<br/>
                    Accuracy: ±(3% + 2μm); Resolution: 0.1μm/0.01mil;<br/>
                    Min curvature radius convex: 1.5mm; Min curvature<br/>
                    radius concave: 25mm
                  </p>
                </SpecRow>

                <div style={{ borderBottom:"1px solid rgba(255,255,255,0.06)", paddingBottom:28, marginBottom:28, display:"flex", gap:20 }}>
                  <div style={{ width:2.5, background:"rgba(255,255,255,0.12)", borderRadius:2, flexShrink:0 }} />
                  <div>
                    <p style={{ fontSize:13, fontWeight:600, color:"#fff", marginBottom:10 }}>Product Description</p>
                    <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", lineHeight:1.85 }}>A pocket-sized device that allows consumers to test the nitrate levels in their food. These testers use a colorimetric method to detect the presence of nitrates in meat, vegetables, and other food products.</p>
                  </div>
                </div>

                <SpecRow label="Testing with">
                  <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:10 }}>
                    {[["🥦","Vegetables"],["🌿","Plants"],["💧","Water"]].map(([ic,lb])=>(
                      <span key={lb} style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 13px", borderRadius:100, border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.04)", fontSize:12, color:"rgba(255,255,255,0.52)" }}>
                        <span style={{ fontSize:13 }}>{ic}</span>{lb}
                      </span>
                    ))}
                  </div>
                  <p style={{ fontSize:11, color:"rgba(255,255,255,0.26)" }}>Vegetables, and other food products.</p>
                </SpecRow>

                <SpecRow label="Item Package Dimension">
                  <p style={{ fontSize:12, color:"rgba(255,255,255,0.42)" }}>11.0" L X 10.0" W X 4.0" H</p>
                </SpecRow>

                <SpecRow label="Color" last>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    {[{bg:"#2d5a40",a:true},{bg:"#3a5040",a:false},{bg:"rgba(255,255,255,0.07)",a:false}].map((c,i)=>(
                      <div key={i} style={{ width:20, height:20, borderRadius:"50%", background:c.bg, border:c.a?"2px solid rgba(255,255,255,0.55)":"1px solid rgba(255,255,255,0.14)", cursor:"pointer" }} />
                    ))}
                  </div>
                </SpecRow>
              </div>

              {/* RIGHT: device */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", position:"relative", height:"calc(100vh - 140px)" }}>
                <div style={{ position:"absolute", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(18,32,68,0.9) 0%,transparent 70%)", pointerEvents:"none" }} />
                <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", display:"flex", flexDirection:"column", gap:8 }}>
                  {[1,2,3,4,5,6].map(i=>(
                    <div key={i} style={{ width:5, height:5, borderRadius:"50%", background:i===2?"#fff":"rgba(255,255,255,0.14)" }} />
                  ))}
                </div>
                <Device size={1.15} rotate={0} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}