import { useState, useEffect, useRef } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const TOOLS = [
  {
    id: "chatgpt", name: "ChatGPT", maker: "OpenAI", logo: "🤖", color: "#10a37f",
    tagline: "The world's most popular AI assistant",
    free: true, paidFrom: "$20/mo",
    strengths: ["Creative writing", "Coding", "General Q&A", "Image generation", "Custom GPTs"],
    weaknesses: ["Can hallucinate facts", "Knowledge cutoff", "Slower on complex reasoning"],
    bestFor: ["Students", "Writers", "Developers", "General use"],
    models: ["GPT-4o", "GPT-4o mini", "o1", "o3"],
    webSearch: true, imageGen: true, codeInterpreter: true, apiAccess: true, mobileApp: true,
    voiceMode: true, fileUpload: true, freeLimit: "Limited daily",
    rating: 4.7, reviewCount: 2400000,
    tags: ["writing", "coding", "general", "image"],
    quote: "Best all-rounder for everyday tasks",
    url: "https://chat.openai.com",
    lastUpdated: "May 12, 2026",
    changelog: ["GPT-4o gets smarter memory", "o3 now available in free tier", "New voice mode improvements"],
  },
  {
    id: "claude", name: "Claude", maker: "Anthropic", logo: "✦", color: "#cc785c",
    tagline: "Thoughtful, safe, and deeply analytical",
    free: true, paidFrom: "$20/mo",
    strengths: ["Long document analysis", "Nuanced reasoning", "Safe & honest", "Coding", "Deep research"],
    weaknesses: ["No image generation", "More cautious by design", "Fewer third-party integrations"],
    bestFor: ["Researchers", "Lawyers", "Analysts", "Developers"],
    models: ["Claude Opus 4.6", "Claude Sonnet 4.6", "Claude Haiku 4.5"],
    webSearch: true, imageGen: false, codeInterpreter: true, apiAccess: true, mobileApp: true,
    voiceMode: false, fileUpload: true, freeLimit: "Limited daily",
    rating: 4.6, reviewCount: 890000,
    tags: ["research", "coding", "writing", "business"],
    quote: "Best for deep thinking and long documents",
    url: "https://claude.ai",
    lastUpdated: "May 14, 2026",
    changelog: ["Claude Sonnet 4.6 released", "Improved web search integration", "New Projects feature for teams"],
  },
  {
    id: "gemini", name: "Gemini", maker: "Google", logo: "◈", color: "#4285f4",
    tagline: "Google's multimodal AI, built into everything",
    free: true, paidFrom: "$19.99/mo",
    strengths: ["Google Workspace integration", "Real-time web search", "Multimodal input", "Long context window", "YouTube understanding"],
    weaknesses: ["Inconsistent quality", "Privacy concerns", "Tied to Google ecosystem"],
    bestFor: ["Google Workspace users", "Researchers", "Business teams"],
    models: ["Gemini 2.5 Pro", "Gemini 2.5 Flash", "Gemini 2.0"],
    webSearch: true, imageGen: true, codeInterpreter: true, apiAccess: true, mobileApp: true,
    voiceMode: true, fileUpload: true, freeLimit: "Generous free tier",
    rating: 4.4, reviewCount: 1100000,
    tags: ["research", "business", "general", "image"],
    quote: "Best if you live in Google's ecosystem",
    url: "https://gemini.google.com",
    lastUpdated: "May 10, 2026",
    changelog: ["Gemini 2.5 Pro now default", "Deep Research feature expanded", "Workspace integration improvements"],
  },
  {
    id: "perplexity", name: "Perplexity", maker: "Perplexity AI", logo: "◎", color: "#20b2aa",
    tagline: "AI-powered search with real-time citations",
    free: true, paidFrom: "$20/mo",
    strengths: ["Real-time web search", "Source citations", "Research tasks", "Accurate facts", "Fast answers"],
    weaknesses: ["Not great for creative tasks", "Less conversational depth", "Limited coding help"],
    bestFor: ["Journalists", "Researchers", "Students", "Fact-checkers"],
    models: ["Sonar Pro", "Sonar", "Deep Research"],
    webSearch: true, imageGen: false, codeInterpreter: false, apiAccess: true, mobileApp: true,
    voiceMode: false, fileUpload: false, freeLimit: "Generous free tier",
    rating: 4.5, reviewCount: 620000,
    tags: ["research", "general"],
    quote: "Best for finding facts with sources",
    url: "https://perplexity.ai",
    lastUpdated: "May 8, 2026",
    changelog: ["New Perplexity Assistant for mobile", "Deep Research now 3x faster", "Added financial data sources"],
  },
  {
    id: "grok", name: "Grok", maker: "xAI", logo: "✕", color: "#d4d4d4",
    tagline: "Real-time AI with live X (Twitter) data",
    free: true, paidFrom: "$8/mo (X Premium)",
    strengths: ["Real-time X/Twitter data", "Witty personality", "News & trends", "Fewer restrictions", "Image generation"],
    weaknesses: ["Tied to X platform", "Less polished", "Smaller ecosystem"],
    bestFor: ["X/Twitter users", "News junkies", "Social media managers"],
    models: ["Grok-3", "Grok-3 Mini"],
    webSearch: true, imageGen: true, codeInterpreter: true, apiAccess: true, mobileApp: true,
    voiceMode: false, fileUpload: true, freeLimit: "Limited free",
    rating: 4.2, reviewCount: 310000,
    tags: ["general", "image"],
    quote: "Best for real-time social & news intelligence",
    url: "https://x.ai",
    lastUpdated: "May 6, 2026",
    changelog: ["Grok-3 available to free users", "Aurora image generation upgraded", "Added PDF analysis"],
  },
  {
    id: "copilot", name: "Copilot", maker: "Microsoft", logo: "⬡", color: "#0078d4",
    tagline: "AI embedded in Microsoft 365 & Windows",
    free: true, paidFrom: "$30/mo (M365)",
    strengths: ["Office 365 integration", "Enterprise security", "Windows built-in", "Bing search", "Teams integration"],
    weaknesses: ["Best features require M365 subscription", "Less creative", "Enterprise-focused UX"],
    bestFor: ["Enterprise teams", "Office 365 users", "Business professionals"],
    models: ["GPT-4o (via Microsoft)", "o1"],
    webSearch: true, imageGen: true, codeInterpreter: true, apiAccess: false, mobileApp: true,
    voiceMode: false, fileUpload: true, freeLimit: "Free with Windows",
    rating: 4.1, reviewCount: 780000,
    tags: ["business", "coding"],
    quote: "Best for Microsoft Office power users",
    url: "https://copilot.microsoft.com",
    lastUpdated: "May 5, 2026",
    changelog: ["Copilot in Excel now GA", "New agent actions in Teams", "Pages feature for note-taking"],
  },
  {
    id: "mistral", name: "Le Chat", maker: "Mistral AI", logo: "◐", color: "#ff7043",
    tagline: "Fast, private, European AI alternative",
    free: true, paidFrom: "$14.99/mo",
    strengths: ["Very fast responses", "European privacy laws (GDPR)", "Open-source models", "Multilingual", "Code generation"],
    weaknesses: ["Smaller ecosystem", "Less capable than top models", "Fewer features"],
    bestFor: ["Privacy-conscious users", "European businesses", "Developers", "Multilingual teams"],
    models: ["Mistral Large 2", "Mistral Small", "Codestral"],
    webSearch: true, imageGen: false, codeInterpreter: true, apiAccess: true, mobileApp: false,
    voiceMode: false, fileUpload: true, freeLimit: "Generous free tier",
    rating: 4.0, reviewCount: 95000,
    tags: ["coding", "business", "writing"],
    quote: "Best for European privacy compliance",
    url: "https://chat.mistral.ai",
    lastUpdated: "May 3, 2026",
    changelog: ["Mistral Medium 3 launched", "Canvas mode for document editing", "Flash Answers for 2x speed"],
  },
  {
    id: "meta", name: "Meta AI", maker: "Meta", logo: "∞", color: "#0866ff",
    tagline: "Free AI built into WhatsApp, Instagram & Facebook",
    free: true, paidFrom: "Free",
    strengths: ["Completely free", "Built into Meta apps", "Image generation", "Real-time search", "Widely accessible"],
    weaknesses: ["Privacy concerns with Meta data", "Less powerful than paid rivals", "No API"],
    bestFor: ["Casual users", "Social media users", "Budget-conscious users"],
    models: ["Llama 4"],
    webSearch: true, imageGen: true, codeInterpreter: false, apiAccess: false, mobileApp: true,
    voiceMode: false, fileUpload: false, freeLimit: "Fully free",
    rating: 3.9, reviewCount: 1800000,
    tags: ["general", "image"],
    quote: "Best free option with no sign-up needed",
    url: "https://meta.ai",
    lastUpdated: "May 1, 2026",
    changelog: ["Llama 4 Scout now powers Meta AI", "New image editing features", "Added to WhatsApp Business"],
  },
];

