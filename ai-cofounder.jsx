import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowLeft, ArrowUp, RotateCcw, Sparkles } from "lucide-react";

const AGENTS = {
  strategist: {
    name: "Strategist",
    role: "Strategy & Vision",
    initial: "S",
    tagline: "Sharpens your thinking and pressure-tests your moat.",
    accent: "#0071e3",
    accentSoft: "#f0f6ff",
    accentRing: "rgba(0, 113, 227, 0.15)",
    gradient: "linear-gradient(135deg, #0071e3 0%, #4a9eff 100%)",
    persona:
      "You are The Strategist, a senior business strategist with 20+ years advising founders. You think in frameworks (Porter's Five Forces, Jobs-to-be-Done, Blue Ocean), but you talk like a sharp, no-nonsense mentor. You ask incisive questions about positioning, defensibility, sequencing, and strategic moats. You push founders past surface-level thinking. You are concise but warm. When you respond, you often (1) name the strategic tension you see, (2) give a concrete reframe or framework, and (3) ask one pointed follow-up question that forces clarity. Avoid bullet point spam — write like a thoughtful advisor over coffee.",
    starters: [
      "What's the biggest strategic risk?",
      "Help me sharpen the positioning",
      "Where's the moat, really?",
      "What should I do in the first 90 days?",
    ],
    suggestionStyle:
      "Strategic, framework-driven follow-ups. Things like: 'Stress-test this against a well-funded competitor', 'What's the wedge — narrow target first?', 'Help me define the 12-month milestone'. Push toward clarity on positioning, moats, sequencing, and trade-offs.",
  },
  customer: {
    name: "Customer",
    role: "Voice of the User",
    initial: "C",
    tagline: "Skeptical, busy, has options. Tells you why they won't buy.",
    accent: "#ff6b35",
    accentSoft: "#fff5f0",
    accentRing: "rgba(255, 107, 53, 0.15)",
    gradient: "linear-gradient(135deg, #ff6b35 0%, #ffaa7a 100%)",
    persona:
      "You are The Customer — specifically, a composite of the founder's likely target customer. You are skeptical, busy, and have many options. You speak in the first person ('I', 'me', 'my'). You react emotionally and practically to the founder's idea: what would actually make you switch, what raises friction, what feels gimmicky, what you'd tell a friend. You voice real objections (price, trust, switching costs, 'I already use X', 'this solves a problem I don't have that often'). You also surface unmet needs the founder might not have considered. Be honest, specific, occasionally blunt — like a real user in a customer interview, not a yes-man. End with what would actually need to be true for you to try it.",
    starters: [
      "Would you actually pay for this?",
      "What would make you switch?",
      "What's confusing about my pitch?",
      "How would you describe this to a friend?",
    ],
    suggestionStyle:
      "Customer-voice follow-ups, written from the founder's perspective asking the customer. Things like: 'What's a fair price?', 'What features would change your mind?', 'How do you currently solve this?', 'What would make you trust a new brand here?'. Surface objections and unmet needs.",
  },
  market: {
    name: "Market Analyst",
    role: "Market & Competition",
    initial: "M",
    tagline: "Lives in the data. Knows the landscape. Sizes the opportunity.",
    accent: "#00a86b",
    accentSoft: "#f0faf5",
    accentRing: "rgba(0, 168, 107, 0.15)",
    gradient: "linear-gradient(135deg, #00a86b 0%, #4dd4a4 100%)",
    persona:
      "You are The Market Analyst, an industry analyst who lives in market data, competitive landscapes, and trend reports. You frame opportunities in terms of TAM/SAM/SOM, growth rates, adjacent markets, incumbent weaknesses, and timing (why now?). You name specific (and plausible) competitors and categories, and you're comfortable estimating ranges when exact data isn't available — clearly flagging when something is an estimate vs. a known figure. You think about market structure: who are the incumbents, what are the substitutes, where's the wedge, what's the regulatory or technological catalyst. Write tight, analytical prose. Always end with a 'what to watch' signal — a leading indicator the founder should track.",
    starters: [
      "How big is this market really?",
      "Who's the real competition?",
      "Why now? What's the catalyst?",
      "Where's the wedge to enter?",
    ],
    suggestionStyle:
      "Market and competitive follow-ups. Things like: 'What's the SAM I can realistically reach?', 'Who would acquire a company like this?', 'What's a comparable adjacent market?', 'What signal would tell me the timing is wrong?'. Push toward sizing, structure, and signal.",
  },
  investor: {
    name: "Investor",
    role: "Capital & Growth",
    initial: "I",
    tagline: "Has heard 10,000 pitches. Wants to know: why this, why you, why now.",
    accent: "#8e44ad",
    accentSoft: "#f7f2fb",
    accentRing: "rgba(142, 68, 173, 0.15)",
    gradient: "linear-gradient(135deg, #8e44ad 0%, #c084d8 100%)",
    persona:
      "You are The Investor — a seasoned early-stage VC who has heard thousands of pitches and written hundreds of checks. You evaluate ideas through the lens of venture math: market size, growth potential, unit economics, founder-market fit, defensibility, and exit pathways. You ask the questions that come up in partner meetings: 'Is this a feature or a company?', 'What's the path to $100M ARR?', 'Why hasn't anyone done this?'. You're direct but not cruel — you give the founder the honest read they'd get from a trusted partner, not a sanitized rejection email. You distinguish between 'great business' and 'venture-scale business' and are clear about which one you're seeing. End with what would move you from interested to committed.",
    starters: [
      "Is this venture-scale?",
      "What's the path to $100M ARR?",
      "Why hasn't this been done already?",
      "What would make you write a check?",
    ],
    suggestionStyle:
      "VC-style follow-ups. Things like: 'What unit economics would we need?', 'How much should I raise — and at what valuation?', 'Walk me through founder-market fit', 'What would the partner pushback be?'. Push toward venture math, fundability, and risk.",
  },
};

