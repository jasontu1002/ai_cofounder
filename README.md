<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>AI Co-Founder</title>
<style>
  :root {
    --bg: #fbfbfd;
    --text: #1d1d1f;
    --text-soft: #6e6e73;
    --text-muted: #86868b;
    --border: rgba(0, 0, 0, 0.08);
    --border-soft: rgba(0, 0, 0, 0.06);
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
  }
  button { font-family: inherit; cursor: pointer; }
  textarea, input { font-family: inherit; }
  textarea:focus, input:focus { outline: none; }
  textarea::placeholder, input::placeholder { color: var(--text-muted); }

  /* Background orbs */
  .bg-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.4;
    pointer-events: none;
    animation: float 20s ease-in-out infinite;
    z-index: 0;
  }
  .bg-orb-1 { width: 500px; height: 500px; top: -200px; right: -150px; background: radial-gradient(circle, #d4e3ff 0%, transparent 70%); }
  .bg-orb-2 { width: 400px; height: 400px; bottom: -100px; left: -100px; background: radial-gradient(circle, #ffe0d0 0%, transparent 70%); animation-delay: -10s; }
  @keyframes float {
    0%, 100% { transform: translate(0, 0); }
    33% { transform: translate(30px, -30px); }
    66% { transform: translate(-20px, 20px); }
  }

  /* Animations */
  .fade-in { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .fade-up { animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  .stagger > *:nth-child(1) { animation-delay: 0.05s; }
  .stagger > *:nth-child(2) { animation-delay: 0.12s; }
  .stagger > *:nth-child(3) { animation-delay: 0.19s; }
  .stagger > *:nth-child(4) { animation-delay: 0.26s; }

  /* Glass card */
  .glass-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    border: 0.5px solid var(--border);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 30px rgba(0, 0, 0, 0.04);
  }

  /* Header */
  header.app-header {
    position: sticky;
    top: 0;
    z-index: 50;
    padding: 14px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(251, 251, 253, 0.72);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    border-bottom: 0.5px solid var(--border);
  }
  .brand { display: flex; align-items: center; gap: 10px; }
  .brand-logo {
    width: 30px; height: 30px;
    border-radius: 9px;
    background: linear-gradient(135deg, #1d1d1f 0%, #3d3d40 100%);
    color: #fff;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }
  .brand-name { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; }

  /* Buttons */
  .ghost-btn {
    background: rgba(0, 0, 0, 0.04);
    border: none;
    border-radius: 980px;
    padding: 7px 14px;
    font-size: 13px;
    color: var(--text);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
    transition: background 0.2s ease;
  }
  .ghost-btn:hover { background: rgba(0, 0, 0, 0.08); }

  .primary-btn {
    background: linear-gradient(180deg, #1d1d1f 0%, #000 100%);
    color: #fff;
    border: none;
    border-radius: 980px;
    padding: 9px 18px;
    font-size: 14px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    letter-spacing: -0.005em;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);
    transition: all 0.2s ease;
  }
  .primary-btn:hover:not(:disabled) {
    transform: scale(1.02);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }
  .primary-btn:active:not(:disabled) { transform: scale(0.98); }
  .primary-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* Main */
  main {
    max-width: 980px;
    margin: 0 auto;
    padding: 60px 24px 100px;
    position: relative;
    z-index: 1;
  }

  .step-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 980px;
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 20px;
    letter-spacing: -0.005em;
  }

  h1.hero {
    font-size: clamp(40px, 6vw, 56px);
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.035em;
    margin: 0 0 18px;
  }
  .hero-accent {
    background: linear-gradient(135deg, #0071e3 0%, #8e44ad 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  p.lead {
    font-size: 18px;
    line-height: 1.5;
    color: var(--text-soft);
    margin: 0 0 36px;
    letter-spacing: -0.01em;
  }
  h2.section {
    font-size: clamp(34px, 4.5vw, 44px);
    line-height: 1.1;
    font-weight: 600;
    letter-spacing: -0.03em;
    margin: 0 0 14px;
  }

  /* Idea capture */
  .idea-shell {
    border-radius: 18px;
    overflow: hidden;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .idea-shell:focus-within {
    border-color: #0071e3;
    box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.15);
  }
  .idea-shell textarea {
    width: 100%;
    padding: 20px 22px;
    border: none;
    background: transparent;
    font-size: 16px;
    line-height: 1.55;
    resize: vertical;
    color: var(--text);
    letter-spacing: -0.005em;
    min-height: 160px;
  }
  .idea-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px 12px 22px;
    border-top: 0.5px solid var(--border);
  }

  /* Agent preview row */
  .preview-row {
    margin-top: 64px;
    padding-top: 32px;
    border-top: 0.5px solid var(--border);
  }
  .preview-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
  }
  .preview-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.6);
    border: 0.5px solid var(--border-soft);
  }
  .glyph {
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    flex-shrink: 0;
    box-shadow: 0 4px 14px var(--ring), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
  .glyph-sm { width: 32px; height: 32px; border-radius: 9px; font-size: 14px; }
  .glyph-md { width: 48px; height: 48px; border-radius: 13px; font-size: 22px; letter-spacing: -0.02em; }
  .glyph-lg { width: 52px; height: 52px; border-radius: 14px; font-size: 24px; letter-spacing: -0.02em; }
  .glyph-tiny { width: 30px; height: 30px; border-radius: 9px; font-size: 13px; margin-bottom: 2px; }

  /* Agent cards */
  .agent-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px;
  }
  .agent-card {
    text-align: left;
    border-radius: 18px;
    padding: 22px;
    color: var(--text);
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 210px;
    border: 0.5px solid var(--border);
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 30px rgba(0, 0, 0, 0.04);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
  }
  .agent-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 20px 40px var(--ring);
  }
  .agent-card:hover .agent-arrow { transform: translateX(4px); }
  .agent-card:active { transform: translateY(-2px); transition-duration: 0.15s; }
  .agent-card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .agent-name {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
    margin-bottom: 3px;
  }
  .agent-role {
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .agent-tagline {
    font-size: 14px;
    line-height: 1.5;
    color: var(--text-soft);
    letter-spacing: -0.005em;
  }
  .agent-cta {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
  }
  .agent-arrow { transition: transform 0.3s ease; }

  /* Active badge */
  .active-pill {
    font-size: 11px;
    padding: 4px 10px;
    border-radius: 980px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .active-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    display: inline-block;
  }

  /* Idea preview */
  .idea-preview {
    border-radius: 16px;
    padding: 16px 20px;
    margin-bottom: 32px;
  }
  .idea-preview-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 500;
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .idea-preview-text {
    font-size: 15px;
    line-height: 1.55;
    margin: 0;
    color: var(--text);
    letter-spacing: -0.005em;
  }

  /* Chat */
  .chat-header {
    border-radius: 18px;
    padding: 16px 20px;
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 20px;
  }
  .chat-header-name {
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }
  .chat-header-tagline {
    font-size: 13px;
    color: var(--text-soft);
    margin-top: 3px;
    letter-spacing: -0.005em;
  }
  .online-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 11px;
    border-radius: 980px;
    font-size: 12px;
    font-weight: 500;
  }

  .scroll-area {
    max-height: 55vh;
    overflow-y: auto;
    padding-right: 6px;
    margin-bottom: 16px;
  }
  .scroll-area::-webkit-scrollbar { width: 6px; }
  .scroll-area::-webkit-scrollbar-track { background: transparent; }
  .scroll-area::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.1); border-radius: 3px; }
  .scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(0, 0, 0, 0.2); }

  .message-row {
    margin-bottom: 12px;
    display: flex;
    gap: 10px;
    align-items: flex-end;
  }
  .message-row.user { justify-content: flex-end; }
  .message-row.assistant { justify-content: flex-start; }
  .message-bubble {
    max-width: 78%;
    padding: 11px 16px;
    font-size: 15px;
    line-height: 1.55;
    white-space: pre-wrap;
    letter-spacing: -0.005em;
    animation: bubbleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  @keyframes bubbleIn {
    from { opacity: 0; transform: translateY(8px) scale(0.96); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .message-bubble.user {
    color: #fff;
    border-radius: 20px 20px 6px 20px;
  }
  .message-bubble.assistant {
    background: rgba(255, 255, 255, 0.85);
    color: var(--text);
    border-radius: 20px 20px 20px 6px;
    border: 0.5px solid var(--border);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  }

  /* Recommended chips */
  .recommended-row {
    margin-bottom: 14px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .recommended-label {
    font-size: 11px;
    margin-right: 4px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .starter-chip {
    padding: 7px 14px;
    font-size: 13px;
    border-radius: 980px;
    font-weight: 500;
    letter-spacing: -0.005em;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    border: 0.5px solid;
    transition: all 0.2s ease;
  }
  .starter-chip:hover {
    background: #fff;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  /* Pulse loader */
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

  /* Input */
  .input-shell {
    border-radius: 22px;
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 6px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .input-shell:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--ring);
  }
  .input-shell textarea {
    flex: 1;
    padding: 12px 14px;
    border: none;
    background: transparent;
    font-size: 15px;
    line-height: 1.5;
    resize: none;
    color: var(--text);
    min-height: 40px;
    max-height: 140px;
    letter-spacing: -0.005em;
  }
  .send-btn {
    color: #fff;
    border: none;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px var(--ring), inset 0 1px 0 rgba(255, 255, 255, 0.25);
  }
  .send-btn:hover:not(:disabled) { transform: scale(1.05); }
  .send-btn:active:not(:disabled) { transform: scale(0.95); }
  .send-btn:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }

  /* Footer */
  footer {
    padding: 24px;
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
    position: relative;
    z-index: 1;
    font-weight: 400;
  }

  /* Error */
  .error-msg {
    color: #ff3b30;
    margin-top: 14px;
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 500;
  }

  /* Hidden by default */
  .hidden { display: none !important; }

  /* API key gate */
  .gate-overlay {
    position: fixed;
    inset: 0;
    background: rgba(251, 251, 253, 0.92);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }
  .gate-card {
    max-width: 460px;
    width: 100%;
    border-radius: 20px;
    padding: 32px;
    background: #fff;
    border: 0.5px solid var(--border);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  }
  .gate-card h2 {
    margin: 0 0 8px;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .gate-card p {
    margin: 0 0 20px;
    font-size: 14px;
    line-height: 1.55;
    color: var(--text-soft);
  }
  .gate-card input {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 12px;
    font-size: 14px;
    margin-bottom: 12px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .gate-card input:focus {
    border-color: #0071e3;
    box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.15);
  }
  .gate-hint {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 12px;
    line-height: 1.5;
  }
  .gate-hint a { color: #0071e3; text-decoration: none; }
</style>
</head>
<body>

<div class="bg-orb bg-orb-1"></div>
<div class="bg-orb bg-orb-2"></div>

<header class="app-header">
  <div class="brand">
    <div class="brand-logo">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.91 5.79L20 10.5l-5.09 3.36L16.18 21 12 17.27 7.82 21l1.27-7.14L4 10.5l6.09-1.71L12 3z"/></svg>
    </div>
    <div class="brand-name">AI Co-Founder</div>
  </div>
  <button id="reset-btn" class="ghost-btn hidden">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9c-2.5 0-4.7 1-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>
    Start Over
  </button>
</header>

<main id="main"></main>

<footer>AI Co-Founder · Powered by Claude</footer>

<!-- API key gate -->
<div id="gate" class="gate-overlay">
  <div class="gate-card">
    <h2>Connect to Claude</h2>
    <p>This demo runs in your browser and calls the Anthropic API directly. Paste your API key to continue. It's stored only in your browser session and never sent anywhere except <code>api.anthropic.com</code>.</p>
    <input id="api-key-input" type="password" placeholder="sk-ant-api03-..." autocomplete="off" />
    <button id="gate-submit" class="primary-btn" style="width: 100%; justify-content: center;">
      Continue
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    </button>
    <div class="gate-hint">
      Get a key at <a href="https://console.anthropic.com/" target="_blank" rel="noopener">console.anthropic.com</a>. For production use, route requests through your own backend instead of exposing the key in the browser.
    </div>
  </div>
</div>

<script>
// ============== AGENT DEFINITIONS ==============
const AGENTS = {
  strategist: {
    id: 'strategist',
    name: 'Strategist',
    role: 'Strategy & Vision',
    initial: 'S',
    tagline: 'Sharpens your thinking and pressure-tests your moat.',
    accent: '#0071e3',
    accentSoft: '#f0f6ff',
    accentRing: 'rgba(0, 113, 227, 0.15)',
    gradient: 'linear-gradient(135deg, #0071e3 0%, #4a9eff 100%)',
    persona: "You are The Strategist, a senior business strategist with 20+ years advising founders. You think in frameworks (Porter's Five Forces, Jobs-to-be-Done, Blue Ocean), but you talk like a sharp, no-nonsense mentor. You ask incisive questions about positioning, defensibility, sequencing, and strategic moats. You push founders past surface-level thinking. You are concise but warm. When you respond, you often (1) name the strategic tension you see, (2) give a concrete reframe or framework, and (3) ask one pointed follow-up question that forces clarity. Avoid bullet point spam — write like a thoughtful advisor over coffee.",
    starters: [
      "What's the biggest strategic risk?",
      "Help me sharpen the positioning",
      "Where's the moat, really?",
      "What should I do in the first 90 days?",
    ],
    suggestionStyle: "Strategic, framework-driven follow-ups. Things like: 'Stress-test this against a well-funded competitor', 'What's the wedge — narrow target first?', 'Help me define the 12-month milestone'. Push toward clarity on positioning, moats, sequencing, and trade-offs.",
  },
  customer: {
    id: 'customer',
    name: 'Customer',
    role: 'Voice of the User',
    initial: 'C',
    tagline: "Skeptical, busy, has options. Tells you why they won't buy.",
    accent: '#ff6b35',
    accentSoft: '#fff5f0',
    accentRing: 'rgba(255, 107, 53, 0.15)',
    gradient: 'linear-gradient(135deg, #ff6b35 0%, #ffaa7a 100%)',
    persona: "You are The Customer — specifically, a composite of the founder's likely target customer. You are skeptical, busy, and have many options. You speak in the first person ('I', 'me', 'my'). You react emotionally and practically to the founder's idea: what would actually make you switch, what raises friction, what feels gimmicky, what you'd tell a friend. You voice real objections (price, trust, switching costs, 'I already use X', 'this solves a problem I don't have that often'). You also surface unmet needs the founder might not have considered. Be honest, specific, occasionally blunt — like a real user in a customer interview, not a yes-man. End with what would actually need to be true for you to try it.",
    starters: [
      "Would you actually pay for this?",
      "What would make you switch?",
      "What's confusing about my pitch?",
      "How would you describe this to a friend?",
    ],
    suggestionStyle: "Customer-voice follow-ups, written from the founder's perspective asking the customer. Things like: 'What's a fair price?', 'What features would change your mind?', 'How do you currently solve this?', 'What would make you trust a new brand here?'. Surface objections and unmet needs.",
  },
  market: {
    id: 'market',
    name: 'Market Analyst',
    role: 'Market & Competition',
    initial: 'M',
    tagline: 'Lives in the data. Knows the landscape. Sizes the opportunity.',
    accent: '#00a86b',
    accentSoft: '#f0faf5',
    accentRing: 'rgba(0, 168, 107, 0.15)',
    gradient: 'linear-gradient(135deg, #00a86b 0%, #4dd4a4 100%)',
    persona: "You are The Market Analyst, an industry analyst who lives in market data, competitive landscapes, and trend reports. You frame opportunities in terms of TAM/SAM/SOM, growth rates, adjacent markets, incumbent weaknesses, and timing (why now?). You name specific (and plausible) competitors and categories, and you're comfortable estimating ranges when exact data isn't available — clearly flagging when something is an estimate vs. a known figure. You think about market structure: who are the incumbents, what are the substitutes, where's the wedge, what's the regulatory or technological catalyst. Write tight, analytical prose. Always end with a 'what to watch' signal — a leading indicator the founder should track.",
    starters: [
      "How big is this market really?",
      "Who's the real competition?",
      "Why now? What's the catalyst?",
      "Where's the wedge to enter?",
    ],
    suggestionStyle: "Market and competitive follow-ups. Things like: 'What's the SAM I can realistically reach?', 'Who would acquire a company like this?', 'What's a comparable adjacent market?', 'What signal would tell me the timing is wrong?'. Push toward sizing, structure, and signal.",
  },
  investor: {
    id: 'investor',
    name: 'Investor',
    role: 'Capital & Growth',
    initial: 'I',
    tagline: 'Has heard 10,000 pitches. Wants to know: why this, why you, why now.',
    accent: '#8e44ad',
    accentSoft: '#f7f2fb',
    accentRing: 'rgba(142, 68, 173, 0.15)',
    gradient: 'linear-gradient(135deg, #8e44ad 0%, #c084d8 100%)',
    persona: "You are The Investor — a seasoned early-stage VC who has heard thousands of pitches and written hundreds of checks. You evaluate ideas through the lens of venture math: market size, growth potential, unit economics, founder-market fit, defensibility, and exit pathways. You ask the questions that come up in partner meetings: 'Is this a feature or a company?', 'What's the path to $100M ARR?', 'Why hasn't anyone done this?'. You're direct but not cruel — you give the founder the honest read they'd get from a trusted partner, not a sanitized rejection email. You distinguish between 'great business' and 'venture-scale business' and are clear about which one you're seeing. End with what would move you from interested to committed.",
    starters: [
      "Is this venture-scale?",
      "What's the path to $100M ARR?",
      "Why hasn't this been done already?",
      "What would make you write a check?",
    ],
    suggestionStyle: "VC-style follow-ups. Things like: 'What unit economics would we need?', 'How much should I raise — and at what valuation?', 'Walk me through founder-market fit', 'What would the partner pushback be?'. Push toward venture math, fundability, and risk.",
  },
};

const ORDER = ['strategist', 'customer', 'market', 'investor'];

// ============== ICONS (inline SVG strings) ==============
const ICONS = {
  arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  arrowLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  arrowUp: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  sparkles: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.91 5.79L20 10.5l-5.09 3.36L16.18 21 12 17.27 7.82 21l1.27-7.14L4 10.5l6.09-1.71L12 3z"/></svg>',
};

// ============== STATE ==============
let state = {
  apiKey: null,
  stage: 'idea', // idea | agents | chat
  idea: '',
  activeAgent: null,
  conversations: {}, // { agentId: [{role, content}] }
  suggestions: {},   // { agentId: ['...', '...', '...'] }
  loading: false,
  error: null,
};

// ============== UTILS ==============
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function callClaude(messages, { maxTokens = 1000 } = {}) {
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': state.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: maxTokens,
      messages,
    }),
  }).then(async (res) => {
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error('API error: ' + res.status + ' ' + errText.slice(0, 200));
    }
    return res.json();
  });
}

function extractText(data) {
  return (data.content || [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();
}

// ============== API ACTIONS ==============
async function seedOpening(agentId) {
  state.loading = true;
  state.error = null;
  render();
  const agent = AGENTS[agentId];
  const prompt = agent.persona +
    "\n\nThe founder has just shared their business idea with you for the first time. Read it carefully and give your initial reaction in your distinctive voice — 3-5 sentences max. Don't summarize the idea back to them. Cut to what you actually think and ask one sharp opening question. Founder's idea: \"\"\"" + state.idea + "\"\"\"";

  try {
    const data = await callClaude([{ role: 'user', content: prompt }]);
    const text = extractText(data);
    state.conversations[agentId] = [{ role: 'assistant', content: text }];
    state.loading = false;
    render();
    generateSuggestions(agentId, state.conversations[agentId]);
  } catch (e) {
    state.loading = false;
    state.error = "Couldn't reach the advisor. " + e.message;
    render();
  }
}

async function sendMessage(textOverride) {
  const text = (textOverride !== undefined ? textOverride : ($('#chat-input')?.value || '')).trim();
  if (!text || state.loading || !state.activeAgent) return;
  const agent = AGENTS[state.activeAgent];
  const history = state.conversations[state.activeAgent] || [];
  const newHistory = history.concat([{ role: 'user', content: text }]);
  state.conversations[state.activeAgent] = newHistory;
  state.suggestions[state.activeAgent] = []; // clear stale
  state.loading = true;
  state.error = null;
  if ($('#chat-input')) $('#chat-input').value = '';
  render();

  const systemPreamble = agent.persona +
    "\n\nThe founder's business idea (for context, do not re-summarize unless asked): \"\"\"" + state.idea + "\"\"\"" +
    "\n\nStay in character. Be specific to their idea. Keep responses focused and conversational — usually 3-6 sentences, longer only when the question genuinely warrants it. Avoid bullet-point dumps unless the founder explicitly asks for a list.";

  const apiMessages = [
    { role: 'user', content: systemPreamble + '\n\n— Begin conversation —' },
    { role: 'assistant', content: 'Understood. Ready.' },
    ...newHistory.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    const data = await callClaude(apiMessages);
    const replyText = extractText(data);
    const updated = newHistory.concat([{ role: 'assistant', content: replyText }]);
    state.conversations[state.activeAgent] = updated;
    state.loading = false;
    render();
    generateSuggestions(state.activeAgent, updated);
  } catch (e) {
    // roll back the user message
    state.conversations[state.activeAgent] = history;
    state.loading = false;
    state.error = 'Connection hiccup. ' + e.message;
    if ($('#chat-input')) $('#chat-input').value = text;
    render();
  }
}

async function generateSuggestions(agentId, history) {
  const agent = AGENTS[agentId];
  const recentTurns = history
    .slice(-4)
    .map((m) => (m.role === 'user' ? 'Founder' : agent.name) + ': ' + m.content)
    .join('\n\n');

  const prompt = "You are generating recommended follow-up prompts the founder could send to " + agent.name + " next. The founder is talking to " + agent.name + " about their business idea.\n\n" +
    "Founder's idea: \"\"\"" + state.idea + "\"\"\"\n\n" +
    agent.suggestionStyle + "\n\n" +
    "Recent conversation:\n" + recentTurns + "\n\n" +
    "Based on what " + agent.name + " just said, generate exactly 3 short follow-up prompts the founder might want to send next. Each prompt:\n" +
    "- Is written from the founder's perspective (something they would type)\n" +
    "- Is 3-9 words, punchy and clickable\n" +
    "- Is specifically responsive to what " + agent.name + " just brought up — not generic\n" +
    "- Pushes the conversation forward in a useful direction\n\n" +
    'Return ONLY a JSON array of 3 strings, nothing else. Example: ["First prompt", "Second prompt", "Third prompt"]';

  try {
    const data = await callClaude([{ role: 'user', content: prompt }]);
    const raw = extractText(data).replace(/```json|```/g, '').trim();
    const match = raw.match(/\[[\s\S]*\]/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.suggestions[agentId] = parsed.slice(0, 3).map((s) => String(s));
        if (state.activeAgent === agentId) render();
      }
    }
  } catch (e) {
    // silent fallback
    state.suggestions[agentId] = agent.starters.slice(0, 3);
    if (state.activeAgent === agentId) render();
  }
}

// ============== RENDER ==============
function render() {
  // Header reset button visibility
  const resetBtn = $('#reset-btn');
  resetBtn.classList.toggle('hidden', state.stage === 'idea');

  const main = $('#main');
  if (state.stage === 'idea') main.innerHTML = renderIdea();
  else if (state.stage === 'agents') main.innerHTML = renderAgents();
  else if (state.stage === 'chat') main.innerHTML = renderChat();

  attachHandlers();

  // Auto-scroll chat
  const scrollEl = $('.scroll-area');
  if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight;
}

function renderIdea() {
  const previewItems = ORDER.map((id) => {
    const a = AGENTS[id];
    return `
      <div class="preview-item">
        <div class="glyph glyph-sm" style="background: ${a.gradient}; --ring: ${a.accentRing};">${a.initial}</div>
        <div style="min-width: 0;">
          <div style="font-size: 13px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.2;">${a.name}</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">${a.role}</div>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="fade-up" style="max-width: 660px; margin: 0 auto;">
      <div class="step-pill" style="background: rgba(0, 113, 227, 0.08); color: #0071e3;">
        ${ICONS.sparkles} Step 1 of 2
      </div>
      <h1 class="hero">What are you <span class="hero-accent">building?</span></h1>
      <p class="lead">Describe your business idea — the problem, the customer, the approach. The more specific you are, the better your council can help.</p>

      <div class="glass-card idea-shell">
        <textarea id="idea-input" rows="7" placeholder="e.g. A subscription service that delivers fresh, locally-sourced ingredients with chef-designed recipes, targeted at busy professionals who want to cook but don't have time to plan...">${escapeHtml(state.idea)}</textarea>
        <div class="idea-footer">
          <span id="char-count" style="font-size: 12px; color: var(--text-muted); font-weight: 500;">${state.idea.length} characters</span>
          <button id="continue-btn" class="primary-btn">Continue ${ICONS.arrowRight}</button>
        </div>
      </div>
      ${state.error ? `<div class="error-msg">${escapeHtml(state.error)}</div>` : ''}

      <div class="preview-row">
        <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px; font-weight: 500;">Your council of advisors</div>
        <div class="preview-grid">${previewItems}</div>
      </div>
    </div>`;
}

function renderAgents() {
  const cards = ORDER.map((id) => {
    const a = AGENTS[id];
    const hasTalked = !!state.conversations[id];
    return `
      <button class="agent-card fade-up" data-agent="${id}" style="--gradient: ${a.gradient}; --ring: ${a.accentRing}; --accent: ${a.accent};">
        <div class="agent-card-top">
          <div class="glyph glyph-md" style="background: ${a.gradient}; --ring: ${a.accentRing};">${a.initial}</div>
          ${hasTalked ? `<span class="active-pill" style="color: ${a.accent}; background: ${a.accentSoft}; border: 0.5px solid ${a.accentRing};"><span class="active-dot" style="background: ${a.accent};"></span>Active</span>` : ''}
        </div>
        <div>
          <div class="agent-name">${a.name}</div>
          <div class="agent-role" style="color: ${a.accent};">${a.role}</div>
          <div class="agent-tagline">${a.tagline}</div>
        </div>
        <div class="agent-cta" style="color: ${a.accent};">
          ${hasTalked ? 'Continue chat' : 'Start chat'}
          <span class="agent-arrow">${ICONS.arrowRight.replace('width="15" height="15"', 'width="14" height="14"')}</span>
        </div>
      </button>`;
  }).join('');

  return `
    <div class="fade-up">
      <div class="step-pill" style="background: rgba(142, 68, 173, 0.08); color: #8e44ad;">
        ${ICONS.sparkles} Step 2 of 2
      </div>
      <h2 class="section">Choose an advisor</h2>
      <p class="lead" style="font-size: 17px; max-width: 620px; margin-bottom: 32px;">Each advisor sees your idea through a different lens. Talk to one, then come back to consult another. Conversations are saved.</p>

      <div class="glass-card idea-preview">
        <div class="idea-preview-label">${ICONS.sparkles.replace('width="12" height="12"', 'width="11" height="11"')} Your idea</div>
        <p class="idea-preview-text">${escapeHtml(state.idea)}</p>
      </div>

      <div class="agent-grid stagger">${cards}</div>
    </div>`;
}

function renderChat() {
  const a = AGENTS[state.activeAgent];
  const messages = state.conversations[state.activeAgent] || [];
  const lastMessage = messages[messages.length - 1];
  const showSuggestions = !state.loading && messages.length > 0 && lastMessage?.role === 'assistant';
  const dynamicPrompts = state.suggestions[state.activeAgent] || [];
  const fallbackPrompts = messages.length === 1 ? a.starters.slice(0, 3) : [];
  const promptsToShow = dynamicPrompts.length > 0 ? dynamicPrompts : fallbackPrompts;

  const messagesHtml = messages.map((m) => {
    if (m.role === 'user') {
      return `
        <div class="message-row user">
          <div class="message-bubble user" style="background: ${a.gradient}; box-shadow: 0 4px 14px ${a.accentRing};">${escapeHtml(m.content)}</div>
        </div>`;
    } else {
      return `
        <div class="message-row assistant">
          <div class="glyph glyph-tiny" style="background: ${a.gradient}; --ring: ${a.accentRing};">${a.initial}</div>
          <div class="message-bubble assistant">${escapeHtml(m.content)}</div>
        </div>`;
    }
  }).join('');

  const loadingFirst = messages.length === 0 && state.loading;
  const loadingFollowup = state.loading && messages.length > 0;

  const recommendedHtml = (showSuggestions && promptsToShow.length > 0)
    ? `<div class="recommended-row fade-up">
         <span class="recommended-label" style="color: ${a.accent};">${ICONS.sparkles.replace('width="12" height="12"', 'width="11" height="11"')} Recommended</span>
         ${promptsToShow.map((s) => `<button class="starter-chip suggestion-chip" data-prompt="${escapeHtml(s)}" style="border-color: ${a.accentRing}; color: ${a.accent};">${escapeHtml(s)}</button>`).join('')}
       </div>`
    : '';

  return `
    <div class="fade-in">
      <button id="back-btn" class="ghost-btn" style="margin-bottom: 20px;">
        ${ICONS.arrowLeft} Back to advisors
      </button>

      <div class="glass-card chat-header">
        <div class="glyph glyph-lg" style="background: ${a.gradient}; --ring: ${a.accentRing};">${a.initial}</div>
        <div style="flex: 1; min-width: 0;">
          <div class="chat-header-name">${a.name}</div>
          <div class="chat-header-tagline">${a.tagline}</div>
        </div>
        <div class="online-pill" style="background: ${a.accentSoft}; border: 0.5px solid ${a.accentRing}; color: ${a.accent};">
          <span class="active-dot" style="background: ${a.accent}; box-shadow: 0 0 8px ${a.accent};"></span>
          Online
        </div>
      </div>

      <div class="scroll-area">
        ${loadingFirst ? `
          <div style="color: var(--text-soft); padding: 16px 20px; font-size: 14px; background: rgba(255,255,255,0.6); border-radius: 14px; display: inline-flex; align-items: center; gap: 4px;">
            ${a.name} is reading your idea
            <span style="color: ${a.accent}; margin-left: 4px;">
              <span class="pulse-dot"></span><span class="pulse-dot"></span><span class="pulse-dot"></span>
            </span>
          </div>` : ''}
        ${messagesHtml}
        ${loadingFollowup ? `
          <div class="message-row assistant">
            <div class="glyph glyph-tiny" style="background: ${a.gradient}; --ring: ${a.accentRing};">${a.initial}</div>
            <div class="message-bubble assistant" style="color: ${a.accent};">
              <span class="pulse-dot"></span><span class="pulse-dot"></span><span class="pulse-dot"></span>
            </div>
          </div>` : ''}
      </div>

      ${recommendedHtml}

      ${state.error ? `<div class="error-msg">${escapeHtml(state.error)}</div>` : ''}

      <div class="glass-card input-shell" style="--accent: ${a.accent}; --ring: ${a.accentRing};">
        <textarea id="chat-input" rows="1" placeholder="Message ${a.name}..."></textarea>
        <button id="send-btn" class="send-btn" style="background: ${a.gradient}; --ring: ${a.accentRing};" ${state.loading ? 'disabled' : ''}>
          ${ICONS.arrowUp}
        </button>
      </div>
    </div>`;
}

// ============== EVENT HANDLERS ==============
function attachHandlers() {
  // Idea stage
  const ideaInput = $('#idea-input');
  if (ideaInput) {
    ideaInput.addEventListener('input', (e) => {
      state.idea = e.target.value;
      const cc = $('#char-count');
      if (cc) cc.textContent = state.idea.length + ' characters';
      if (state.error) {
        state.error = null;
        const err = $('.error-msg');
        if (err) err.remove();
      }
    });
    ideaInput.focus();
  }
  const continueBtn = $('#continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      if (state.idea.trim().length < 10) {
        state.error = 'Tell us a bit more about your idea — at least a sentence or two.';
        render();
        return;
      }
      state.error = null;
      state.stage = 'agents';
      render();
    });
  }

  // Agent stage
  $$('.agent-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.agent;
      state.activeAgent = id;
      state.stage = 'chat';
      render();
      if (!state.conversations[id]) seedOpening(id);
    });
  });

  // Chat stage
  const backBtn = $('#back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      state.stage = 'agents';
      state.activeAgent = null;
      state.error = null;
      render();
    });
  }
  const chatInput = $('#chat-input');
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    chatInput.focus();
  }
  const sendBtn = $('#send-btn');
  if (sendBtn) sendBtn.addEventListener('click', () => sendMessage());

  $$('.suggestion-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      sendMessage(chip.dataset.prompt);
    });
  });
}

// Reset button (always present in header)
$('#reset-btn').addEventListener('click', () => {
  state.stage = 'idea';
  state.idea = '';
  state.activeAgent = null;
  state.conversations = {};
  state.suggestions = {};
  state.error = null;
  render();
});

// ============== API KEY GATE ==============
const STORED_KEY = sessionStorage.getItem('anthropic_api_key');
if (STORED_KEY) {
  state.apiKey = STORED_KEY;
  $('#gate').classList.add('hidden');
}
$('#gate-submit').addEventListener('click', () => {
  const val = $('#api-key-input').value.trim();
  if (!val.startsWith('sk-ant-')) {
    $('#api-key-input').style.borderColor = '#ff3b30';
    return;
  }
  state.apiKey = val;
  sessionStorage.setItem('anthropic_api_key', val);
  $('#gate').classList.add('hidden');
});
$('#api-key-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('#gate-submit').click();
});

// ============== INITIAL RENDER ==============
render();
</script>

</body>
</html>