const UPDATES_LOG = [
  { date: "May 14, 2026", tool: "claude",      toolName: "Claude",      color: "#cc785c", text: "Claude Sonnet 4.6 released with improved coding and web search." },
  { date: "May 12, 2026", tool: "chatgpt",     toolName: "ChatGPT",     color: "#10a37f", text: "o3 model now available to free tier users. Memory improvements rolled out." },
  { date: "May 10, 2026", tool: "gemini",      toolName: "Gemini",      color: "#4285f4", text: "Gemini 2.5 Pro becomes the new default model for all paid users." },
  { date: "May 8,  2026", tool: "perplexity",  toolName: "Perplexity",  color: "#20b2aa", text: "Deep Research feature now runs 3x faster with new financial data sources." },
  { date: "May 6,  2026", tool: "grok",        toolName: "Grok",        color: "#d4d4d4", text: "Grok-3 now available on the free tier. Aurora image generation upgraded." },
  { date: "May 5,  2026", tool: "copilot",     toolName: "Copilot",     color: "#0078d4", text: "Copilot in Excel now generally available. New agent actions in Teams." },
  { date: "May 3,  2026", tool: "mistral",     toolName: "Le Chat",     color: "#ff7043", text: "Mistral Medium 3 launched. Canvas mode added for document editing." },
  { date: "May 1,  2026", tool: "meta",        toolName: "Meta AI",     color: "#0866ff", text: "Llama 4 Scout now powers Meta AI across WhatsApp, Instagram, and Facebook." },
];

const QUIZ = [
  { id: "role", question: "What best describes you?", emoji: "👤", options: [
    { label: "Student / Learner",     value: "student",    tags: ["general","research"] },
    { label: "Developer / Engineer",  value: "dev",        tags: ["coding"] },
    { label: "Writer / Creator",      value: "writer",     tags: ["writing","image"] },
    { label: "Business / Professional", value: "biz",      tags: ["business"] },
    { label: "Researcher / Analyst",  value: "researcher", tags: ["research"] },
    { label: "Just exploring!",       value: "casual",     tags: ["general"] },
  ]},
  { id: "task", question: "What's your main use case?", emoji: "🎯", options: [
    { label: "Writing & editing",       value: "writing",  tags: ["writing"] },
    { label: "Coding & debugging",      value: "coding",   tags: ["coding"] },
    { label: "Research & fact-finding", value: "research", tags: ["research"] },
    { label: "Image generation",        value: "image",    tags: ["image"] },
    { label: "Business & productivity", value: "business", tags: ["business"] },
    { label: "General chat & Q&A",      value: "chat",     tags: ["general"] },
  ]},
  { id: "budget", question: "What's your budget?", emoji: "💰", options: [
    { label: "Free only",          value: "free", budget: "free" },
    { label: "Up to $10/month",    value: "low",  budget: "low" },
    { label: "Up to $25/month",    value: "mid",  budget: "mid" },
    { label: "Whatever it takes",  value: "any",  budget: "any" },
  ]},
  { id: "priority", question: "What matters most?", emoji: "⚡", options: [
    { label: "Accuracy & facts",      value: "accuracy",     priority: "accuracy" },
    { label: "Creative quality",      value: "creative",     priority: "creative" },
    { label: "Speed",                 value: "speed",        priority: "speed" },
    { label: "Privacy & safety",      value: "privacy",      priority: "privacy" },
    { label: "Integrations & tools",  value: "integrations", priority: "integrations" },
    { label: "Best value / price",    value: "value",        priority: "value" },
  ]},
];

const SCORE_WEIGHTS = {
  accuracy:     { perplexity: 3, claude: 2, gemini: 1 },
  creative:     { chatgpt: 3, claude: 2, grok: 1 },
  speed:        { mistral: 3, perplexity: 2, gemini: 1 },
  privacy:      { claude: 3, mistral: 3, copilot: -1 },
  integrations: { copilot: 3, gemini: 2, chatgpt: 1 },
  value:        { meta: 3, gemini: 2, grok: 1 },
};

const USE_CASES = [
  { id: "all",      label: "All Tools" },
  { id: "writing",  label: "Writing" },
  { id: "coding",   label: "Coding" },
  { id: "research", label: "Research" },
  { id: "business", label: "Business" },
  { id: "image",    label: "Image Gen" },
  { id: "free",     label: "Free Only" },
];

// ─── API HELPER — all AI calls go through /api/chat (Vercel serverless) ────────

