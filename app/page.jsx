"use client";

import { useState, useEffect } from "react";

const effectStates = [
  {
    id: 1,
    label: "Anxiety State",
    shortLabel: "ANXIOUS",
    icon: "⚡",
    tagline: "All accelerator, no brake",
    color: "#E85D4A",
    colorMuted: "#E85D4A22",
    description: "Racy thoughts, paranoia, physical paralysis. Your nervous system in overdrive with nothing pulling it back down.",
    drivers: [
      { name: "Terpinolene", role: "Primary trigger", detail: "Above ~1.5% this becomes the anxiety terpene. Stimulates without structure.", strength: 90 },
      { name: "Limonene", role: "Unanchored lift", detail: "Lifts mood but without caryophyllene grounding it, the energy scatters into panic.", strength: 70 },
      { name: "Pinene", role: "Overstimulator", detail: "Adds mental sharpness — too much in a stimulating mix = spiralling thoughts.", strength: 55 },
    ],
    missing: ["Caryophyllene (no body anchor)", "Myrcene (no sedation brake)", "Linalool (no calming agent)"],
    strainExamples: "Lemon Zkittlez (edge-case), Mango Lemonade, Alien Coffee",
    mechanism: "THC floods CB1 receptors → stimulating terpenes accelerate neural firing → no grounding terpenes to modulate → fight-or-flight activation",
    yourFix: "If you feel this coming on, a caryophyllene-rich strain or even black pepper (high caryophyllene) can pull you back. CBD also directly counteracts THC-induced anxiety."
  },
  {
    id: 2,
    label: "Functional Euphoria",
    shortLabel: "EUPHORIC",
    icon: "◆",
    tagline: "Your sweet spot",
    color: "#4A7C59",
    colorMuted: "#4A7C5922",
    description: "Clear-headed, productive, motivated. Stoned but not stupid. You can work, create, and engage without the fog.",
    drivers: [
      { name: "Limonene", role: "Primary lift", detail: "Mood elevation, anti-anxiety, brightness. The terpene that keeps you functional and positive.", strength: 95 },
      { name: "Caryophyllene", role: "Body anchor", detail: "Grounds the mental energy into your body. Prevents the lift from becoming scattered or anxious.", strength: 85 },
      { name: "Pinene", role: "Clarity support", detail: "Supports short-term memory and alertness. Keeps you sharp rather than hazy.", strength: 60 },
      { name: "Farnesene", role: "Smooth cushion", detail: "Softens transitions. Makes the comedown gradual, not a cliff edge.", strength: 45 },
    ],
    missing: [],
    strainExamples: "Electric Honeydew, Greenline Banjo, Southern Sky Hybrid",
    mechanism: "Limonene elevates serotonin → caryophyllene activates CB2 for body calm → pinene maintains acetylcholine (memory) → balanced, structured high",
    yourFix: "This is your target state. When shopping for strains, look for limonene-leading profiles with caryophyllene support and low-to-moderate myrcene."
  },
  {
    id: 3,
    label: "Deep Dreamstate",
    shortLabel: "DREAMY",
    icon: "◎",
    tagline: "Sedated but alive inside",
    color: "#7B68AE",
    colorMuted: "#7B68AE22",
    description: "Bed-bound but mentally rich. Deep, inward-turning thoughts. Dreamlike imagery. A head massage from the inside.",
    drivers: [
      { name: "Myrcene", role: "Sedation base", detail: "Relaxes muscles, promotes sedation. But here it's balanced, not dominant — creating depth rather than flatness.", strength: 75 },
      { name: "Linalool", role: "Dream quality", detail: "Adds the dreamy, calming, almost psychedelic-adjacent quality. Floral and ethereal.", strength: 85 },
      { name: "Farnesene", role: "Soft envelope", detail: "The rare softener that creates that 'enveloped' feeling. Sensual, warm, inward.", strength: 80 },
      { name: "Bisabolol", role: "Body softener", detail: "Gentle, anti-inflammatory. Makes the body feel cared for rather than heavy.", strength: 65 },
    ],
    missing: [],
    strainExamples: "Rosa 22:1, MAC-1",
    mechanism: "Myrcene crosses blood-brain barrier → linalool modulates glutamate (calming neural activity) → farnesene + bisabolol create somatic softness → mind turns inward",
    yourFix: "Different from empty sedation because terpene density is high. The mind is active even though the body is still. This is 'intelligent sedation.'"
  },
  {
    id: 4,
    label: "Empty Couchlock",
    shortLabel: "EMPTY",
    icon: "○",
    tagline: "High potency, zero intelligence",
    color: "#5A5A6A",
    colorMuted: "#5A5A6A22",
    description: "Bored, flat, nothing happening. Munchies but no pleasure. Stoned but not enjoying it. The lights are on but nobody's home.",
    drivers: [
      { name: "Low Total Terpenes", role: "Core problem", detail: "THC without terpene guidance. Nothing is steering the high — no lift, no depth, no texture.", strength: 95 },
      { name: "Myrcene (trace)", role: "Weak sedation", detail: "Might be present but at levels too low to even create proper sedation. Just enough to make you heavy.", strength: 40 },
      { name: "THC (unmodulated)", role: "Raw intensity", detail: "CB1 activation drives appetite and basic sedation, but without terpenes there's no character to the experience.", strength: 80 },
    ],
    missing: ["Limonene (no lift at all)", "Caryophyllene (no body architecture)", "All softeners (no depth)", "Basically everything"],
    strainExamples: "East Coast Dank'z (worst), Super Boof, Pouch Yellow",
    mechanism: "THC hits CB1 → triggers appetite (munchies) and basic sedation → no terpenes to shape the experience → flat, purposeless intoxication",
    yourFix: "This is the state that proves terpenes matter. Same THC as your favourite strains, completely different experience. Avoid low-terpene strains regardless of THC%."
  },
  {
    id: 5,
    label: "Heavy Body Stone",
    shortLabel: "BODY",
    icon: "●",
    tagline: "Physical, primal, embodied",
    color: "#C4853A",
    colorMuted: "#C4853A22",
    description: "Heavy sedation, heightened physical sensation, arousal, intense munchies. Your body is loud and your mind is hazy.",
    drivers: [
      { name: "Myrcene", role: "Heavy sedation", detail: "Dominant here. Deep muscle relaxation, couch-lock level sedation, heightened body awareness.", strength: 90 },
      { name: "Caryophyllene", role: "Body activator", detail: "CB2 receptor binding creates vasodilation and body warmth. Drives the physical/arousal component.", strength: 85 },
      { name: "Bisabolol", role: "Skin sensitivity", detail: "Anti-inflammatory but also heightens tactile awareness. Makes physical sensation more vivid.", strength: 60 },
      { name: "Linalool", role: "Haze layer", detail: "Adds the mental fog/haze. Not enough to create dreaminess (State 3) but enough to blur focus.", strength: 50 },
    ],
    missing: ["Limonene (no mental engagement)", "Pinene (no clarity)"],
    strainExamples: "Frost'd Flakes (partial), heavy indica hybrids",
    mechanism: "Myrcene sedates → caryophyllene activates CB2 (body/immune) → vasodilation increases physical sensitivity → THC on CB1 drives appetite → primal body state",
    yourFix: "The arousal component comes from caryophyllene's vasodilation + myrcene's body awareness, minus any mental terpenes to redirect attention. This is the body equivalent of State 2's mental clarity."
  }
];

