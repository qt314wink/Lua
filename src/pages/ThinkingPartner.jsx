import { useState, useRef, useEffect, useCallback } from "react";

const cognitiveLayerMeta = {
  context: { label: "Context", color: "#6366f1", description: "Understanding the problem space" },
  analysis: { label: "Analysis", color: "#0ea5e9", description: "Breaking down components and relationships" },
  challenge: { label: "Challenge", color: "#f59e0b", description: "Testing assumptions and finding blind spots" },
  synthesis: { label: "Synthesis", color: "#10b981", description: "Integrating insights into actionable understanding" },
};

const cognitiveLayerOrder = ["context", "analysis", "challenge", "synthesis"];

const scenarios = {
  "default": {
    layers: {
      context: {
        thoughts: [
          "Identifying the domain and scope of this inquiry...",
          "Mapping adjacent knowledge areas that may be relevant...",
          "Checking for implicit assumptions in the framing...",
        ],
        insight: "Every question carries hidden assumptions about what counts as an answer. The framing shapes the solution space more than the facts do.",
        confidence: 82,
      },
      analysis: {
        thoughts: [
          "Decomposing into structural components...",
          "Tracing causal relationships between factors...",
          "Identifying which variables are controllable vs. environmental...",
        ],
        insight: "The key leverage point isn't where most people look. It's at the constraint boundary -- where assumptions about what's fixed meet evidence about what's actually flexible.",
        confidence: 74,
      },
      challenge: {
        thoughts: [
          "Stress-testing the dominant interpretation...",
          "Searching for contradicting evidence or perspectives...",
          "Asking: what would need to be true for this to be wrong?",
        ],
        insight: "The strongest objection isn't from critics -- it's from the scenario where all current evidence is correct but the conclusion still doesn't follow. That gap is where real learning happens.",
        confidence: 68,
      },
      synthesis: {
        thoughts: [
          "Integrating findings across all analysis layers...",
          "Checking for internal coherence and contradiction...",
          "Formulating actionable understanding with calibrated confidence...",
        ],
        insight: "The answer isn't a single conclusion. It's a structured view: what we know firmly, what we infer with moderate confidence, and what remains genuinely open. That map is more useful than any single answer.",
        confidence: 78,
      },
    },
    socraticQuestions: [
      "What outcome would make you feel this was resolved? That tells us what 'solved' actually means to you.",
      "Which part of this problem have you already tried to address? The history of attempts is itself diagnostic.",
      "If you had to explain this to someone with zero context, what would you leave out? What you omit reveals what you assume.",
    ],
  },
  "team": {
    layers: {
      context: {
        thoughts: [
          "Identifying team dynamics as a complex adaptive system...",
          "Mapping formal structure against actual information flow...",
          "Checking for systemic vs. interpersonal factors...",
        ],
        insight: "Most team problems presented as personality conflicts are actually structural misalignments -- incentives pointing in different directions, or accountability gaps where nobody owns the outcome.",
        confidence: 85,
      },
      analysis: {
        thoughts: [
          "Separating communication failures from alignment failures...",
          "Tracing where decisions actually get made vs. where they're supposed to...",
          "Identifying feedback loops -- both reinforcing and balancing...",
        ],
        insight: "The team doesn't have a communication problem. It has an incentive architecture problem. People are communicating perfectly -- they're just optimizing for different things.",
        confidence: 79,
      },
      challenge: {
        thoughts: [
          "Testing whether the 'problem person' is actually a symptom carrier...",
          "Examining: does the official process actually work for edge cases?...",
          "Checking for survivorship bias in who speaks up vs. who has already left...",
        ],
        insight: "The person creating friction may be the only one accurately reporting ground truth. Removing them doesn't solve the problem -- it removes the diagnostic signal.",
        confidence: 72,
      },
      synthesis: {
        thoughts: [
          "Mapping intervention points by feasibility and impact...",
          "Checking for second-order effects of proposed changes...",
          "Calibrating recommendations against actual organizational capacity for change...",
        ],
        insight: "Three moves matter: clarify who owns which decision, make the real workflow visible, and create a safe channel for the signals currently being transmitted through conflict. Structure before culture.",
        confidence: 81,
      },
    },
    socraticQuestions: [
      "When was the last time this team worked well? What was structurally different then?",
      "If you removed the person you think is the problem, would the underlying tension actually resolve?",
      "What's the one thing nobody on this team says out loud but everyone knows?",
    ],
  },
  "career": {
    layers: {
      context: {
        thoughts: [
          "Distinguishing between dissatisfaction with role vs. environment vs. trajectory...",
          "Mapping stated goals against revealed preferences (what you actually do vs. say)...",
          "Checking for external pressure disguised as internal motivation...",
        ],
        insight: "Career decisions feel like they're about choosing the right path. They're actually about understanding which constraints you're willing to accept and which ones are slowly eroding you.",
        confidence: 86,
      },
      analysis: {
        thoughts: [
          "Identifying which skills compound over time vs. which depreciate...",
          "Mapping optionality: which choices open doors vs. close them...",
          "Separating reversible decisions from irreversible ones...",
        ],
        insight: "The question isn't 'what should I do next?' -- it's 'what kind of problems do I want to get better at solving?' The role is temporary. The capability compounds.",
        confidence: 83,
      },
      challenge: {
        thoughts: [
          "Testing for status quo bias: is staying actually a choice or just inertia?...",
          "Examining the 'golden handcuffs' pattern: comfort masking slow decline...",
          "Checking: are you optimizing for peak experience or sustainable trajectory?...",
        ],
        insight: "The riskiest career move is usually the one that feels safest. Staying in a role that's comfortable but not developing you is accumulating invisible debt against your future self.",
        confidence: 76,
      },
      synthesis: {
        thoughts: [
          "Integrating values, capabilities, and market reality...",
          "Identifying the minimum viable experiment to test the next move...",
          "Calibrating timeline expectations against actual transition evidence...",
        ],
        insight: "Don't decide yet. Run a 30-day experiment: spend 5 hours a week on the thing you think you want. If you protect that time fiercely, the decision is already made. If you keep finding reasons to skip it, that's your answer too.",
        confidence: 80,
      },
    },
    socraticQuestions: [
      "What would you do if you knew you couldn't fail? Now -- what would you do if you knew you'd fail but learn enormously?",
      "When you imagine yourself five years from now in your current role, what's the feeling in your body?",
      "Who do you admire professionally, and what specifically about their path resonates? The specific detail matters more than the general impression.",
    ],
  },
  "product": {
    layers: {
      context: {
        thoughts: [
          "Distinguishing between user wants, user needs, and business objectives...",
          "Mapping the problem space before jumping to solutions...",
          "Checking whether we're building the right thing vs. building the thing right...",
        ],
        insight: "Most product decisions fail not because the solution was wrong, but because the problem was never properly defined. The feature request is a symptom. The unmet need is the cause.",
        confidence: 88,
      },
      analysis: {
        thoughts: [
          "Tracing the user's actual workflow vs. the workflow we designed for...",
          "Identifying where users create workarounds -- that's where the real needs live...",
          "Separating 'nice to have' from 'blocking adoption'...",
        ],
        insight: "Follow the workarounds. Every time a user exports to a spreadsheet, uses a sticky note, or builds a manual process -- that's a product gap screaming at you through behavior, not words.",
        confidence: 84,
      },
      challenge: {
        thoughts: [
          "Testing for builder's bias: are we solving this because users need it or because we want to build it?...",
          "Examining the opportunity cost: what are we NOT building while we build this?...",
          "Checking for premature scaling: does this need to be a platform or just a tool?...",
        ],
        insight: "The most dangerous product instinct is 'make it a platform.' Platforms emerge from successful tools. Tools emerge from solved problems. Start with the problem.",
        confidence: 79,
      },
      synthesis: {
        thoughts: [
          "Defining the minimum scope that tests the core hypothesis...",
          "Identifying the single metric that would tell us if this worked...",
          "Mapping the fastest path to real user feedback...",
        ],
        insight: "Ship the smallest thing that teaches you something. Not the smallest thing that impresses stakeholders. Those are almost never the same thing, and confusing them is how products die slowly.",
        confidence: 82,
      },
    },
    socraticQuestions: [
      "If you could only solve one problem for your users this quarter, which one would make them tell a colleague about your product?",
      "What are your users doing right before and right after they use your product? The edges of the workflow often matter more than the center.",
      "What would happen if you shipped nothing for 90 days and just watched how people use what you've already built?",
    ],
  },
};