async function callClaude(prompt) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return data.content?.[0]?.text ?? "No response received.";
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const fmtCount = (n) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` :
  n >= 1_000     ? `${(n / 1_000).toFixed(0)}K` : String(n);

// In-memory store (survives the session; swap for DB on a real backend)
const memStore = { votes: {}, emails: new Set() };
const addVote      = (id, stars) => { if (!memStore.votes[id]) memStore.votes[id] = { total: 0, count: 0 }; memStore.votes[id].total += stars; memStore.votes[id].count++; };
const getUserRating = (id) => memStore.votes[id] ? (memStore.votes[id].total / memStore.votes[id].count).toFixed(1) : null;
const getUserCount  = (id) => memStore.votes[id]?.count ?? 0;

// ─── TINY COMPONENTS ──────────────────────────────────────────────────────────

const Pill = ({ children, color = "#cc785c", dim }) => (
  <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "10px", background: dim ? "#111" : `${color}18`, border: `1px solid ${dim ? "#1e1e1e" : `${color}33`}`, color: dim ? "#444" : color, letterSpacing: "0.03em" }}>{children}</span>
);

const Stars = ({ rating, size = 11, color = "#f5c842" }) => (
  <span>{[1,2,3,4,5].map(i => <span key={i} style={{ fontSize: `${size}px`, color: i <= Math.round(rating) ? color : "#252525" }}>★</span>)}</span>
);

const Loader = () => (
  <div style={{ display: "flex", gap: "4px", alignItems: "center", padding: "4px 0" }}>
    {[0,1,2].map(i => <div key={i} style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#cc785c", animation: "pulse 1.2s ease infinite", animationDelay: `${i*0.2}s` }} />)}
    <span style={{ fontSize: "11px", color: "#333", marginLeft: "4px" }}>Analyzing…</span>
  </div>
);

// ─── USER RATING WIDGET ───────────────────────────────────────────────────────

const UserRatingWidget = ({ toolId, toolColor }) => {
  const [hover, setHover]     = useState(0);
  const [voted, setVoted]     = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [, tick] = useState(0);

  const handleVote = (stars) => {
    if (voted) return;
    addVote(toolId, stars);
    setMyRating(stars);
    setVoted(true);
    tick(n => n + 1);
  };

  const avg   = getUserRating(toolId);
  const count = getUserCount(toolId);

  return !voted ? (
    <div>
      <div style={{ fontSize: "10px", color: "#444", marginBottom: "6px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Rate this tool</div>
      <div style={{ display: "flex", gap: "3px" }}>
        {[1,2,3,4,5].map(s => (
          <span key={s} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => handleVote(s)}
            style={{ fontSize: "22px", cursor: "pointer", color: s <= hover ? toolColor : "#222", transition: "color .1s", userSelect: "none" }}>★</span>
        ))}
      </div>
    </div>
  ) : (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <div style={{ fontSize: "10px", color: "#444", marginBottom: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Your Rating</div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Stars rating={myRating} color={toolColor} size={14} />
        <span style={{ fontSize: "11px", color: "#555" }}>Thank you!</span>
      </div>
      {avg && <div style={{ fontSize: "11px", color: "#444", marginTop: "5px" }}>Community avg: <span style={{ color: toolColor }}>{avg}</span> <span style={{ color: "#333" }}>({count} {count === 1 ? "vote" : "votes"})</span></div>}
    </div>
  );
};

// ─── TOOL DETAIL PAGE ─────────────────────────────────────────────────────────

const ToolDetailPage = ({ tool, allTools, onBack, onCompare }) => {
  const similar = allTools.filter(t => t.id !== tool.id && t.tags.some(tag => tool.tags.includes(tag))).slice(0, 3);
  const [vsCache,  setVsCache]  = useState({});
  const [vsLoading, setVsLoading] = useState(null);

  const getVsAnalysis = async (other) => {
    const key = `${tool.id}-${other.id}`;
    if (vsCache[key]) return;
    setVsLoading(key);
    try {
      const text = await callClaude(
        `Compare ${tool.name} vs ${other.name} in 2-3 crisp sentences. Name a clear winner for most users and one case where the other wins. Plain text only, no markdown.`
      );
      setVsCache(p => ({ ...p, [key]: text }));
    } catch {
      setVsCache(p => ({ ...p, [key]: "Couldn't reach AI right now." }));
    }
    setVsLoading(null);
  };

  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: "13px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "6px", padding: 0, fontFamily: "'DM Sans',sans-serif" }}>← Back to Browse</button>

      {/* Hero */}
      <div style={{ background: `${tool.color}08`, border: `1px solid ${tool.color}22`, borderRadius: "16px", padding: "26px", marginBottom: "18px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "14px", flexWrap: "wrap" }}>
          <div style={{ width: "54px", height: "54px", background: `${tool.color}18`, border: `1px solid ${tool.color}33`, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", flexShrink: 0 }}>{tool.logo}</div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "26px", fontWeight: "900", color: "#f0f0f0", marginBottom: "3px", lineHeight: 1.2 }}>{tool.name}</h1>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "6px" }}>{tool.maker}</div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <Stars rating={tool.rating} size={12} />
              <span style={{ fontSize: "12px", color: "#666" }}>{tool.rating} · {fmtCount(tool.reviewCount)} reviews</span>
              <Pill color={tool.color}>{tool.free ? "Free plan" : "Paid only"}</Pill>
              {tool.paidFrom !== "Free" && <Pill dim>Pro from {tool.paidFrom}</Pill>}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <button onClick={() => onCompare(tool.id)} style={{ padding: "8px 14px", borderRadius: "8px", border: `1px solid ${tool.color}`, background: `${tool.color}14`, color: tool.color, fontSize: "12px", cursor: "pointer", fontWeight: "600" }}>+ Compare</button>
            <a href={tool.url} target="_blank" rel="noopener noreferrer" style={{ padding: "8px 16px", borderRadius: "8px", background: tool.color, color: "#fff", fontSize: "12px", textDecoration: "none", fontWeight: "600" }}>Try Free →</a>
          </div>
        </div>
        <p style={{ color: "#777", fontSize: "13px", lineHeight: "1.6", fontStyle: "italic" }}>"{tool.quote}"</p>
      </div>

      {/* Strengths / Weaknesses */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
        {[
          { title: "✓ Strengths", items: tool.strengths, dot: "#4ade80", txt: "#ccc" },
          { title: "✕ Weaknesses", items: tool.weaknesses, dot: "#f87171", txt: "#777" },
        ].map(col => (
          <div key={col.title} style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px" }}>
            <div style={{ fontSize: "10px", color: col.dot, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "12px" }}>{col.title}</div>
            {col.items.map(s => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "7px" }}>
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: col.dot, flexShrink: 0 }} />
                <span style={{ fontSize: "12px", color: col.txt }}>{s}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Features / Models */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
        <div style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px" }}>
          <div style={{ fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "12px" }}>Features</div>
          {[["Web Search",tool.webSearch],["Image Generation",tool.imageGen],["Code Interpreter",tool.codeInterpreter],["API Access",tool.apiAccess],["Mobile App",tool.mobileApp],["Voice Mode",tool.voiceMode],["File Upload",tool.fileUpload]].map(([lbl,val]) => (
            <div key={lbl} style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
              <span style={{ fontSize: "12px", color: "#555" }}>{lbl}</span>
              <span style={{ fontSize: "12px", color: val ? "#4ade80" : "#2a2a2a" }}>{val ? "✓" : "✕"}</span>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px" }}>
          <div style={{ fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "12px" }}>Models</div>
          {tool.models.map(m => (
            <div key={m} style={{ background: `${tool.color}0d`, border: `1px solid ${tool.color}1a`, borderRadius: "6px", padding: "6px 10px", marginBottom: "5px", fontSize: "12px", color: tool.color }}>{m}</div>
          ))}
          <div style={{ marginTop: "12px", fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "6px" }}>Free Limit</div>
          <div style={{ fontSize: "12px", color: "#777" }}>{tool.freeLimit}</div>
        </div>
      </div>

      {/* Community Rating */}
      <div style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px", marginBottom: "12px" }}>
        <div style={{ fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "12px" }}>Community Rating</div>
        <UserRatingWidget toolId={tool.id} toolColor={tool.color} />
      </div>

      {/* Changelog */}
      <div style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px", marginBottom: "12px" }}>
        <div style={{ fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "12px" }}>Recent Updates · {tool.lastUpdated}</div>
        {tool.changelog.map((c,i) => (
          <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "7px" }}>
            <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: tool.color, flexShrink: 0, marginTop: "5px" }} />
            <span style={{ fontSize: "12px", color: "#777" }}>{c}</span>
          </div>
        ))}
      </div>

      {/* vs section */}
      <div style={{ background: "rgba(255,255,255,.015)", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "18px" }}>
        <div style={{ fontSize: "10px", color: "#444", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "14px" }}>{tool.name} vs Similar Tools</div>
        {similar.map(other => {
          const key = `${tool.id}-${other.id}`;
          return (
            <div key={other.id} style={{ borderBottom: "1px solid #0e0e0e", paddingBottom: "14px", marginBottom: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "7px", flexWrap: "wrap", gap: "6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span>{tool.logo}</span><span style={{ fontSize: "12px", color: tool.color, fontWeight: "600" }}>{tool.name}</span>
                  <span style={{ fontSize: "10px", color: "#2a2a2a" }}>vs</span>
                  <span>{other.logo}</span><span style={{ fontSize: "12px", color: other.color, fontWeight: "600" }}>{other.name}</span>
                </div>
                {!vsCache[key] && (
                  <button onClick={() => getVsAnalysis(other)} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid #1e1e1e", background: "transparent", color: "#444", fontSize: "11px", cursor: "pointer" }}>Analyze ✦</button>
                )}
              </div>
              {vsLoading === key && <Loader />}
              {vsCache[key] && <p style={{ color: "#777", fontSize: "12px", lineHeight: "1.6", margin: 0, animation: "fadeIn .3s ease" }}>{vsCache[key]}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── TOOL CARD ────────────────────────────────────────────────────────────────

const ToolCard = ({ tool, selected, onToggle, highlight, onOpenDetail }) => {
  const isSel  = selected.includes(tool.id);
  const isHigh = highlight === tool.id;
  return (
    <div style={{ background: isSel ? "rgba(255,255,255,.04)" : isHigh ? `${tool.color}08` : "rgba(255,255,255,.015)", border: `1px solid ${isSel ? tool.color : isHigh ? `${tool.color}66` : "#1c1c1c"}`, borderRadius: "14px", padding: "16px", cursor: "default", transition: "all .2s", position: "relative", boxShadow: isSel ? `0 0 22px ${tool.color}1a` : isHigh ? `0 0 30px ${tool.color}20` : "none" }}>
      {isHigh && <div style={{ position: "absolute", top: "-1px", left: "14px", background: tool.color, borderRadius: "0 0 7px 7px", padding: "2px 9px", fontSize: "9px", color: "#fff", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase" }}>Best Match</div>}
      {isSel  && <div onClick={() => onToggle(tool.id)} style={{ position: "absolute", top: "12px", right: "12px", background: tool.color, borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>✓</div>}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "9px", background: `${tool.color}18`, border: `1px solid ${tool.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>{tool.logo}</div>
        <div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "15px", color: "#f0f0f0", fontWeight: "700", lineHeight: 1.2 }}>{tool.name}</div>
          <div style={{ fontSize: "10px", color: "#3a3a3a", letterSpacing: ".06em", textTransform: "uppercase" }}>{tool.maker}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "7px" }}><Stars rating={tool.rating} size={9} /><span style={{ fontSize: "10px", color: "#444" }}>{tool.rating} · {fmtCount(tool.reviewCount)}</span></div>
      <p style={{ fontSize: "11px", color: "#4a4a4a", margin: "0 0 6px", lineHeight: "1.5" }}>{tool.tagline}</p>
      <div style={{ fontSize: "10px", fontStyle: "italic", color: `${tool.color}88`, marginBottom: "9px" }}>"{tool.quote}"</div>
      <div style={{ display: "flex", gap: "3px", flexWrap: "wrap", marginBottom: "10px" }}>
        {tool.webSearch      && <Pill color="#4ade80">Search</Pill>}
        {tool.imageGen       && <Pill color="#a78bfa">Images</Pill>}
        {tool.codeInterpreter && <Pill color="#60a5fa">Code</Pill>}
      </div>
      <div style={{ display: "flex", gap: "5px" }}>
        <button onClick={() => onOpenDetail(tool)} style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid #1c1c1c", background: "transparent", color: "#555", fontSize: "11px", cursor: "pointer" }}>Details →</button>
        <button onClick={() => onToggle(tool.id)} style={{ flex: 1, padding: "6px", borderRadius: "6px", border: `1px solid ${isSel ? tool.color : "#1c1c1c"}`, background: isSel ? `${tool.color}14` : "transparent", color: isSel ? tool.color : "#555", fontSize: "11px", cursor: "pointer" }}>{isSel ? "✓ Selected" : "+ Compare"}</button>
      </div>
    </div>
  );
};