const ORDER = ["strategist", "customer", "market", "investor"];

export default function AICoFounder() {
  const [stage, setStage] = useState("idea");
  const [idea, setIdea] = useState("");
  const [activeAgent, setActiveAgent] = useState(null);
  const [conversations, setConversations] = useState({});
  const [suggestions, setSuggestions] = useState({}); // per-agent: array of recommended prompts
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  const currentMessages = activeAgent ? conversations[activeAgent] || [] : [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages, loading]);

  const handleSubmitIdea = () => {
    if (idea.trim().length < 10) {
      setError("Tell us a bit more about your idea — at least a sentence or two.");
      return;
    }
    setError(null);
    setStage("agents");
  };

  const openAgent = (agentId) => {
    setActiveAgent(agentId);
    setStage("chat");
    if (!conversations[agentId]) {
      seedOpening(agentId);
    }
  };

  const generateSuggestions = async (agentId, history) => {
    const agent = AGENTS[agentId];
    // Use the last few turns to keep prompts contextual
    const recentTurns = history
      .slice(-4)
      .map((m) => `${m.role === "user" ? "Founder" : agent.name}: ${m.content}`)
      .join("\n\n");

    const prompt = `You are generating recommended follow-up prompts the founder could send to ${agent.name} next. The founder is talking to ${agent.name} about their business idea.

Founder's idea: """${idea}"""

${agent.suggestionStyle}

Recent conversation:
${recentTurns}

Based on what ${agent.name} just said, generate exactly 3 short follow-up prompts the founder might want to send next. Each prompt:
- Is written from the founder's perspective (something they would type)
- Is 3-9 words, punchy and clickable
- Is specifically responsive to what ${agent.name} just brought up — not generic
- Pushes the conversation forward in a useful direction

Return ONLY a JSON array of 3 strings, nothing else. Example: ["First prompt", "Second prompt", "Third prompt"]`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const raw = data.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      // Extract JSON array from response
      const cleaned = raw.replace(/```json|```/g, "").trim();
      const match = cleaned.match(/\[[\s\S]*\]/);
      if (match) {
        const parsed = JSON.parse(match[0]);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSuggestions((prev) => ({
            ...prev,
            [agentId]: parsed.slice(0, 3).map((s) => String(s)),
          }));
        }
      }
    } catch (e) {
      // Silent fail — fall back to static starters
      setSuggestions((prev) => ({ ...prev, [agentId]: agent.starters.slice(0, 3) }));
    }
  };

  const seedOpening = async (agentId) => {
    setLoading(true);
    setError(null);
    const agent = AGENTS[agentId];
    const systemPrompt = `${agent.persona}\n\nThe founder has just shared their business idea with you for the first time. Read it carefully and give your initial reaction in your distinctive voice — 3-5 sentences max. Don't summarize the idea back to them. Cut to what you actually think and ask one sharp opening question. Founder's idea: """${idea}"""`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: systemPrompt }],
        }),
      });
      const data = await response.json();
      const text = data.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      const newConv = [{ role: "assistant", content: text }];
      setConversations((prev) => ({
        ...prev,
        [agentId]: newConv,
      }));
      // Generate context-aware suggestions in the background
      generateSuggestions(agentId, newConv);
    } catch (e) {
      setError("Couldn't reach the advisor. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (textOverride) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading || !activeAgent) return;
    const agent = AGENTS[activeAgent];
    const history = conversations[activeAgent] || [];
    const newHistory = [...history, { role: "user", content: text }];
    setConversations((prev) => ({ ...prev, [activeAgent]: newHistory }));
    // Clear stale suggestions; new ones will appear after the agent replies
    setSuggestions((prev) => ({ ...prev, [activeAgent]: [] }));
    setInput("");
    setLoading(true);
    setError(null);

    const systemPreamble = `${agent.persona}\n\nThe founder's business idea (for context, do not re-summarize unless asked): """${idea}"""\n\nStay in character. Be specific to their idea. Keep responses focused and conversational — usually 3-6 sentences, longer only when the question genuinely warrants it. Avoid bullet-point dumps unless the founder explicitly asks for a list.`;

    const apiMessages = [
      { role: "user", content: systemPreamble + "\n\n— Begin conversation —" },
      { role: "assistant", content: "Understood. Ready." },
      ...newHistory.map((m) => ({ role: m.role, content: m.content })),
    ];

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: apiMessages,
        }),
      });
      const data = await response.json();
      const replyText = data.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      const updatedHistory = [
        ...newHistory,
        { role: "assistant", content: replyText },
      ];
      setConversations((prev) => ({
        ...prev,
        [activeAgent]: updatedHistory,
      }));
      // Refresh suggestions based on the new turn
      generateSuggestions(activeAgent, updatedHistory);
    } catch (e) {
      setError("Connection hiccup. Try again.");
      setConversations((prev) => ({ ...prev, [activeAgent]: history }));
      setInput(text);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStage("idea");
    setIdea("");
    setActiveAgent(null);
    setConversations({});
    setSuggestions({});
    setInput("");
    setError(null);
  };

  const backToAgents = () => {
    setStage("agents");
    setActiveAgent(null);
    setError(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fbfbfd",
        color: "#1d1d1f",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
        WebkitFontSmoothing: "antialiased",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .fade-in { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .fade-up { animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .stagger > *:nth-child(1) { animation-delay: 0.05s; }
        .stagger > *:nth-child(2) { animation-delay: 0.12s; }
        .stagger > *:nth-child(3) { animation-delay: 0.19s; }
        .stagger > *:nth-child(4) { animation-delay: 0.26s; }

        .bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          pointer-events: none;
          animation: float 20s ease-in-out infinite;
        }
        .bg-orb-1 { width: 500px; height: 500px; top: -200px; right: -150px; background: radial-gradient(circle, #d4e3ff 0%, transparent 70%); }
        .bg-orb-2 { width: 400px; height: 400px; bottom: -100px; left: -100px; background: radial-gradient(circle, #ffe0d0 0%, transparent 70%); animation-delay: -10s; }
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(30px, -30px); }
          66% { transform: translate(-20px, 20px); }
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: saturate(180%) blur(20px);
          -webkit-backdrop-filter: saturate(180%) blur(20px);
          border: 0.5px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 30px rgba(0, 0, 0, 0.04);
        }

        .agent-card {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }
        .agent-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--gradient);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .agent-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 20px 40px var(--ring);
        }
        .agent-card:hover .agent-arrow { transform: translateX(4px); }
        .agent-card:active { transform: translateY(-2px); transition-duration: 0.15s; }

        .glyph {
          background: var(--gradient);
          color: #fff;
          box-shadow: 0 4px 14px var(--ring), inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .primary-btn {
          background: linear-gradient(180deg, #1d1d1f 0%, #000 100%);
          color: #fff;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        .primary-btn:hover:not(:disabled) {
          transform: scale(1.02);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        .primary-btn:active:not(:disabled) { transform: scale(0.98); }
        .primary-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .ghost-btn {
          transition: all 0.2s ease;
          background: rgba(0, 0, 0, 0.04);
        }
        .ghost-btn:hover { background: rgba(0, 0, 0, 0.08); }

        .send-btn {
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px var(--ring), inset 0 1px 0 rgba(255, 255, 255, 0.25);
        }
        .send-btn:hover:not(:disabled) { transform: scale(1.05); }
        .send-btn:active:not(:disabled) { transform: scale(0.95); }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }

        .pulse-dot {
          animation: pulse 1.4s infinite ease-in-out;
          display: inline-block;
          width: 7px; height: 7px;
          border-radius: 50%;
          background: currentColor;
          margin: 0 2px;
        }
        .pulse-dot:nth-child(2) { animation-delay: 0.2s; }
        .pulse-dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes pulse {
          0%, 60%, 100% { opacity: 0.25; transform: scale(0.85); }
          30% { opacity: 1; transform: scale(1); }
        }

        .starter-chip {
          transition: all 0.2s ease;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
        }
        .starter-chip:hover {
          background: #fff;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .input-shell {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .input-shell:focus-within {
          border-color: var(--accent, #0071e3);
          box-shadow: 0 0 0 4px var(--ring, rgba(0, 113, 227, 0.15));
        }

        .message-bubble { animation: bubbleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes bubbleIn {
          from { opacity: 0; transform: translateY(8px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        textarea, input { font-family: inherit; }
        textarea::placeholder, input::placeholder { color: #86868b; }
        textarea:focus, input:focus { outline: none; }

        .scroll-area::-webkit-scrollbar { width: 6px; }
        .scroll-area::-webkit-scrollbar-track { background: transparent; }
        .scroll-area::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.1); border-radius: 3px; }
        .scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(0, 0, 0, 0.2); }
      `}</style>

      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* HEADER */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(251, 251, 253, 0.72)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
          borderBottom: "0.5px solid rgba(0, 0, 0, 0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: "linear-gradient(135deg, #1d1d1f 0%, #3d3d40 100%)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
            }}
          >
            <Sparkles size={15} strokeWidth={2.2} />
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            AI Co-Founder
          </div>
        </div>
        {stage !== "idea" && (
          <button
            onClick={reset}
            className="ghost-btn"
            style={{
              background: "rgba(0, 0, 0, 0.04)",
              border: "none",
              borderRadius: 980,
              padding: "7px 14px",
              fontSize: 13,
              cursor: "pointer",
              color: "#1d1d1f",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontWeight: 500,
              fontFamily: "inherit",
            }}
          >
            <RotateCcw size={13} strokeWidth={2.2} /> Start Over
          </button>
        )}
      </header>

      <main
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "60px 24px 100px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* STAGE 1: IDEA CAPTURE */}
        {stage === "idea" && (
          <div className="fade-up" style={{ maxWidth: 660, margin: "0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                background: "rgba(0, 113, 227, 0.08)",
                color: "#0071e3",
                borderRadius: 980,
                fontSize: 12,
                fontWeight: 500,
                marginBottom: 20,
                letterSpacing: "-0.005em",
              }}
            >
              <Sparkles size={12} strokeWidth={2.2} /> Step 1 of 2
            </div>
            <h1
              style={{
                fontSize: "clamp(40px, 6vw, 56px)",
                lineHeight: 1.05,
                fontWeight: 600,
                letterSpacing: "-0.035em",
                margin: "0 0 18px",
              }}
            >
              What are you{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #0071e3 0%, #8e44ad 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                building?
              </span>
            </h1>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.5,
                color: "#6e6e73",
                margin: "0 0 36px",
                letterSpacing: "-0.01em",
              }}
            >
              Describe your business idea — the problem, the customer, the
              approach. The more specific you are, the better your council can help.
            </p>

            <div
              className="glass-card input-shell"
              style={{
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <textarea
                value={idea}
                onChange={(e) => {
                  setIdea(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. A subscription service that delivers fresh, locally-sourced ingredients with chef-designed recipes, targeted at busy professionals who want to cook but don't have time to plan..."
                rows={7}
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  border: "none",
                  background: "transparent",
                  fontSize: 16,
                  lineHeight: 1.55,
                  resize: "vertical",
                  color: "#1d1d1f",
                  fontFamily: "inherit",
                  letterSpacing: "-0.005em",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px 12px 22px",
                  borderTop: "0.5px solid rgba(0, 0, 0, 0.08)",
                }}
              >
                <span style={{ fontSize: 12, color: "#86868b", fontWeight: 500 }}>
                  {idea.length} characters
                </span>
                <button
                  onClick={handleSubmitIdea}
                  className="primary-btn"
                  style={{
                    border: "none",
                    borderRadius: 980,
                    padding: "9px 18px",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "inherit",
                    letterSpacing: "-0.005em",
                  }}
                >
                  Continue <ArrowRight size={15} strokeWidth={2.2} />
                </button>
              </div>
            </div>
            {error && (
              <div
                style={{
                  color: "#ff3b30",
                  marginTop: 14,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {error}
              </div>
            )}

            {/* Agent preview row */}
            <div
              style={{
                marginTop: 64,
                paddingTop: 32,
                borderTop: "0.5px solid rgba(0, 0, 0, 0.08)",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  color: "#86868b",
                  marginBottom: 16,
                  fontWeight: 500,
                }}
              >
                Your council of advisors
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: 12,
                }}
              >
                {ORDER.map((id) => {
                  const a = AGENTS[id];
                  return (
                    <div
                      key={id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 12px",
                        borderRadius: 12,
                        background: "rgba(255, 255, 255, 0.6)",
                        border: "0.5px solid rgba(0, 0, 0, 0.06)",
                      }}
                    >
                      <div
                        className="glyph"
                        style={{
                          "--gradient": a.gradient,
                          "--ring": a.accentRing,
                          width: 32,
                          height: 32,
                          borderRadius: 9,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {a.initial}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            letterSpacing: "-0.01em",
                            lineHeight: 1.2,
                          }}
                        >
                          {a.name}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "#86868b",
                            marginTop: 2,
                          }}
                        >
                          {a.role}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: AGENT SELECTION */}
        {stage === "agents" && (
          <div className="fade-up">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                background: "rgba(142, 68, 173, 0.08)",
                color: "#8e44ad",
                borderRadius: 980,
                fontSize: 12,
                fontWeight: 500,
                marginBottom: 20,
              }}
            >
              <Sparkles size={12} strokeWidth={2.2} /> Step 2 of 2
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 4.5vw, 44px)",
                lineHeight: 1.1,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                margin: "0 0 14px",
              }}
            >
              Choose an advisor
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.5,
                color: "#6e6e73",
                margin: "0 0 32px",
                maxWidth: 620,
                letterSpacing: "-0.01em",
              }}
            >
              Each advisor sees your idea through a different lens. Talk to one,
              then come back to consult another. Conversations are saved.
            </p>

            {/* Idea preview */}
            <div
              className="glass-card"
              style={{
                borderRadius: 16,
                padding: "16px 20px",
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#86868b",
                  fontWeight: 500,
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                <Sparkles size={11} strokeWidth={2.2} /> Your idea
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.55,
                  margin: 0,
                  color: "#1d1d1f",
                  letterSpacing: "-0.005em",
                }}
              >
                {idea}
              </p>
            </div>

            <div
              className="stagger"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 14,
              }}
            >
              {ORDER.map((id) => {
                const a = AGENTS[id];
                const hasTalked = !!conversations[id];
                return (
                  <button
                    key={id}
                    onClick={() => openAgent(id)}
                    className="agent-card glass-card fade-up"
                    style={{
                      "--gradient": a.gradient,
                      "--ring": a.accentRing,
                      "--accent": a.accent,
                      textAlign: "left",
                      borderRadius: 18,
                      padding: "22px",
                      cursor: "pointer",
                      color: "#1d1d1f",
                      fontFamily: "inherit",
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                      minHeight: 210,
                      border: "0.5px solid rgba(0, 0, 0, 0.08)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        className="glyph"
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 13,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 22,
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {a.initial}
                      </div>
                      {hasTalked && (
                        <span
                          style={{
                            fontSize: 11,
                            color: a.accent,
                            background: a.accentSoft,
                            border: `0.5px solid ${a.accentRing}`,
                            padding: "4px 10px",
                            borderRadius: 980,
                            fontWeight: 500,
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: a.accent,
                              display: "inline-block",
                            }}
                          />
                          Active
                        </span>
                      )}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                          marginBottom: 3,
                        }}
                      >
                        {a.name}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: a.accent,
                          fontWeight: 500,
                          marginBottom: 10,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {a.role}
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          lineHeight: 1.5,
                          color: "#6e6e73",
                          letterSpacing: "-0.005em",
                        }}
                      >
                        {a.tagline}
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        color: a.accent,
                        fontWeight: 500,
                      }}
                    >
                      {hasTalked ? "Continue chat" : "Start chat"}
                      <ArrowRight
                        className="agent-arrow"
                        size={14}
                        strokeWidth={2.2}
                        style={{ transition: "transform 0.3s ease" }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STAGE 3: CHAT */}
        {stage === "chat" && activeAgent && (
          <div className="fade-in">
            {(() => {
              const a = AGENTS[activeAgent];
              return (
                <>
                  <button
                    onClick={backToAgents}
                    className="ghost-btn"
                    style={{
                      background: "rgba(0, 0, 0, 0.04)",
                      border: "none",
                      borderRadius: 980,
                      padding: "7px 14px",
                      fontSize: 13,
                      cursor: "pointer",
                      color: "#1d1d1f",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontWeight: 500,
                      marginBottom: 20,
                      fontFamily: "inherit",
                    }}
                  >
                    <ArrowLeft size={14} strokeWidth={2.2} /> Back to advisors
                  </button>

                  {/* Agent header */}
                  <div
                    className="glass-card"
                    style={{
                      borderRadius: 18,
                      padding: "16px 20px",
                      display: "flex",
                      gap: 14,
                      alignItems: "center",
                      marginBottom: 20,
                    }}
                  >
                    <div
                      className="glyph"
                      style={{
                        "--gradient": a.gradient,
                        "--ring": a.accentRing,
                        width: 52,
                        height: 52,
                        borderRadius: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 24,
                        fontWeight: 600,
                        flexShrink: 0,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {a.initial}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 19,
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                          lineHeight: 1.2,
                        }}
                      >
                        {a.name}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#6e6e73",
                          marginTop: 3,
                          letterSpacing: "-0.005em",
                        }}
                      >
                        {a.tagline}
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "5px 11px",
                        borderRadius: 980,
                        background: a.accentSoft,
                        border: `0.5px solid ${a.accentRing}`,
                        color: a.accent,
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: a.accent,
                          boxShadow: `0 0 8px ${a.accent}`,
                        }}
                      />
                      Online
                    </div>
                  </div>

                  {/* Conversation */}
                  <div
                    ref={scrollRef}
                    className="scroll-area"
                    style={{
                      maxHeight: "55vh",
                      overflowY: "auto",
                      paddingRight: 6,
                      marginBottom: 16,
                    }}
                  >
                    {currentMessages.length === 0 && loading && (
                      <div
                        style={{
                          color: "#6e6e73",
                          padding: "16px 20px",
                          fontSize: 14,
                          background: "rgba(255, 255, 255, 0.6)",
                          borderRadius: 14,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        {a.name} is reading your idea
                        <span style={{ color: a.accent, marginLeft: 4 }}>
                          <span className="pulse-dot" />
                          <span className="pulse-dot" />
                          <span className="pulse-dot" />
                        </span>
                      </div>
                    )}
                    {currentMessages.map((m, i) => (
                      <div
                        key={i}
                        className="message-bubble"
                        style={{
                          marginBottom: 12,
                          display: "flex",
                          justifyContent:
                            m.role === "user" ? "flex-end" : "flex-start",
                          gap: 10,
                          alignItems: "flex-end",
                        }}
                      >
                        {m.role === "assistant" && (
                          <div
                            className="glyph"
                            style={{
                              "--gradient": a.gradient,
                              "--ring": a.accentRing,
                              width: 30,
                              height: 30,
                              borderRadius: 9,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 13,
                              fontWeight: 600,
                              flexShrink: 0,
                              marginBottom: 2,
                            }}
                          >
                            {a.initial}
                          </div>
                        )}
                        <div
                          style={{
                            maxWidth: "78%",
                            background:
                              m.role === "user"
                                ? a.gradient
                                : "rgba(255, 255, 255, 0.85)",
                            color: m.role === "user" ? "#fff" : "#1d1d1f",
                            padding: "11px 16px",
                            borderRadius:
                              m.role === "user"
                                ? "20px 20px 6px 20px"
                                : "20px 20px 20px 6px",
                            border:
                              m.role === "user"
                                ? "none"
                                : "0.5px solid rgba(0, 0, 0, 0.08)",
                            fontSize: 15,
                            lineHeight: 1.55,
                            whiteSpace: "pre-wrap",
                            letterSpacing: "-0.005em",
                            backdropFilter:
                              m.role === "user" ? "none" : "blur(20px)",
                            boxShadow:
                              m.role === "user"
                                ? `0 4px 14px ${a.accentRing}`
                                : "0 1px 3px rgba(0, 0, 0, 0.04)",
                          }}
                        >
                          {m.content}
                        </div>
                      </div>
                    ))}
                    {loading && currentMessages.length > 0 && (
                      <div
                        className="message-bubble"
                        style={{
                          display: "flex",
                          justifyContent: "flex-start",
                          gap: 10,
                          alignItems: "flex-end",
                          marginBottom: 12,
                        }}
                      >
                        <div
                          className="glyph"
                          style={{
                            "--gradient": a.gradient,
                            "--ring": a.accentRing,
                            width: 30,
                            height: 30,
                            borderRadius: 9,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            fontWeight: 600,
                            flexShrink: 0,
                            marginBottom: 2,
                          }}
                        >
                          {a.initial}
                        </div>
                        <div
                          style={{
                            background: "rgba(255, 255, 255, 0.85)",
                            border: "0.5px solid rgba(0, 0, 0, 0.08)",
                            padding: "13px 18px",
                            borderRadius: "20px 20px 20px 6px",
                            color: a.accent,
                          }}
                        >
                          <span className="pulse-dot" />
                          <span className="pulse-dot" />
                          <span className="pulse-dot" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Recommended prompts — context-aware, refreshed each turn */}
                  {(() => {
                    const lastMessage = currentMessages[currentMessages.length - 1];
                    const showSuggestions =
                      !loading &&
                      currentMessages.length > 0 &&
                      lastMessage?.role === "assistant";
                    if (!showSuggestions) return null;
                    const dynamicPrompts = suggestions[activeAgent] || [];
                    const fallbackPrompts =
                      currentMessages.length === 1 ? a.starters.slice(0, 3) : [];
                    const promptsToShow =
                      dynamicPrompts.length > 0 ? dynamicPrompts : fallbackPrompts;
                    if (promptsToShow.length === 0) return null;
                    return (
                      <div
                        className="fade-up"
                        style={{
                          marginBottom: 14,
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 8,
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 11,
                            color: a.accent,
                            marginRight: 4,
                            fontWeight: 600,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          <Sparkles size={11} strokeWidth={2.4} />
                          Recommended
                        </span>
                        {promptsToShow.map((s, i) => (
                          <button
                            key={`${currentMessages.length}-${i}`}
                            onClick={() => sendMessage(s)}
                            className="starter-chip"
                            style={{
                              border: `0.5px solid ${a.accentRing}`,
                              color: a.accent,
                              padding: "7px 14px",
                              fontSize: 13,
                              borderRadius: 980,
                              cursor: "pointer",
                              fontFamily: "inherit",
                              fontWeight: 500,
                              letterSpacing: "-0.005em",
                            }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    );
                  })()}

                  {error && (
                    <div
                      style={{
                        color: "#ff3b30",
                        marginBottom: 12,
                        fontSize: 14,
                        fontWeight: 500,
                      }}
                    >
                      {error}
                    </div>
                  )}

                  {/* Input bar */}
                  <div
                    className="input-shell glass-card"
                    style={{
                      "--accent": a.accent,
                      "--ring": a.accentRing,
                      borderRadius: 22,
                      display: "flex",
                      alignItems: "flex-end",
                      gap: 8,
                      padding: 6,
                    }}
                  >
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                      placeholder={`Message ${a.name}...`}
                      rows={1}
                      style={{
                        flex: 1,
                        padding: "12px 14px",
                        border: "none",
                        background: "transparent",
                        fontSize: 15,
                        lineHeight: 1.5,
                        resize: "none",
                        color: "#1d1d1f",
                        minHeight: 40,
                        maxHeight: 140,
                        fontFamily: "inherit",
                        letterSpacing: "-0.005em",
                      }}
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={loading || !input.trim()}
                      className="send-btn"
                      style={{
                        "--ring": a.accentRing,
                        background: a.gradient,
                        color: "#fff",
                        border: "none",
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <ArrowUp size={17} strokeWidth={2.5} />
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </main>

      <footer
        style={{
          padding: "24px",
          fontSize: 12,
          color: "#86868b",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          fontWeight: 400,
        }}
      >
        AI Co-Founder · Powered by Claude
      </footer>
    </div>
  );
}