const questions = [
  {
    id: "goal",
    question: "What do you want from this session?",
    options: [
      { label: "Get things done", value: "functional", icon: "⚡" },
      { label: "Think deeply / create", value: "creative", icon: "◎" },
      { label: "Unwind & relax", value: "relax", icon: "◆" },
      { label: "Sleep / knock out", value: "sleep", icon: "●" },
    ]
  },
  {
    id: "avoid",
    question: "What do you most want to avoid?",
    options: [
      { label: "Anxiety or racing thoughts", value: "anxiety", icon: "⚡" },
      { label: "Feeling flat or bored", value: "flatness", icon: "○" },
      { label: "Being too sedated", value: "sedation", icon: "●" },
      { label: "Losing focus / brain fog", value: "fog", icon: "◎" },
    ]
  },
  {
    id: "body",
    question: "How much body effect do you want?",
    options: [
      { label: "Minimal — keep me in my head", value: "minimal", icon: "△" },
      { label: "Some grounding, not heavy", value: "moderate", icon: "◆" },
      { label: "Full body — I want to feel it", value: "heavy", icon: "●" },
    ]
  },
  {
    id: "intensity",
    question: "How intense should it be?",
    options: [
      { label: "Gentle / low-key", value: "low", icon: "○" },
      { label: "Medium — noticeable but functional", value: "medium", icon: "◆" },
      { label: "Strong — I want a proper session", value: "high", icon: "●" },
    ]
  }
];