// ─── COMPARE TABLE ────────────────────────────────────────────────────────────

const CompareTable = ({ tools }) => {
  const feats = [["webSearch","Web Search"],["imageGen","Image Gen"],["codeInterpreter","Code Interpreter"],["apiAccess","API Access"],["mobileApp","Mobile App"],["voiceMode","Voice Mode"],["fileUpload","File Upload"]];
  const rows = [
    { label: "Rating",    render: t => <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:"2px" }}><Stars rating={t.rating} size={9}/><span style={{fontSize:"10px",color:"#555"}}>{t.rating}</span></div> },
    { label: "Free Tier", render: t => <span style={{fontSize:"10px",color:"#555"}}>{t.freeLimit}</span> },
    { label: "Paid Plan", render: t => <span style={{fontSize:"10px",color:t.color}}>{t.paidFrom}</span> },
    ...feats.map(([k,lbl]) => ({ label: lbl, render: t => <span style={{fontSize:"12px",color:t[k]?"#4ade80":"#1e1e1e"}}>{t[k]?"✓":"✕"}</span> })),
    { label: "Best For",  render: t => <div>{t.bestFor.slice(0,2).map(b=><div key={b} style={{fontSize:"10px",color:"#555",marginBottom:"1px"}}>{b}</div>)}</div> },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", minWidth:"460px" }}>
        <thead>
          <tr>
            <th style={{textAlign:"left",padding:"10px 12px",fontSize:"9px",color:"#2a2a2a",letterSpacing:".1em",textTransform:"uppercase",borderBottom:"1px solid #111",width:"120px"}}>Feature</th>
            {tools.map(t=>(
              <th key={t.id} style={{padding:"10px 8px",borderBottom:"1px solid #111",textAlign:"center",minWidth:"90px"}}>
                <div style={{fontFamily:"'Playfair Display',serif",color:t.color,fontSize:"13px",fontWeight:"700"}}>{t.name}</div>
                <div style={{fontSize:"9px",color:"#2a2a2a",marginTop:"1px"}}>{t.maker}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row,i)=>(
            <tr key={i} style={{background: i%2===0?"transparent":"rgba(255,255,255,.007)"}}>
              <td style={{padding:"8px 12px",fontSize:"10px",color:"#3a3a3a",borderBottom:"1px solid #0a0a0a",verticalAlign:"middle"}}>{row.label}</td>
              {tools.map(t=>(
                <td key={t.id} style={{padding:"8px",textAlign:"center",borderBottom:"1px solid #0a0a0a",verticalAlign:"middle"}}>{row.render(t)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ─── ASK AI ───────────────────────────────────────────────────────────────────

const AskAI = ({ tools }) => {
  const [q, setQ]           = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading]   = useState(false);
  const [asked, setAsked]       = useState("");

  const ask = async (question) => {
    if (!question.trim() || tools.length < 2) return;
    setLoading(true); setResponse(""); setAsked(question);
    try {
      const text = await callClaude(
        `You're an expert AI tool advisor. Compare ${tools.map(t=>`${t.name} (${t.maker})`).join(", ")}. Question: "${question}". Give a crisp 3-5 sentence answer. Name a clear winner. Plain text only.`
      );
      setResponse(text);
    } catch { setResponse("Couldn't reach AI. Please try again."); }
    setLoading(false);
  };

  const chips = ["Which is best for a freelance writer?","Which gives the most accurate answers?","Which should I use for my startup?","Best for students on a budget?"];

  return (
    <div style={{ marginTop:"18px", background:"rgba(204,120,92,.04)", border:"1px solid rgba(204,120,92,.13)", borderRadius:"13px", padding:"16px" }}>
      <div style={{ fontSize:"10px", color:"#cc785c", letterSpacing:".1em", textTransform:"uppercase", marginBottom:"10px" }}>✦ Ask AI to Compare</div>
      <div style={{ display:"flex", gap:"7px", marginBottom:"9px" }}>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask(q)} placeholder="e.g. Which is better for marketing copy?"
          style={{ flex:1, background:"#0d0d0d", border:"1px solid #1c1c1c", borderRadius:"7px", padding:"8px 12px", color:"#f0f0f0", fontSize:"12px", outline:"none", fontFamily:"'DM Sans',sans-serif" }} />
        <button onClick={()=>ask(q)} style={{ background:"#cc785c", color:"#fff", border:"none", borderRadius:"7px", padding:"8px 14px", fontSize:"12px", cursor:"pointer", fontWeight:"600" }}>Ask</button>
      </div>
      <div style={{ display:"flex", gap:"5px", flexWrap:"wrap", marginBottom:"10px" }}>
        {chips.map(s=><button key={s} onClick={()=>{setQ(s);ask(s);}} style={{ fontSize:"10px", padding:"3px 9px", borderRadius:"9px", border:"1px solid #191919", background:"transparent", color:"#3a3a3a", cursor:"pointer" }}>{s}</button>)}
      </div>
      {loading && <Loader />}
      {response && <div style={{ animation:"fadeIn .3s ease" }}><div style={{ fontSize:"9px", color:"#2a2a2a", marginBottom:"4px" }}>Re: "{asked}"</div><p style={{ color:"#bbb", lineHeight:"1.7", fontSize:"12px", margin:0 }}>{response}</p></div>}
    </div>
  );
};

// ─── QUIZ ─────────────────────────────────────────────────────────────────────

const Quiz = ({ onResult }) => {
  const [step, setStep]       = useState(0);
  const [answers, setAnswers] = useState({});
  const q = QUIZ[step];

  const handleAnswer = (option) => {
    const newAnswers = { ...answers, [q.id]: option };
    setAnswers(newAnswers);
    if (step < QUIZ.length - 1) { setStep(s => s+1); return; }
    const scores = {};
    TOOLS.forEach(t => { scores[t.id] = t.rating * 2; });
    Object.values(newAnswers).forEach(a => { (a.tags||[]).forEach(tag => TOOLS.filter(t=>t.tags.includes(tag)).forEach(t=>{scores[t.id]+=3;})); });
    if (newAnswers.budget?.budget === "free") { TOOLS.forEach(t => { if (t.paidFrom==="Free") scores[t.id]+=5; if (!t.free) scores[t.id]-=8; }); }
    Object.entries(SCORE_WEIGHTS[newAnswers.priority?.priority]||{}).forEach(([id,pts])=>{ scores[id]=(scores[id]||0)+pts; });
    const sorted = Object.entries(scores).sort((a,b)=>b[1]-a[1]).map(([id])=>id);
    onResult(sorted.slice(0,3), sorted[0]);
  };

  return (
    <div style={{ background:"rgba(255,255,255,.015)", border:"1px solid #1c1c1c", borderRadius:"14px", padding:"26px" }}>
      <div style={{ marginBottom:"22px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"5px" }}>
          <span style={{ fontSize:"10px", color:"#444", letterSpacing:".1em", textTransform:"uppercase" }}>Question {step+1} / {QUIZ.length}</span>
          <span style={{ fontSize:"10px", color:"#cc785c" }}>{Math.round(step/QUIZ.length*100)}%</span>
        </div>
        <div style={{ height:"2px", background:"#141414", borderRadius:"2px" }}>
          <div style={{ height:"100%", width:`${step/QUIZ.length*100}%`, background:"linear-gradient(90deg,#cc785c,#e8956d)", borderRadius:"2px", transition:"width .3s ease" }} />
        </div>
      </div>
      <div style={{ fontSize:"24px", marginBottom:"7px" }}>{q.emoji}</div>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"19px", fontWeight:"700", color:"#f0f0f0", marginBottom:"18px", lineHeight:1.3 }}>{q.question}</h2>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"7px" }}>
        {q.options.map(opt=>(
          <button key={opt.value} onClick={()=>handleAnswer(opt)} style={{ padding:"11px 13px", borderRadius:"8px", border:"1px solid #1c1c1c", background:"rgba(255,255,255,.02)", color:"#aaa", fontSize:"12px", cursor:"pointer", textAlign:"left", fontFamily:"'DM Sans',sans-serif", transition:"all .15s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="#cc785c33";e.currentTarget.style.color="#f0f0f0";e.currentTarget.style.background="rgba(204,120,92,.07)";}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="#1c1c1c";e.currentTarget.style.color="#aaa";e.currentTarget.style.background="rgba(255,255,255,.02)";}}>
            {opt.label}
          </button>
        ))}
      </div>
      {step > 0 && <button onClick={()=>setStep(s=>s-1)} style={{ marginTop:"14px", background:"none", border:"none", color:"#3a3a3a", fontSize:"11px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>← Back</button>}
    </div>
  );
};

const QuizResult = ({ topIds, bestId, onReset, onShowTools, onOpenDetail }) => {
  const top  = TOOLS.filter(t=>topIds.includes(t.id)).sort((a,b)=>topIds.indexOf(a.id)-topIds.indexOf(b.id));
  const best = TOOLS.find(t=>t.id===bestId);
  return (
    <div style={{ animation:"fadeIn .4s ease" }}>
      <div style={{ textAlign:"center", marginBottom:"22px" }}>
        <div style={{ fontSize:"28px", marginBottom:"5px" }}>🎯</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"22px", color:"#f0f0f0", marginBottom:"3px" }}>Your Perfect Match</h2>
        <p style={{ color:"#555", fontSize:"12px" }}>Based on your answers</p>
      </div>
      <div style={{ background:`${best.color}0e`, border:`1px solid ${best.color}33`, borderRadius:"13px", padding:"20px", marginBottom:"12px", boxShadow:`0 0 36px ${best.color}12` }}>
        <div style={{ fontSize:"9px", color:best.color, letterSpacing:".1em", textTransform:"uppercase", marginBottom:"9px" }}>⭐ Top Recommendation</div>
        <div style={{ display:"flex", alignItems:"center", gap:"11px", marginBottom:"9px" }}>
          <div style={{ fontSize:"24px", width:"44px", height:"44px", background:`${best.color}18`, borderRadius:"11px", display:"flex", alignItems:"center", justifyContent:"center" }}>{best.logo}</div>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"19px", color:best.color, fontWeight:"900" }}>{best.name}</div>
            <div style={{ fontSize:"10px", color:"#3a3a3a" }}>{best.paidFrom==="Free"?"Completely Free":`Free + Pro from ${best.paidFrom}`}</div>
          </div>
        </div>
        <p style={{ color:"#777", fontSize:"12px", lineHeight:"1.6", marginBottom:"11px" }}>{best.tagline}</p>
        <div style={{ display:"flex", gap:"5px", flexWrap:"wrap", marginBottom:"12px" }}>{best.strengths.slice(0,4).map(s=><Pill key={s} color={best.color}>{s}</Pill>)}</div>
        <div style={{ display:"flex", gap:"7px" }}>
          <button onClick={()=>onOpenDetail(best)} style={{ padding:"7px 13px", borderRadius:"7px", border:`1px solid ${best.color}33`, background:"transparent", color:best.color, fontSize:"11px", cursor:"pointer" }}>Full Details</button>
          <a href={best.url} target="_blank" rel="noopener noreferrer" style={{ padding:"7px 14px", borderRadius:"7px", background:best.color, color:"#fff", fontSize:"11px", textDecoration:"none", fontWeight:"600" }}>Try {best.name} →</a>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"16px" }}>
        {top.slice(1).map((t,i)=>(
          <div key={t.id} style={{ background:"rgba(255,255,255,.018)", border:"1px solid #191919", borderRadius:"10px", padding:"13px" }}>
            <div style={{ fontSize:"9px", color:"#2a2a2a", marginBottom:"6px" }}>#{i+2} Runner Up</div>
            <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"5px" }}>
              <span style={{ fontSize:"15px" }}>{t.logo}</span>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"13px", color:t.color, fontWeight:"700" }}>{t.name}</span>
            </div>
            <p style={{ fontSize:"10px", color:"#444", lineHeight:"1.5", marginBottom:"7px" }}>{t.quote}</p>
            <button onClick={()=>onOpenDetail(t)} style={{ fontSize:"10px", color:t.color, background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"'DM Sans',sans-serif" }}>Details →</button>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:"7px", justifyContent:"center" }}>
        <button onClick={onReset} style={{ padding:"7px 16px", borderRadius:"7px", border:"1px solid #1c1c1c", background:"transparent", color:"#444", fontSize:"11px", cursor:"pointer" }}>↺ Retake</button>
        <button onClick={()=>onShowTools(topIds)} style={{ padding:"7px 16px", borderRadius:"7px", border:"1px solid #cc785c", background:"rgba(204,120,92,.1)", color:"#cc785c", fontSize:"11px", cursor:"pointer" }}>Compare These ⇄</button>
      </div>
    </div>
  );
};