function classifyInput(text) {
  const lower = text.toLowerCase();
  if (/(team|colleague|manager|coworker|meeting|leadership|culture|hire|firing|conflict|collaborate)/i.test(lower)) return "team";
  if (/(career|job|role|quit|salary|promotion|interview|resume|hire me|should i stay|skill|transition)/i.test(lower)) return "career";
  if (/(product|feature|user|customer|ship|build|mvp|roadmap|launch|metric|retention|churn|onboard)/i.test(lower)) return "product";
  return "default";
}

let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx && typeof window !== "undefined") {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSound(type) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "tick") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === "layer") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.15);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === "insight") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523, now);
      gain.gain.setValueAtTime(0.07, now);
      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(659, now);
      osc2.connect(gain);
      osc.start(now);
      osc2.start(now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.stop(now + 0.5);
      osc2.stop(now + 0.5);
    } else if (type === "question") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.exponentialRampToValueAtTime(523, now + 0.2);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "submit") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(261, now);
      osc.frequency.exponentialRampToValueAtTime(523, now + 0.12);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (e) {}
}

function AnimatedText({ text, delay = 0, speed = 25, style, onComplete }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [started, text, speed]);

  if (!started) return null;

  return (
    <span style={{ ...style }}>
      {displayed}
      {displayed.length < text.length && (
        <span style={{
          display: "inline-block",
          width: 2,
          height: "1em",
          background: style?.color || "#6b7280",
          marginLeft: 2,
          animation: "blink 0.8s step-end infinite",
          verticalAlign: "text-bottom",
        }} />
      )}
    </span>
  );
}