const terpeneProfiles = {
  limonene: { name: "Limonene", color: "#E8C840", role: "The Lift", aroma: "Citrus, lemon, orange peel", effect: "Mood elevation, anti-anxiety, mental brightness, focus", science: "Increases serotonin and dopamine in key brain regions. Anxiolytic at moderate doses." },
  caryophyllene: { name: "β-Caryophyllene", color: "#C4853A", role: "The Anchor", aroma: "Black pepper, cloves, spice", effect: "Body grounding, anti-inflammatory, warmth, physical calm", science: "The only terpene that directly binds CB2 receptors. Anti-inflammatory, anxiolytic, gastroprotective." },
  myrcene: { name: "Myrcene", color: "#6B7B8A", role: "The Sedator", aroma: "Earthy, musky, herbal, hops", effect: "Muscle relaxation, sedation, couch-lock, enhanced THC absorption", science: "Increases blood-brain barrier permeability — literally lets more THC into your brain. Dominant in most cannabis." },
  linalool: { name: "Linalool", color: "#9B7BC4", role: "The Dreamer", aroma: "Lavender, floral, sweet", effect: "Calming, anti-anxiety, dreamy quality, sleep support", science: "Modulates glutamate and GABA systems. Reduces anxiety without motor impairment. Found in lavender." },
  pinene: { name: "α-Pinene", color: "#4A9C6B", role: "The Clarifier", aroma: "Pine, rosemary, forest", effect: "Mental alertness, memory retention, focus, bronchodilation", science: "Inhibits acetylcholinesterase — preserving the neurotransmitter that THC depletes. Counteracts short-term memory loss." },
  farnesene: { name: "Farnesene", color: "#A0845A", role: "The Softener", aroma: "Green apple, subtle, delicate", effect: "Gentle calming, smooth transitions, enveloping warmth", science: "Sesquiterpene with calming properties. Rare in cannabis, found in green apple skin and some hop varieties." },
  bisabolol: { name: "α-Bisabolol", color: "#C49B7B", role: "The Healer", aroma: "Chamomile, light floral", effect: "Anti-inflammatory, skin sensitivity, body softness", science: "Major component of chamomile. Anti-inflammatory, analgesic, and may enhance dermal absorption." },
  terpinolene: { name: "Terpinolene", color: "#D45A5A", role: "The Wildcard", aroma: "Piney, floral, herbaceous", effect: "Stimulating at low doses, anxiogenic at high doses, unpredictable", science: "Mildly sedative in isolation but stimulating in cannabis context. High concentrations correlate with anxiety reports." },
};