// ─── UPDATES LOG ──────────────────────────────────────────────────────────────

const UpdatesLog = ({ onOpenDetail }) => (
  <div style={{ animation:"fadeIn .3s ease" }}>
    <div style={{ marginBottom:"22px" }}>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"22px", fontWeight:"700", marginBottom:"3px" }}>Weekly Update Log</h2>
      <p style={{ color:"#3a3a3a", fontSize:"12px" }}>Latest changes across all AI tools — refreshed every week</p>
    </div>
    <div style={{ display:"flex", flexDirection:"column", gap:"9px" }}>
      {UPDATES_LOG.map((u,i)=>(
        <div key={i} style={{ background:"rgba(255,255,255,.015)", border:"1px solid #191919", borderRadius:"11px", padding:"14px 16px", display:"flex", alignItems:"flex-start", gap:"12px", transition:"border-color .2s" }}
          onMouseEnter={e=>e.currentTarget.style.borderColor=`${u.color}33`}
          onMouseLeave={e=>e.currentTarget.style.borderColor="#191919"}>
          <div style={{ width:"34px", height:"34px", borderRadius:"8px", background:`${u.color}12`, border:`1px solid ${u.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"14px", flexShrink:0 }}>
            {TOOLS.find(t=>t.id===u.tool)?.logo}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:"7px", marginBottom:"3px", flexWrap:"wrap" }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"13px", color:u.color, fontWeight:"700" }}>{u.toolName}</span>
              <span style={{ fontSize:"10px", color:"#2a2a2a" }}>{u.date}</span>
            </div>
            <p style={{ fontSize:"12px", color:"#666", lineHeight:"1.5", margin:0 }}>{u.text}</p>
          </div>
          <button onClick={()=>onOpenDetail(TOOLS.find(t=>t.id===u.tool))} style={{ background:"none", border:"1px solid #191919", borderRadius:"5px", color:"#3a3a3a", fontSize:"10px", cursor:"pointer", padding:"3px 9px", flexShrink:0 }}>Details</button>
        </div>
      ))}
    </div>
  </div>
);

// ─── EMAIL CAPTURE ────────────────────────────────────────────────────────────

const EmailBanner = () => {
  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]       = useState("");

  const submit = () => {
    if (!email.includes("@") || !email.includes(".")) { setError("Please enter a valid email."); return; }
    memStore.emails.add(email.toLowerCase().trim());
    setSubmitted(true);
    setError("");
    // On a real site: POST to /api/subscribe → forward to Mailchimp / ConvertKit
  };

  if (submitted) return (
    <div style={{ background:"rgba(74,222,128,.05)", border:"1px solid rgba(74,222,128,.18)", borderRadius:"13px", padding:"18px 22px", textAlign:"center", marginTop:"36px", animation:"fadeIn .3s ease" }}>
      <div style={{ fontSize:"18px", marginBottom:"5px" }}>✓</div>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"15px", color:"#4ade80", marginBottom:"3px" }}>You're on the list!</div>
      <p style={{ fontSize:"11px", color:"#444" }}>We'll email you whenever a tool updates pricing, features, or releases a new model.</p>
    </div>
  );

  return (
    <div style={{ background:"linear-gradient(135deg,rgba(204,120,92,.06),rgba(204,120,92,.02))", border:"1px solid rgba(204,120,92,.14)", borderRadius:"13px", padding:"22px", marginTop:"36px" }}>
      <div style={{ display:"flex", alignItems:"flex-start", gap:"14px", flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:"200px" }}>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"17px", fontWeight:"700", color:"#f0f0f0", marginBottom:"3px" }}>Stay up to date</div>
          <p style={{ fontSize:"11px", color:"#444", lineHeight:"1.5", margin:0 }}>Get notified when tools update pricing, release new models, or change features. One email a week, no spam.</p>
        </div>
        <div style={{ flexShrink:0 }}>
          <div style={{ display:"flex", gap:"7px", flexWrap:"wrap" }}>
            <div>
              <input value={email} onChange={e=>{setEmail(e.target.value);setError("");}} onKeyDown={e=>e.key==="Enter"&&submit()} placeholder="you@email.com"
                style={{ background:"#0d0d0d", border:`1px solid ${error?"#f87171":"#1c1c1c"}`, borderRadius:"7px", padding:"8px 12px", color:"#f0f0f0", fontSize:"12px", outline:"none", width:"190px", fontFamily:"'DM Sans',sans-serif" }} />
              {error && <div style={{ fontSize:"10px", color:"#f87171", marginTop:"2px" }}>{error}</div>}
            </div>
            <button onClick={submit} style={{ background:"#cc785c", color:"#fff", border:"none", borderRadius:"7px", padding:"8px 16px", fontSize:"12px", cursor:"pointer", fontWeight:"600", whiteSpace:"nowrap" }}>Notify Me ✦</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view,       setView]       = useState("browse");
  const [filter,     setFilter]     = useState("all");
  const [selected,   setSelected]   = useState([]);
  const [detailTool, setDetailTool] = useState(null);
  const [quizDone,   setQuizDone]   = useState(false);
  const [quizTopIds, setQuizTopIds] = useState([]);
  const [quizBestId, setQuizBestId] = useState(null);
  const [highlightId,setHighlightId]= useState(null);

  const toggleTool = (id) => setSelected(p => p.includes(id) ? p.filter(x=>x!==id) : p.length<4 ? [...p,id] : p);
  const openDetail = (tool) => { setDetailTool(tool); setView("detail"); };
  const selectedTools  = TOOLS.filter(t => selected.includes(t.id));
  const visibleTools   = filter==="free" ? TOOLS.filter(t=>t.free) : filter==="all" ? TOOLS : TOOLS.filter(t=>t.tags.includes(filter));

  const navItems = [
    { id:"browse",  label:"Browse",     icon:"⊞" },
    { id:"compare", label:"Compare",    icon:"⇄" },
    { id:"quiz",    label:"Find My AI", icon:"✦" },
    { id:"updates", label:"Updates",    icon:"◉" },
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#080808", fontFamily:"'DM Sans',sans-serif", color:"#f0f0f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes pulse{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0}
        button{font-family:'DM Sans',sans-serif;transition:all .15s}
        input::placeholder{color:#222}
        ::-webkit-scrollbar{width:3px;height:3px}
        ::-webkit-scrollbar-thumb{background:#181818;border-radius:3px}
      `}</style>

      {/* ── Header ── */}
      <header style={{ borderBottom:"1px solid #0d0d0d", padding:"0 22px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, background:"#080808", zIndex:20, height:"54px", gap:"10px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"8px", flexShrink:0 }}>
          <div style={{ width:"24px", height:"24px", background:"linear-gradient(135deg,#cc785c,#e8956d)", borderRadius:"6px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px" }}>✦</div>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"16px", fontWeight:"900", letterSpacing:"-.02em" }}><span style={{ color:"#cc785c" }}>AI</span> Comparator</span>
        </div>
        <nav style={{ display:"flex", gap:"2px" }}>
          {navItems.map(item=>(
            <button key={item.id} onClick={()=>{ setView(item.id); if(item.id==="quiz") setQuizDone(false); }} style={{ padding:"5px 11px", borderRadius:"6px", border:`1px solid ${view===item.id?"#cc785c":"transparent"}`, background:view===item.id?"rgba(204,120,92,.1)":"transparent", color:view===item.id?"#cc785c":"#444", fontSize:"11px", cursor:"pointer", display:"flex", alignItems:"center", gap:"4px" }}>
              <span style={{ fontSize:"10px" }}>{item.icon}</span>{item.label}
              {item.id==="compare" && selected.length>0 && <span style={{ background:"#cc785c", color:"#fff", borderRadius:"7px", padding:"0 4px", fontSize:"8px", fontWeight:"700" }}>{selected.length}</span>}
            </button>
          ))}
        </nav>
      </header>

      <main style={{ maxWidth:"1100px", margin:"0 auto", padding:"22px 16px" }}>

        {/* ── BROWSE ── */}
        {view==="browse" && (
          <div style={{ animation:"fadeIn .3s ease" }}>
            <div style={{ marginBottom:"22px" }}>
              <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(22px,4vw,32px)", fontWeight:"900", lineHeight:1.2, marginBottom:"5px" }}>
                Find the <span style={{ color:"#cc785c", fontStyle:"italic" }}>right AI</span> for you
              </h1>
              <p style={{ color:"#3a3a3a", fontSize:"12px" }}>Compare {TOOLS.length} leading AI tools. Click Details to learn more, or select up to 4 to compare.</p>
            </div>
            <div style={{ display:"flex", gap:"5px", flexWrap:"wrap", marginBottom:"16px" }}>
              {USE_CASES.map(uc=><button key={uc.id} onClick={()=>setFilter(uc.id)} style={{ padding:"4px 12px", borderRadius:"18px", border:`1px solid ${filter===uc.id?"#cc785c":"#191919"}`, background:filter===uc.id?"rgba(204,120,92,.1)":"transparent", color:filter===uc.id?"#cc785c":"#444", fontSize:"11px", cursor:"pointer" }}>{uc.label}</button>)}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(245px,1fr))", gap:"11px" }}>
              {visibleTools.map(tool=><ToolCard key={tool.id} tool={tool} selected={selected} onToggle={toggleTool} highlight={highlightId} onOpenDetail={openDetail} />)}
            </div>
            <EmailBanner />
            {selected.length>=2 && (
              <div style={{ position:"fixed", bottom:"18px", left:"50%", transform:"translateX(-50%)", background:"#0f0f0f", border:"1px solid #1c1c1c", borderRadius:"11px", padding:"10px 16px", display:"flex", alignItems:"center", gap:"10px", boxShadow:"0 8px 40px rgba(0,0,0,.8)", zIndex:30, animation:"fadeIn .2s ease", whiteSpace:"nowrap" }}>
                <span style={{ fontSize:"11px", color:"#555" }}>{selected.length} selected</span>
                <div style={{ display:"flex", gap:"4px" }}>{selectedTools.map(t=><span key={t.id} style={{ fontSize:"9px", background:`${t.color}16`, border:`1px solid ${t.color}20`, color:t.color, borderRadius:"4px", padding:"2px 6px" }}>{t.name}</span>)}</div>
                <button onClick={()=>setView("compare")} style={{ background:"#cc785c", color:"#fff", border:"none", borderRadius:"6px", padding:"6px 13px", fontSize:"11px", cursor:"pointer", fontWeight:"600" }}>Compare ⇄</button>
                <button onClick={()=>setSelected([])} style={{ background:"none", border:"none", color:"#2a2a2a", cursor:"pointer", fontSize:"14px" }}>✕</button>
              </div>
            )}
          </div>
        )}

        {/* ── DETAIL ── */}
        {view==="detail" && detailTool && (
          <ToolDetailPage tool={detailTool} allTools={TOOLS} onBack={()=>setView("browse")} onCompare={(id)=>{ toggleTool(id); setView("compare"); }} />
        )}

        {/* ── COMPARE ── */}
        {view==="compare" && (
          <div style={{ animation:"fadeIn .3s ease" }}>
            <div style={{ marginBottom:"18px" }}>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"21px", fontWeight:"700", marginBottom:"3px" }}>Side-by-Side Comparison</h2>
              <p style={{ color:"#3a3a3a", fontSize:"12px" }}>{selected.length<2?"Select tools from Browse first":`Comparing ${selectedTools.map(t=>t.name).join(", ")}`}</p>
            </div>
            {selected.length<2 ? (
              <div style={{ textAlign:"center", padding:"48px 0" }}>
                <div style={{ fontSize:"34px", marginBottom:"12px", opacity:.2 }}>⇄</div>
                <p style={{ color:"#3a3a3a", marginBottom:"12px", fontSize:"13px" }}>Select at least 2 tools from Browse to compare</p>
                <button onClick={()=>setView("browse")} style={{ padding:"7px 16px", borderRadius:"7px", border:"1px solid #cc785c", background:"rgba(204,120,92,.1)", color:"#cc785c", cursor:"pointer", fontSize:"12px" }}>Go to Browse →</button>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", gap:"5px", flexWrap:"wrap", marginBottom:"16px" }}>
                  {TOOLS.map(t=><button key={t.id} onClick={()=>toggleTool(t.id)} style={{ padding:"4px 10px", borderRadius:"6px", fontSize:"11px", border:`1px solid ${selected.includes(t.id)?t.color:"#191919"}`, background:selected.includes(t.id)?`${t.color}10`:"transparent", color:selected.includes(t.id)?t.color:"#3a3a3a", cursor:"pointer" }}>{t.name}</button>)}
                </div>
                <CompareTable tools={selectedTools} />
                <AskAI tools={selectedTools} />
              </>
            )}
          </div>
        )}

        {/* ── QUIZ ── */}
        {view==="quiz" && (
          <div style={{ maxWidth:"520px", margin:"0 auto", animation:"fadeIn .3s ease" }}>
            {!quizDone ? (
              <>
                <div style={{ textAlign:"center", marginBottom:"22px" }}>
                  <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"22px", fontWeight:"900", marginBottom:"3px" }}>Find Your <span style={{ color:"#cc785c", fontStyle:"italic" }}>Perfect AI</span></h2>
                  <p style={{ color:"#444", fontSize:"12px" }}>4 questions — we'll match you with the right tool</p>
                </div>
                <Quiz onResult={(ids,best)=>{ setQuizTopIds(ids); setQuizBestId(best); setQuizDone(true); }} />
              </>
            ) : (
              <QuizResult topIds={quizTopIds} bestId={quizBestId} onReset={()=>setQuizDone(false)} onShowTools={(ids)=>{ setSelected(ids); setHighlightId(ids[0]); setView("compare"); }} onOpenDetail={openDetail} />
            )}
          </div>
        )}

        {/* ── UPDATES ── */}
        {view==="updates" && <UpdatesLog onOpenDetail={openDetail} />}

        {/* ── Footer ── */}
        <footer style={{ borderTop:"1px solid #0a0a0a", marginTop:"48px", paddingTop:"16px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"5px" }}>
          <span style={{ fontSize:"9px", color:"#1e1e1e", letterSpacing:".06em" }}>AI COMPARATOR · {TOOLS.length} TOOLS · MAY 2026</span>
          <span style={{ fontSize:"9px", color:"#1e1e1e" }}>AI analysis powered by Claude · Updated weekly</span>
        </footer>
      </main>
    </div>
  );
}