function ConfidenceRing({ value, color, size = 52, delay = 0 }) {
  const [animValue, setAnimValue] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!visible) return;
    let frame;
    let start;
    const duration = 800;
    const animate = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimValue(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  if (!visible) return <div style={{ width: size, height: size }} />;

  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animValue / 100) * circumference;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#1f1f24" strokeWidth={4} />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={4}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.1s" }} />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, fontWeight: 800, color, fontFamily: "'DM Mono', monospace",
      }}>
        {animValue}
      </div>
    </div>
  );
}

function PulsingDot({ color, size = 8, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!visible) return null;
  return (
    <span style={{
      display: "inline-block", width: size, height: size, borderRadius: "50%",
      background: color, animation: "pulse 2s ease-in-out infinite",
      boxShadow: `0 0 8px ${color}60`,
    }} />
  );
}

export default function ThinkingPartner() {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeLayer, setActiveLayer] = useState(-1);
  const [completedLayers, setCompletedLayers] = useState([]);
  const [showSocratic, setShowSocratic] = useState(false);
  const [scenario, setScenario] = useState(null);
  const [layerThoughts, setLayerThoughts] = useState({});
  const [showInsight, setShowInsight] = useState({});
  const resultRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const sound = useCallback((type) => {
    if (soundEnabled) playSound(type);
  }, [soundEnabled]);

  const startThinking = useCallback((text) => {
    if (!text.trim()) return;
    sound("submit");
    const classified = classifyInput(text);
    setScenario(scenarios[classified]);
    setQuery(text);
    setInput(text);
    setSubmitted(true);
    setActiveLayer(-1);
    setCompletedLayers([]);
    setShowSocratic(false);
    setLayerThoughts({});
    setShowInsight({});

    setTimeout(() => {
      setActiveLayer(0);
      sound("layer");
    }, 600);
  }, [sound]);

  const handleSubmit = (e) => {
    e.preventDefault();
    startThinking(input);
  };

  useEffect(() => {
    if (activeLayer < 0 || !scenario) return;
    const layerId = cognitiveLayerOrder[activeLayer];
    if (!layerId) return;

    const thoughts = scenario.layers[layerId].thoughts;
    let i = 0;
    const showNextThought = () => {
      if (i < thoughts.length) {
        setLayerThoughts(prev => ({
          ...prev,
          [layerId]: [...(prev[layerId] || []), thoughts[i]],
        }));
        sound("tick");
        i++;
        setTimeout(showNextThought, 700 + Math.random() * 500);
      } else {
        setTimeout(() => {
          setShowInsight(prev => ({ ...prev, [layerId]: true }));
          sound("insight");
          setCompletedLayers(prev => [...prev, layerId]);

          if (activeLayer < cognitiveLayerOrder.length - 1) {
            setTimeout(() => {
              setActiveLayer(prev => prev + 1);
              sound("layer");
            }, 1200);
          } else {
            setTimeout(() => {
              setShowSocratic(true);
              sound("question");
            }, 1500);
          }
        }, 500);
      }
    };

    const timer = setTimeout(showNextThought, 400);
    return () => clearTimeout(timer);
  }, [activeLayer, scenario]);

  useEffect(() => {
    if (resultRef.current) {
      resultRef.current.scrollTo({ top: resultRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [activeLayer, layerThoughts, showInsight, showSocratic]);

  const handleReset = () => {
    setSubmitted(false);
    setInput("");
    setQuery("");
    setActiveLayer(-1);
    setCompletedLayers([]);
    setShowSocratic(false);
    setScenario(null);
    setLayerThoughts({});
    setShowInsight({});
  };

  const handleSocraticClick = (q) => {
    startThinking(q);
  };

  const suggestedQueries = [
    "My team keeps having the same argument and nothing changes",
    "I'm building a product but I'm not sure I'm solving the right problem",
    "Should I stay in my current role or make a career change?",
    "How do I make better decisions under uncertainty?",
  ];

  return (
    <div style={{
      background: "#0a0a0c",
      minHeight: "100vh",
      padding: "32px 24px",
      color: "#e2e8f0",
    }}>
      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.3); } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes expandIn { from { opacity: 0; transform: scale(0.95); max-height: 0; } to { opacity: 1; transform: scale(1); max-height: 500px; } }
        @keyframes glowPulse { 0%, 100% { box-shadow: 0 0 0px transparent; } 50% { box-shadow: 0 0 20px var(--glow-color); } }
        .fade-slide-in { animation: fadeSlideIn 0.4s ease-out forwards; }
        .expand-in { animation: expandIn 0.5s ease-out forwards; }
        input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #e2e8f0; cursor: pointer; border: 2px solid #0a0a0c; }
      `}</style>

      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: 3, textTransform: "uppercase" }}>
              Cognitive Architecture Demo
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              style={{
                background: "none", border: "1px solid #2d2d35", borderRadius: 6,
                padding: "4px 10px", fontSize: 11, color: soundEnabled ? "#9ca3af" : "#4b5563",
                cursor: "pointer", fontFamily: "'DM Mono', monospace",
                transition: "all 0.15s",
              }}
            >
              Sound {soundEnabled ? "On" : "Off"}
            </button>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#f9fafb", margin: "0 0 6px", letterSpacing: -0.5 }}>
            Thinking Partner
          </h1>
          <p style={{ fontSize: 14, color: "#6b7280", margin: 0, lineHeight: 1.7, maxWidth: 560 }}>
            Ask a question or describe a problem. Watch the system reason through it in visible cognitive layers, then engage with its Socratic follow-ups.
          </p>
        </div>

        {!submitted && (
          <div>
            <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
              <div style={{
                display: "flex", gap: 8,
                background: "#111114", borderRadius: 12, border: "1px solid #2d2d35",
                padding: 6, transition: "border-color 0.2s",
              }}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="What's on your mind?"
                  style={{
                    flex: 1, background: "none", border: "none", outline: "none",
                    color: "#e2e8f0", fontSize: 15, padding: "12px 14px",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  style={{
                    padding: "10px 24px", borderRadius: 8,
                    background: input.trim() ? "#6366f1" : "#1f1f24",
                    border: "none", color: input.trim() ? "#fff" : "#4b5563",
                    fontSize: 13, fontWeight: 700, cursor: input.trim() ? "pointer" : "default",
                    transition: "all 0.2s", fontFamily: "inherit",
                    transform: input.trim() ? "scale(1)" : "scale(0.98)",
                  }}
                >
                  Think
                </button>
              </div>
            </form>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, color: "#374151", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
                Try one of these
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {suggestedQueries.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => { setInput(q); sound("tick"); }}
                    style={{
                      background: "#111114", border: "1px solid #1f1f24", borderRadius: 8,
                      padding: "10px 14px", textAlign: "left", cursor: "pointer",
                      color: "#9ca3af", fontSize: 13, transition: "all 0.15s",
                      fontFamily: "inherit",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#6366f180"; e.currentTarget.style.color = "#e2e8f0"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1f1f24"; e.currentTarget.style.color = "#9ca3af"; }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              background: "#111114", borderRadius: 12, border: "1px solid #1f1f24",
              padding: 20,
            }}>
              <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>
                How It Works
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {cognitiveLayerOrder.map((id) => {
                  const meta = cognitiveLayerMeta[id];
                  return (
                    <div key={id} style={{
                      background: "#0a0a0c", borderRadius: 8, padding: "14px 12px",
                      border: `1px solid ${meta.color}30`, textAlign: "center",
                    }}>
                      <PulsingDot color={meta.color} size={8} delay={cognitiveLayerOrder.indexOf(id) * 200} />
                      <div style={{ fontSize: 12, fontWeight: 700, color: meta.color, marginTop: 8, marginBottom: 4 }}>
                        {meta.label}
                      </div>
                      <div style={{ fontSize: 10, color: "#4b5563", lineHeight: 1.5 }}>
                        {meta.description}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {submitted && scenario && (
          <div>
            <div style={{
              background: "#111114", borderRadius: 12, border: "1px solid #2d2d35",
              padding: "16px 20px", marginBottom: 16, display: "flex",
              justifyContent: "space-between", alignItems: "center",
            }}>
              <div>
                <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: 1, marginBottom: 4 }}>YOUR QUESTION</div>
                <div style={{ fontSize: 14, color: "#e2e8f0", fontWeight: 600 }}>{query}</div>
              </div>
              <button onClick={handleReset} style={{
                background: "none", border: "1px solid #2d2d35", borderRadius: 6,
                padding: "6px 14px", color: "#6b7280", fontSize: 11, cursor: "pointer",
                fontFamily: "'DM Mono', monospace", transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#6b728080"; e.currentTarget.style.color = "#9ca3af"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2d2d35"; e.currentTarget.style.color = "#6b7280"; }}
              >
                New question
              </button>
            </div>

            <div style={{
              display: "flex", gap: 6, marginBottom: 16,
              background: "#111114", borderRadius: 10, padding: 4, border: "1px solid #1f1f24",
            }}>
              {cognitiveLayerOrder.map((id, i) => {
                const meta = cognitiveLayerMeta[id];
                const isActive = i === activeLayer;
                const isCompleted = completedLayers.includes(id);
                return (
                  <div key={id} style={{
                    flex: 1, padding: "8px 10px", borderRadius: 7, textAlign: "center",
                    background: isActive ? meta.color + "20" : isCompleted ? meta.color + "10" : "transparent",
                    border: `1px solid ${isActive ? meta.color + "60" : "transparent"}`,
                    transition: "all 0.3s ease",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                      {isActive && <PulsingDot color={meta.color} size={6} />}
                      {isCompleted && <span style={{ fontSize: 10, color: meta.color }}>&#10003;</span>}
                      <span style={{
                        fontSize: 11, fontWeight: isActive ? 700 : 500,
                        color: isActive ? meta.color : isCompleted ? meta.color + "aa" : "#374151",
                        transition: "color 0.3s",
                      }}>
                        {meta.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div ref={resultRef} style={{
              maxHeight: "calc(100vh - 320px)", overflowY: "auto",
              display: "flex", flexDirection: "column", gap: 12,
              paddingRight: 4,
            }}>
              {cognitiveLayerOrder.map((id, i) => {
                const meta = cognitiveLayerMeta[id];
                const thoughts = layerThoughts[id] || [];
                const hasInsight = showInsight[id];
                const isActive = i === activeLayer;

                if (i > activeLayer && !completedLayers.includes(id)) return null;

                return (
                  <div key={id} className="fade-slide-in" style={{
                    background: "#111114", borderRadius: 12,
                    border: `1px solid ${isActive ? meta.color + "40" : "#1f1f24"}`,
                    overflow: "hidden",
                    transition: "border-color 0.3s",
                  }}>
                    <div style={{
                      padding: "14px 20px",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      borderBottom: `1px solid ${meta.color}20`,
                      background: meta.color + "08",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: meta.color + "20", border: `2px solid ${meta.color}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 800, color: meta.color,
                          fontFamily: "'DM Mono', monospace",
                        }}>
                          {i + 1}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: meta.color }}>{meta.label}</div>
                          <div style={{ fontSize: 10, color: "#4b5563" }}>{meta.description}</div>
                        </div>
                      </div>
                      {hasInsight && (
                        <ConfidenceRing
                          value={scenario.layers[id].confidence}
                          color={meta.color}
                          size={44}
                          delay={0}
                        />
                      )}
                    </div>

                    <div style={{ padding: "16px 20px" }}>
                      {thoughts.map((t, ti) => (
                        <div key={ti} className="fade-slide-in" style={{
                          display: "flex", gap: 10, alignItems: "flex-start",
                          marginBottom: 8, opacity: hasInsight ? 0.5 : 1,
                          transition: "opacity 0.5s",
                        }}>
                          <div style={{
                            width: 4, height: 4, borderRadius: "50%", marginTop: 8,
                            background: meta.color, flexShrink: 0,
                          }} />
                          <span style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.6, fontFamily: "'DM Mono', monospace" }}>
                            {t}
                          </span>
                        </div>
                      ))}

                      {isActive && !hasInsight && thoughts.length > 0 && thoughts.length < scenario.layers[id].thoughts.length && (
                        <div style={{ display: "flex", gap: 4, paddingLeft: 14, marginTop: 4 }}>
                          {[0, 1, 2].map(d => (
                            <div key={d} style={{
                              width: 5, height: 5, borderRadius: "50%", background: meta.color,
                              animation: `pulse 1.2s ease-in-out ${d * 0.2}s infinite`,
                            }} />
                          ))}
                        </div>
                      )}

                      {hasInsight && (
                        <div className="expand-in" style={{
                          marginTop: 12, padding: "14px 16px",
                          background: meta.color + "10",
                          borderRadius: 8, borderLeft: `3px solid ${meta.color}`,
                        }}>
                          <div style={{ fontSize: 10, color: meta.color, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6, fontWeight: 700 }}>
                            Insight
                          </div>
                          <p style={{ fontSize: 14, color: "#e2e8f0", lineHeight: 1.8, margin: 0 }}>
                            <AnimatedText
                              text={scenario.layers[id].insight}
                              speed={18}
                              style={{ color: "#e2e8f0" }}
                            />
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {showSocratic && (
                <div className="fade-slide-in" style={{
                  background: "#111114", borderRadius: 12, border: "1px solid #ec489940",
                  padding: 24, marginTop: 4,
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 10, marginBottom: 16,
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%",
                      background: "#ec489920", border: "2px solid #ec4899",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, color: "#ec4899",
                    }}>
                      ?
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#ec4899" }}>Socratic Inquiry</div>
                      <div style={{ fontSize: 10, color: "#4b5563" }}>Questions designed to deepen your understanding</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {scenario.socraticQuestions.map((q, i) => (
                      <button
                        key={i}
                        className="fade-slide-in"
                        style={{
                          background: "#0a0a0c",
                          border: "1px solid #1f1f24",
                          borderRadius: 8,
                          padding: "14px 16px",
                          textAlign: "left",
                          cursor: "pointer",
                          color: "#d1d5db",
                          fontSize: 13,
                          lineHeight: 1.7,
                          transition: "all 0.2s",
                          fontFamily: "inherit",
                          animationDelay: `${i * 0.15}s`,
                          animationFillMode: "backwards",
                        }}
                        onClick={() => handleSocraticClick(q)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#ec489960";
                          e.currentTarget.style.background = "#ec489908";
                          e.currentTarget.style.transform = "translateX(4px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#1f1f24";
                          e.currentTarget.style.background = "#0a0a0c";
                          e.currentTarget.style.transform = "translateX(0)";
                        }}
                      >
                        <span style={{ color: "#ec4899", marginRight: 8, fontWeight: 700 }}>{i + 1}.</span>
                        {q}
                      </button>
                    ))}
                  </div>

                  <div style={{
                    marginTop: 16, paddingTop: 16, borderTop: "1px solid #1f1f24",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <span style={{ fontSize: 11, color: "#374151" }}>
                      Click a question to explore further, or ask something new
                    </span>
                    <button onClick={handleReset} style={{
                      background: "#6366f1", border: "none", borderRadius: 6,
                      padding: "8px 16px", color: "#fff", fontSize: 12,
                      fontWeight: 700, cursor: "pointer", transition: "all 0.15s",
                      fontFamily: "inherit",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                    >
                      New question
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