function generateResult(answers) {
  const { goal, avoid, body, intensity } = answers;
  let seek = {};
  let avoidTerps = {};
  let thcRange = "";
  let cbdNote = "";

  // SEEK logic
  if (goal === "functional") {
    seek = { limonene: { level: "High", priority: 1 }, caryophyllene: { level: "Moderate", priority: 2 }, pinene: { level: "Moderate", priority: 3 } };
    thcRange = "22–28%";
  } else if (goal === "creative") {
    seek = { limonene: { level: "Moderate–High", priority: 1 }, farnesene: { level: "Moderate", priority: 2 }, linalool: { level: "Moderate", priority: 3 }, caryophyllene: { level: "Moderate", priority: 4 } };
    thcRange = "22–28%";
  } else if (goal === "relax") {
    seek = { caryophyllene: { level: "High", priority: 1 }, myrcene: { level: "Moderate", priority: 2 }, linalool: { level: "Low–Moderate", priority: 3 }, limonene: { level: "Low–Moderate", priority: 4 } };
    thcRange = "22–28%";
  } else if (goal === "sleep") {
    seek = { myrcene: { level: "High", priority: 1 }, linalool: { level: "Moderate–High", priority: 2 }, caryophyllene: { level: "Moderate", priority: 3 } };
    thcRange = "25–30%";
  }

  // AVOID logic
  if (avoid === "anxiety") {
    avoidTerps.terpinolene = "Anxiety trigger above ~1.5%";
    if (!seek.caryophyllene) seek.caryophyllene = { level: "Moderate", priority: 5 };
    cbdNote = "Strains with 1%+ CBD can directly counter anxiety.";
  } else if (avoid === "flatness") {
    avoidTerps.myrcene = "Dominant myrcene without lift = flatness";
    if (!seek.limonene) seek.limonene = { level: "Moderate", priority: 5 };
  } else if (avoid === "sedation") {
    avoidTerps.myrcene = "Primary sedation driver — keep low";
    avoidTerps.linalool = "Adds drowsiness at higher levels";
    if (seek.myrcene) delete seek.myrcene;
  } else if (avoid === "fog") {
    if (!seek.pinene) seek.pinene = { level: "Moderate", priority: 5 };
    avoidTerps.myrcene = "High myrcene increases brain fog";
  }

  // BODY adjustment
  if (body === "minimal") {
    if (seek.myrcene) { seek.myrcene.level = "Low"; }
    if (!seek.pinene) seek.pinene = { level: "Low–Moderate", priority: 6 };
  } else if (body === "heavy") {
    if (!seek.myrcene) seek.myrcene = { level: "Moderate–High", priority: 5 };
    if (!seek.caryophyllene) seek.caryophyllene = { level: "High", priority: 2 };
    else seek.caryophyllene.level = "High";
  }

  // INTENSITY adjustment
  if (intensity === "low") {
    thcRange = "18–24%";
    cbdNote = cbdNote || "Consider strains with some CBD for a gentler ride.";
  } else if (intensity === "high") {
    thcRange = "26–32%";
  }

  // Determine predicted state
  let predictedState = 2;
  if (goal === "sleep") predictedState = 3;
  if (goal === "creative") predictedState = 3;
  if (goal === "functional") predictedState = 2;
  if (goal === "relax" && body === "heavy") predictedState = 5;
  if (goal === "relax" && body !== "heavy") predictedState = 2;

  return { seek, avoidTerps, thcRange, cbdNote, predictedState };
}

function DriverBar({ strength, color }) {
  return (
    <div style={{ flex: 1, height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
      <div style={{ width: `${strength}%`, height: "100%", background: color, borderRadius: "2px", transition: "width 0.6s ease" }} />
    </div>
  );
}

export default function TerpeneSystem() {
  const [view, setView] = useState("states");
  const [selectedState, setSelectedState] = useState(1);
  const [genStep, setGenStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [animIn, setAnimIn] = useState(true);

  useEffect(() => {
    setAnimIn(true);
  }, [selectedState, view, genStep]);

  const currentState = effectStates[selectedState];

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    if (genStep < questions.length - 1) {
      setAnimIn(false);
      setTimeout(() => {
        setGenStep(genStep + 1);
        setAnimIn(true);
      }, 200);
    } else {
      setAnimIn(false);
      setTimeout(() => {
        setResult(generateResult(newAnswers));
        setAnimIn(true);
      }, 200);
    }
  };

  const resetGenerator = () => {
    setGenStep(0);
    setAnswers({});
    setResult(null);
  };

  const mono = "'IBM Plex Mono', 'JetBrains Mono', monospace";
  const display = "'Instrument Serif', 'Playfair Display', Georgia, serif";
  const body = "'DM Sans', 'Inter', -apple-system, sans-serif";

  return (
    <div style={{ fontFamily: body, background: "#08080B", color: "#E2DED8", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulseGlow { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }
        .fade-up { animation: fadeUp 0.5s ease forwards; }
        .fade-in { animation: fadeIn 0.4s ease forwards; }
        .option-btn { transition: all 0.2s ease; }
        .option-btn:hover { transform: translateY(-2px); }
      `}</style>

      {/* Header */}
      <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "4px" }}>
          <h1 style={{ fontFamily: display, fontSize: "24px", fontWeight: 400, color: "#fff", letterSpacing: "-0.3px" }}>
            Terpene Intelligence
          </h1>
          <span style={{ fontFamily: mono, fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "2px", textTransform: "uppercase" }}>
            Effect Engine
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", maxWidth: "560px", lineHeight: 1.5 }}>
          Your five cannabis effect states mapped to their terpene drivers — plus a generator to find your ideal profile.
        </p>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {[
          { key: "states", label: "Effect Map" },
          { key: "generator", label: "Terp Generator" },
          { key: "glossary", label: "Terpene Glossary" },
        ].map(tab => (
          <button key={tab.key} onClick={() => { setView(tab.key); setAnimIn(true); }} style={{
            background: view === tab.key ? "rgba(255,255,255,0.03)" : "transparent",
            border: "none",
            borderBottom: view === tab.key ? "1.5px solid #C4A35A" : "1.5px solid transparent",
            color: view === tab.key ? "#E2DED8" : "rgba(255,255,255,0.25)",
            padding: "13px 22px",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1.2px",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: mono,
            transition: "all 0.2s"
          }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============ EFFECT STATES VIEW ============ */}
      {view === "states" && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* State selector */}
          <div style={{ display: "flex", overflowX: "auto", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            {effectStates.map((s, i) => (
              <button key={i} onClick={() => setSelectedState(i)} style={{
                background: selectedState === i ? `${s.color}10` : "transparent",
                border: "none",
                borderBottom: selectedState === i ? `2px solid ${s.color}` : "2px solid transparent",
                color: selectedState === i ? "#fff" : "rgba(255,255,255,0.3)",
                padding: "16px 18px",
                cursor: "pointer",
                textAlign: "center",
                minWidth: "130px",
                transition: "all 0.25s",
                flexShrink: 0,
              }}>
                <div style={{ fontSize: "20px", marginBottom: "6px", opacity: selectedState === i ? 1 : 0.4 }}>{s.icon}</div>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px", fontFamily: mono, textTransform: "uppercase", color: selectedState === i ? s.color : "rgba(255,255,255,0.25)" }}>
                  {s.shortLabel}
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="fade-up" key={selectedState} style={{ padding: "28px", maxWidth: "760px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "6px" }}>
              <span style={{ fontSize: "32px" }}>{currentState.icon}</span>
              <div>
                <h2 style={{ fontFamily: display, fontSize: "22px", color: "#fff", fontWeight: 400 }}>{currentState.label}</h2>
                <span style={{ fontFamily: mono, fontSize: "11px", color: currentState.color, fontWeight: 600 }}>{currentState.tagline}</span>
              </div>
            </div>

            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: "16px 0 24px", maxWidth: "600px" }}>
              {currentState.description}
            </p>

            {/* Drivers */}
            <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "12px", fontFamily: mono }}>
              Terpene Drivers
            </div>
            {currentState.drivers.map((d, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "8px",
                padding: "16px",
                marginBottom: "8px",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontFamily: mono, fontSize: "12px", fontWeight: 700, color: currentState.color }}>{d.name}</span>
                    <span style={{ fontFamily: mono, fontSize: "10px", color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.04)", padding: "2px 8px", borderRadius: "10px" }}>{d.role}</span>
                  </div>
                </div>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, marginBottom: "8px" }}>{d.detail}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontFamily: mono, fontSize: "9px", color: "rgba(255,255,255,0.2)", minWidth: "54px" }}>INFLUENCE</span>
                  <DriverBar strength={d.strength} color={currentState.color} />
                </div>
              </div>
            ))}

            {/* Missing terpenes */}
            {currentState.missing.length > 0 && (
              <div style={{ margin: "20px 0" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "10px", fontFamily: mono }}>
                  What's Missing (Why This State Happens)
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {currentState.missing.map((m, i) => (
                    <span key={i} style={{
                      background: "rgba(232,93,74,0.08)",
                      color: "#E85D4A",
                      padding: "5px 12px",
                      borderRadius: "16px",
                      fontSize: "11px",
                      fontFamily: mono,
                      fontWeight: 500,
                      border: "1px solid rgba(232,93,74,0.15)"
                    }}>✕ {m}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Mechanism */}
            <div style={{ background: `${currentState.color}08`, borderLeft: `2px solid ${currentState.color}40`, padding: "16px 18px", borderRadius: "0 8px 8px 0", margin: "20px 0" }}>
              <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: currentState.color, marginBottom: "8px", fontFamily: mono }}>Mechanism</div>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, fontFamily: mono }}>{currentState.mechanism}</p>
            </div>

            {/* Your fix */}
            <div style={{ background: "rgba(74,124,89,0.06)", borderLeft: "2px solid rgba(74,124,89,0.4)", padding: "16px 18px", borderRadius: "0 8px 8px 0", margin: "12px 0" }}>
              <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "#4A7C59", marginBottom: "8px", fontFamily: mono }}>Intelligence Note</div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{currentState.yourFix}</p>
            </div>

            {/* Strain examples */}
            <div style={{ marginTop: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "6px", fontFamily: mono }}>Strain Examples</div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", fontFamily: mono }}>{currentState.strainExamples}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============ GENERATOR VIEW ============ */}
      {view === "generator" && (
        <div style={{ padding: "28px", maxWidth: "660px" }}>
          {!result ? (
            <div className={animIn ? "fade-up" : ""} key={genStep} style={{ opacity: animIn ? 1 : 0, transition: "opacity 0.2s" }}>
              {/* Progress */}
              <div style={{ display: "flex", gap: "4px", marginBottom: "28px" }}>
                {questions.map((_, i) => (
                  <div key={i} style={{
                    flex: 1, height: "3px", borderRadius: "2px",
                    background: i <= genStep ? "#C4A35A" : "rgba(255,255,255,0.06)",
                    transition: "background 0.3s"
                  }} />
                ))}
              </div>

              <div style={{ fontFamily: mono, fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "2px", marginBottom: "8px" }}>
                {`QUESTION ${genStep + 1} OF ${questions.length}`}
              </div>

              <h2 style={{ fontFamily: display, fontSize: "24px", color: "#fff", fontWeight: 400, marginBottom: "24px", lineHeight: 1.3 }}>
                {questions[genStep].question}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {questions[genStep].options.map((opt, i) => (
                  <button
                    key={i}
                    className="option-btn"
                    onClick={() => handleAnswer(questions[genStep].id, opt.value)}
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "8px",
                      padding: "18px 20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      cursor: "pointer",
                      textAlign: "left",
                      color: "#E2DED8",
                    }}
                  >
                    <span style={{ fontSize: "18px", opacity: 0.6, minWidth: "24px", textAlign: "center" }}>{opt.icon}</span>
                    <span style={{ fontSize: "15px", fontWeight: 500 }}>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="fade-up" key="result">
              <div style={{ fontFamily: mono, fontSize: "10px", color: "#C4A35A", letterSpacing: "2px", marginBottom: "8px" }}>
                YOUR TERPENE PROFILE
              </div>
              <h2 style={{ fontFamily: display, fontSize: "24px", color: "#fff", fontWeight: 400, marginBottom: "6px" }}>
                Here's what to look for
              </h2>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", marginBottom: "28px", lineHeight: 1.5 }}>
                Based on your answers, this is the terpene balance that should produce your ideal experience.
              </p>

              {/* Seek */}
              <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#4A7C59", marginBottom: "12px", fontFamily: mono }}>
                ✓ Seek These Terpenes
              </div>
              {Object.entries(result.seek)
                .sort((a, b) => a[1].priority - b[1].priority)
                .map(([key, val], i) => {
                  const terp = terpeneProfiles[key];
                  if (!terp) return null;
                  return (
                    <div key={i} style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      padding: "16px",
                      marginBottom: "8px",
                      borderLeft: `3px solid ${terp.color}`,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                        <span style={{ fontFamily: mono, fontSize: "13px", fontWeight: 700, color: terp.color }}>{terp.name}</span>
                        <span style={{ fontFamily: mono, fontSize: "10px", color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.04)", padding: "2px 10px", borderRadius: "10px" }}>
                          {val.level}
                        </span>
                      </div>
                      <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontFamily: mono }}>{terp.role} — {terp.effect}</p>
                    </div>
                  );
                })}

              {/* Avoid */}
              {Object.keys(result.avoidTerps).length > 0 && (
                <div style={{ marginTop: "24px" }}>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#E85D4A", marginBottom: "12px", fontFamily: mono }}>
                    ✕ Avoid or Limit
                  </div>
                  {Object.entries(result.avoidTerps).map(([key, reason], i) => {
                    const terp = terpeneProfiles[key];
                    if (!terp) return null;
                    return (
                      <div key={i} style={{
                        background: "rgba(232,93,74,0.04)",
                        border: "1px solid rgba(232,93,74,0.1)",
                        borderRadius: "8px",
                        padding: "14px 16px",
                        marginBottom: "8px",
                      }}>
                        <span style={{ fontFamily: mono, fontSize: "12px", fontWeight: 600, color: "#E85D4A" }}>{terp.name}</span>
                        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginTop: "4px" }}>{reason}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* THC + CBD */}
              <div style={{ display: "flex", gap: "12px", margin: "24px 0" }}>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px", padding: "16px" }}>
                  <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "6px", fontFamily: mono }}>THC Range</div>
                  <div style={{ fontSize: "20px", fontWeight: 700, fontFamily: mono, color: "#fff" }}>{result.thcRange}</div>
                </div>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px", padding: "16px" }}>
                  <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "6px", fontFamily: mono }}>Predicted State</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: effectStates[result.predictedState - 1].color }}>
                    {effectStates[result.predictedState - 1].icon} {effectStates[result.predictedState - 1].label}
                  </div>
                </div>
              </div>

              {result.cbdNote && (
                <div style={{ background: "rgba(74,124,89,0.06)", borderLeft: "2px solid rgba(74,124,89,0.4)", padding: "14px 16px", borderRadius: "0 8px 8px 0", marginBottom: "20px" }}>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{result.cbdNote}</p>
                </div>
              )}

              <button onClick={resetGenerator} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "14px 24px",
                color: "#C4A35A",
                fontFamily: mono,
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "1px",
                cursor: "pointer",
                transition: "all 0.2s",
                textTransform: "uppercase",
              }}>
                ↻ Start Over
              </button>
            </div>
          )}
        </div>
      )}

      {/* ============ GLOSSARY VIEW ============ */}
      {view === "glossary" && (
        <div style={{ padding: "28px", maxWidth: "760px" }} className="fade-up">
          <h2 style={{ fontFamily: display, fontSize: "22px", color: "#fff", fontWeight: 400, marginBottom: "4px" }}>
            Terpene Glossary
          </h2>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", marginBottom: "24px", lineHeight: 1.5 }}>
            Every terpene in the system, what it does, and where it shows up in your experience.
          </p>

          {Object.values(terpeneProfiles).map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.05)",
              borderLeft: `3px solid ${t.color}`,
              borderRadius: "0 8px 8px 0",
              padding: "18px 20px",
              marginBottom: "10px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                <span style={{ fontFamily: mono, fontSize: "14px", fontWeight: 700, color: t.color }}>{t.name}</span>
                <span style={{ fontFamily: mono, fontSize: "10px", color: "rgba(255,255,255,0.3)", background: `${t.color}15`, padding: "2px 10px", borderRadius: "10px", border: `1px solid ${t.color}25` }}>{t.role}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "10px" }}>
                <div>
                  <div style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", marginBottom: "4px", fontFamily: mono }}>Aroma</div>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>{t.aroma}</p>
                </div>
                <div>
                  <div style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", marginBottom: "4px", fontFamily: mono }}>Effect</div>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>{t.effect}</p>
                </div>
              </div>
              <div style={{ marginTop: "10px" }}>
                <div style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", marginBottom: "4px", fontFamily: mono }}>Science</div>
                <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>{t.science}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: "20px 28px", borderTop: "1px solid rgba(255,255,255,0.04)", marginTop: "20px" }}>
        <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.15)", fontFamily: mono }}>
          Terpene Intelligence System — Effect Engine • Your response model + pharmacology + terpene science
        </p>
      </div>
    </div>
  );
}
