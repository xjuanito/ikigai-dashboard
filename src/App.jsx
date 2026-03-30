import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// DESIGN TOKENS
// ============================================================
const T = {
  bg: { 
    base: "#08080C", 
    raised: "#0F0F15", 
    card: "#14141C", 
    elevated: "#1A1A24",
    hover: "#1E1E2A",
    input: "#101018" 
  },
  accent: "#7B6BFF",
  accentHover: "#6A5AEE",
  accentMuted: "rgba(123,107,255,0.12)",
  accentGlow: "rgba(123,107,255,0.25)",
  cyan: "#00C8F0",
  green: "#00D46A",
  amber: "#F0A030",
  rose: "#F06090",
  red: "#E84040",
  text: { 
    primary: "#F0F0F4", 
    secondary: "#8888A0", 
    muted: "#50506A" 
  },
  border: { 
    default: "#222232", 
    subtle: "#1A1A28", 
    focus: "#7B6BFF" 
  },
  ikigai: { 
    love: "#F06090", 
    skill: "#00C8F0", 
    need: "#00D46A", 
    paid: "#F0A030" 
  },
  radius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  font: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  fontDisplay: "'DM Sans', sans-serif",
};

// ============================================================
// MOCK DATA
// ============================================================
const MOCK = {
  user: {
    name: "Nico Reyes",
    initials: "NR",
    email: "nico@email.com",
    archetype: "The Compassionate Strategist",
    rarityPercent: 8,
    dimensions: {
      love: ["Creating", "Teaching"],
      skill: ["Strategy", "Communication"],
      need: "Education Access",
      paid: ["Consulting", "EdTech"],
    },
    superpowers: [
      { name: "Strategic Thinking", desc: "You naturally see the big picture and connect dots that others miss." },
      { name: "Storytelling", desc: "Complex ideas become simple and compelling when you explain them." },
      { name: "Deep Empathy", desc: "You sense what people need before they say it." },
    ],
    growthEdge: {
      name: "Embracing Imperfection",
      desc: "Your fear of choosing the wrong path can slow you down. But there's no wrong path for someone with your skill set.",
    },
  },
  careers: [
    { title: "Product Manager", industry: "EdTech / SaaS", salaryMin: 65, salaryMax: 120, demand: "High demand", match: 92, reason: "Your blend of strategic thinking and empathy makes you ideal for shaping products people love." },
    { title: "UX Researcher", industry: "Tech / Consulting", salaryMin: 55, salaryMax: 95, demand: "Growing", match: 87, reason: "Your communication skills and deep empathy translate perfectly into understanding user needs." },
    { title: "Education Consultant", industry: "Nonprofit / Gov", salaryMin: 45, salaryMax: 80, demand: "Stable", match: 84, reason: "Your mission aligns directly — education access is what drives you." },
  ],
  jobs: [
    { id: "1", title: "Product Manager", company: "EdTech Co", location: "Remote", salary: "$85K–110K", posted: "2d ago", match: 92, reason: "Your strategic thinking + education passion align perfectly with this role.", color: T.accent, desc: "Lead our core learning platform, working with engineering, design, and content teams to ship features that help millions learn.", reqs: ["2+ years product management", "EdTech or SaaS experience", "Strong analytical skills", "Excellent communication"], perks: ["Fully remote, async-first", "Competitive equity", "$3K learning budget", "4 weeks PTO"] },
    { id: "2", title: "UX Researcher", company: "FinTech Inc", location: "Manila", salary: "$55K–75K", posted: "5d ago", match: 87, reason: "Your empathy and communication skills are exactly what this team needs.", color: T.green, desc: "Join our research team uncovering insights that shape financial products for millions of users.", reqs: ["1+ year UX research", "Qualitative research skills", "Usability testing tools", "Presentation skills"], perks: ["Hybrid — 2 days in office", "Health coverage", "Stock options", "Dev fund"] },
    { id: "3", title: "Education Consultant", company: "Global NGO", location: "Remote", salary: "$60K–80K", posted: "1d ago", match: 84, reason: "Direct alignment with your Ikigai mission.", color: T.amber, desc: "Design and implement education programs across developing countries with local partners.", reqs: ["Education background", "Program design experience", "Cross-cultural communication", "Willingness to travel 20%"], perks: ["Mission-driven org", "Flexible schedule", "30 days leave", "Travel opportunities"] },
    { id: "4", title: "Content Strategist", company: "LearnHub", location: "Ho Chi Minh City", salary: "$50K–70K", posted: "3d ago", match: 81, reason: "Your storytelling superpower is the core of this role.", color: T.rose, desc: "Define and execute content strategy for our learning platform.", reqs: ["2+ years content strategy", "Published portfolio", "SEO knowledge", "EdTech interest"], perks: ["Creative team", "Relocation help", "Conference budget", "Flex hours"] },
    { id: "5", title: "Program Coordinator", company: "UNESCO", location: "Manila", salary: "$48K–65K", posted: "1w ago", match: 78, reason: "Education access + organizing skills = strong fit.", color: T.cyan, desc: "Coordinate education programs and partnerships across Southeast Asia.", reqs: ["Bachelor's required", "PM experience", "Education sector knowledge", "Multi-language preferred"], perks: ["UN benefits", "International exposure", "Job security", "Impact at scale"] },
  ],
  applications: [
    { jobId: "1", status: "interviewing", appliedDate: "Mar 28", interviewDate: "Apr 3, 2:00 PM", steps: [true, true, true, false] },
    { jobId: "2", status: "applied", appliedDate: "Mar 27", steps: [true, false, false, false] },
    { jobId: "3", status: "offered", appliedDate: "Mar 20", offerSalary: "$72K + benefits", steps: [true, true, true, true] },
    { jobId: "5", status: "rejected", appliedDate: "Mar 15", steps: [true, true, false, false] },
  ],
  cv: {
    headline: "Product Manager | EdTech Strategist",
    summary: "Strategic thinker and natural communicator with a passion for building educational technology that makes learning accessible to everyone. Combines analytical rigor with deep empathy to ship products people love.",
    education: [{ school: "University of the Philippines", degree: "BS Computer Science", year: 2025 }],
    experience: [{ title: "Marketing Intern", company: "Startup XYZ", duration: "Jun 2024 – Sep 2024", bullets: ["Managed social media channels, growing following by 200%", "Created content strategy that drove 50K+ monthly impressions", "Analyzed user engagement data to optimize posting schedule"] }],
    skills: ["Python", "Marketing", "Research", "Data Analysis", "Writing", "Strategy"],
    atsScore: 94,
  },
  coachMessages: [
    { role: "assistant", content: "Hey Nico! I'm your AI career coach. Based on your Ikigai profile as a Compassionate Strategist, I can help with career path advice, salary negotiation, skill development, and more. What's on your mind?" },
    { role: "user", content: "I got an offer for $72K as an Education Consultant. Should I negotiate?" },
    { role: "assistant", content: "Absolutely. Based on market data for your profile:\n\nAvg salary: $68K–$85K\nYour offer: $72K (25th percentile)\n\nI'd suggest countering at $80K. Here's a script you can use:\n\n\"Thank you for the offer. I'm very excited about this role and the mission. Based on my research into comparable roles and the value I bring, I'd like to discuss a base salary of $80K.\"\n\nWant me to help you prepare the full negotiation?" },
  ],
  quizQuestions: [
    { q: "What do you lose track of time doing?", sub: "Pick up to 3", type: "multi", max: 3, options: ["Creating", "Teaching", "Solving puzzles", "Building things", "Writing", "Analyzing data", "Helping people", "Leading teams", "Designing", "Researching"] },
    { q: "What do people come to you for help with?", sub: "Pick up to 3", type: "multi", max: 3, options: ["Tech problems", "Advice", "Creative ideas", "Organizing things", "Explaining concepts", "Numbers & math", "Communication", "Strategy", "Design", "Fixing things"] },
    { q: "What issue in the world fires you up?", sub: null, type: "single", options: ["Education access", "Healthcare", "Climate", "Inequality", "Mental health", "Tech ethics", "Poverty", "Misinformation", "Job access", "Community"] },
    { q: "Pick the work setup that energizes you", sub: null, type: "single", options: ["Remote solo", "Small startup", "Large corporation", "Freelance", "Creative studio", "Research lab", "Nonprofit", "Hybrid flex"] },
    { q: "Rank what matters most in a career", sub: "Pick your top 3 in order", type: "multi", max: 3, options: ["High income", "Creative freedom", "Job security", "Helping others", "Work-life balance", "Constant learning", "Leadership", "Recognition", "Flexibility", "Purpose"] },
    { q: "Which topics could you talk about for hours?", sub: "Pick up to 3", type: "multi", max: 3, options: ["Technology", "Business", "Science", "Arts", "Sports", "Psychology", "Education", "Finance", "Social issues", "Gaming", "Health", "Travel"] },
    { q: "Be real — what's your biggest career fear?", sub: null, type: "single", options: ["Not being good enough", "Choosing wrong", "Being stuck", "Not earning enough", "Being bored", "Failing publicly", "Never finding purpose", "Replaced by AI"] },
  ],
};

// ============================================================
// ICONS (SVG inline — no emoji, no external deps)
// ============================================================
const Icons = {
  home: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  briefcase: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>,
  file: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  mic: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>,
  user: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  arrowLeft: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  arrowRight: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  check: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  x: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  search: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  send: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  share: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  download: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  edit: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  sparkle: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>,
  settings: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  bookmark: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>,
  mapPin: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  clock: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  upload: (s=24,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  chat: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  target: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  zap: (s=20,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  chevronRight: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  globe: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
};

// ============================================================
// IKIGAI VENN COMPONENT
// ============================================================
function IkigaiVenn({ size = 200, animate = false, mini = false }) {
  const r = size * 0.28;
  const cx = size / 2;
  const cy = size / 2;
  const off = size * 0.12;
  const circles = [
    { x: cx, y: cy - off, color: T.ikigai.love, label: "Love" },
    { x: cx + off, y: cy, color: T.ikigai.skill, label: "Skill" },
    { x: cx, y: cy + off, color: T.ikigai.paid, label: "Paid" },
    { x: cx - off, y: cy, color: T.ikigai.need, label: "Need" },
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        {circles.map((c, i) => (
          <radialGradient key={i} id={`vg${i}${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={c.color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={c.color} stopOpacity="0.08" />
          </radialGradient>
        ))}
      </defs>
      {circles.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={r} fill={`url(#vg${i}${size})`} stroke={c.color} strokeWidth={mini ? 1 : 1.5} strokeOpacity="0.4"
          style={animate ? { animation: `vennPulse${i} 4s ease-in-out infinite`, animationDelay: `${i * 0.5}s` } : undefined} />
      ))}
      <circle cx={cx} cy={cy} r={size * 0.04} fill={T.accent} opacity="0.8" />
      {!mini && circles.map((c, i) => {
        const labelOff = r + 14;
        const positions = [
          { x: cx, y: cy - off - labelOff },
          { x: cx + off + labelOff, y: cy },
          { x: cx, y: cy + off + labelOff + 4 },
          { x: cx - off - labelOff, y: cy },
        ];
        return (
          <text key={`l${i}`} x={positions[i].x} y={positions[i].y} fill={c.color} fontSize={size * 0.055} fontFamily={T.font} fontWeight="500" textAnchor="middle" dominantBaseline="middle" opacity="0.7">
            {c.label}
          </text>
        );
      })}
    </svg>
  );
}

// ============================================================
// MATCH RING COMPONENT
// ============================================================
function MatchRing({ percent, size = 48, strokeWidth = 3 }) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;
  const color = percent >= 90 ? T.green : percent >= 80 ? T.accent : T.amber;
  return (
    <div style={{ position: "relative", width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.border.default} strokeWidth={strokeWidth} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.8s ease-out" }} />
      </svg>
      <span style={{ position: "absolute", fontSize: size * 0.28, fontWeight: 600, color: T.text.primary, fontFamily: T.font }}>{percent}</span>
    </div>
  );
}

// ============================================================
// SHARED STYLES
// ============================================================
const baseStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');
  
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-font-smoothing: antialiased; }
  
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${T.border.default}; border-radius: 4px; }
  
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideInLeft { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes slideInRight { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
  @keyframes pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes progressFill { from { width: 0; } }
  @keyframes vennPulse0 { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  @keyframes vennPulse1 { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
  @keyframes vennPulse2 { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  @keyframes vennPulse3 { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
  @keyframes drawCircle { from { stroke-dashoffset: 600; } to { stroke-dashoffset: 0; } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: translateY(0); } }
`;

// ============================================================
// REUSABLE COMPONENTS
// ============================================================
function Button({ children, variant = "primary", full = false, onClick, disabled = false, small = false, style = {} }) {
  const variants = {
    primary: { background: T.accent, color: "#fff", border: "none" },
    secondary: { background: "transparent", color: T.text.primary, border: `1px solid ${T.border.default}` },
    ghost: { background: "transparent", color: T.text.secondary, border: "none" },
    danger: { background: "transparent", color: T.red, border: `1px solid ${T.red}33` },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...v, width: full ? "100%" : "auto",
      padding: small ? "8px 16px" : "14px 24px",
      borderRadius: T.radius.md, fontFamily: T.font, fontSize: small ? 13 : 15, fontWeight: 500,
      cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.35 : 1,
      transition: "all 0.15s ease", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      ...style,
    }}>
      {children}
    </button>
  );
}

function Card({ children, onClick, style = {}, hover = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered && hover ? T.bg.hover : T.bg.card, border: `1px solid ${T.border.default}`,
        borderRadius: T.radius.lg, padding: 20, cursor: onClick ? "pointer" : "default",
        transition: "all 0.15s ease", transform: hovered && hover ? "translateY(-1px)" : "none", ...style,
      }}>
      {children}
    </div>
  );
}

function ProgressBar({ value, max, color = T.accent }) {
  return (
    <div style={{ width: "100%", height: 3, background: T.border.default, borderRadius: 2, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 2, transition: "width 0.4s ease" }} />
    </div>
  );
}

function Badge({ status }) {
  const map = {
    applied: { color: T.amber, label: "Applied" },
    interviewing: { color: T.green, label: "Interviewing" },
    offered: { color: T.accent, label: "Offered" },
    rejected: { color: T.red, label: "Rejected" },
  };
  const s = map[status] || map.applied;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px",
      borderRadius: T.radius.full, fontSize: 12, fontWeight: 500, fontFamily: T.font,
      color: s.color, background: s.color + "18", border: `1px solid ${s.color}25`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
      {s.label}
    </span>
  );
}

function Chip({ label, selected, onClick, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: "10px 18px", borderRadius: T.radius.full, fontFamily: T.font, fontSize: 14, fontWeight: 450,
      cursor: disabled ? "default" : "pointer",
      background: selected ? T.accentMuted : T.bg.card,
      border: `1px solid ${selected ? T.accent : T.border.default}`,
      color: selected ? T.text.primary : T.text.secondary,
      opacity: disabled ? 0.35 : 1, transition: "all 0.15s ease",
      display: "inline-flex", alignItems: "center", gap: 6,
    }}>
      {selected && Icons.check(14, T.accent)}
      {label}
    </button>
  );
}

function TabBar({ tabs, active, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${T.border.default}`, marginBottom: 20 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onSelect(t.id)} style={{
          padding: "12px 16px", background: "none", border: "none", borderBottom: `2px solid ${active === t.id ? T.accent : "transparent"}`,
          color: active === t.id ? T.text.primary : T.text.muted, fontFamily: T.font, fontSize: 14, fontWeight: 500,
          cursor: "pointer", transition: "all 0.15s ease",
        }}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

function Toast({ message, visible }) {
  if (!visible) return null;
  return (
    <div style={{
      position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 1000,
      background: T.bg.elevated, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md,
      padding: "12px 24px", color: T.text.primary, fontSize: 14, fontFamily: T.font,
      animation: "fadeIn 0.2s ease", boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    }}>
      {message}
    </div>
  );
}

// ============================================================
// PAGE COMPONENTS
// ============================================================

// --- LANDING ---
function LandingPage({ navigate }) {
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px" }}>
        <span style={{ fontFamily: T.fontDisplay, fontWeight: 700, fontSize: 20, color: T.text.primary, letterSpacing: "-0.02em" }}>ikigai</span>
        <div />
      </header>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", textAlign: "center", gap: 32, animation: "fadeIn 0.6s ease" }}>
        <div style={{ animation: "fadeIn 1s ease" }}>
          <IkigaiVenn size={180} animate />
        </div>
        
        <div>
          <h1 style={{ fontFamily: T.fontDisplay, fontSize: 36, fontWeight: 700, color: T.text.primary, lineHeight: 1.15, letterSpacing: "-0.03em", marginBottom: 12 }}>
            Find your ikigai
          </h1>
          <p style={{ fontFamily: T.font, fontSize: 17, color: T.text.secondary, lineHeight: 1.5, maxWidth: 340, margin: "0 auto" }}>
            Discover the career you were meant for. Three minutes. Free.
          </p>
        </div>

        <Button full onClick={() => navigate("quiz-start")} style={{ maxWidth: 320 }}>
          Discover now {Icons.arrowRight(16, "#fff")}
        </Button>

        <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>
          14,283 people found their ikigai this week
        </p>
      </div>

      <div style={{ padding: "48px 24px", display: "flex", gap: 12, justifyContent: "center" }}>
        {[{ n: "Take the quiz", d: "3 minutes" }, { n: "Get your CV", d: "AI-generated" }, { n: "Land a job", d: "Matched to you" }].map((s, i) => (
          <div key={i} style={{ flex: 1, maxWidth: 140, padding: 16, background: T.bg.card, borderRadius: T.radius.lg, border: `1px solid ${T.border.subtle}`, textAlign: "center" }}>
            <div style={{ fontSize: 13, fontFamily: T.font, fontWeight: 600, color: T.text.primary, marginBottom: 4 }}>{s.n}</div>
            <div style={{ fontSize: 12, fontFamily: T.font, color: T.text.muted }}>{s.d}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "16px 24px 32px", textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted }}>Powered by Open Campus</p>
      </div>
    </div>
  );
}

// --- QUIZ ---
function QuizSituationPage({ navigate }) {
  const [selected, setSelected] = useState(null);
  const situations = [
    { id: "school", title: "Still in school", sub: "Finishing up my degree" },
    { id: "first", title: "Looking for my first job", sub: "Ready to start my career" },
    { id: "exploring", title: "Employed but exploring", sub: "Thinking about what's next" },
    { id: "unsure", title: "Honestly, no idea", sub: "That's why I'm here" },
  ];
  useEffect(() => {
    if (selected !== null) {
      const timer = setTimeout(() => navigate("quiz", { q: 0 }), 500);
      return () => clearTimeout(timer);
    }
  }, [selected]);
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, padding: "0 24px" }}>
      <header style={{ display: "flex", alignItems: "center", padding: "20px 0" }}>
        <button onClick={() => navigate("landing")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
      </header>
      <div style={{ maxWidth: 480, margin: "0 auto", animation: "fadeInUp 0.4s ease" }}>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: 28, fontWeight: 700, color: T.text.primary, letterSpacing: "-0.02em", marginBottom: 32, lineHeight: 1.2 }}>
          Where are you<br />right now?
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {situations.map(s => (
            <Card key={s.id} hover onClick={() => setSelected(s.id)} style={{
              borderColor: selected === s.id ? T.accent : T.border.default,
              background: selected === s.id ? T.accentMuted : T.bg.card,
              transform: selected === s.id ? "scale(1.01)" : "none",
            }}>
              <div style={{ fontFamily: T.font, fontSize: 16, fontWeight: 500, color: T.text.primary, marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted }}>{s.sub}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuizPage({ navigate, params }) {
  const qIndex = params?.q || 0;
  const question = MOCK.quizQuestions[qIndex];
  const [selections, setSelections] = useState([]);
  const [animDir, setAnimDir] = useState("left");

  const toggleSelection = (opt) => {
    if (question.type === "single") {
      setSelections([opt]);
      setTimeout(() => {
        if (qIndex === 2) navigate("quiz-insight");
        else if (qIndex < 6) { setAnimDir("left"); navigate("quiz", { q: qIndex + 1 }); }
        else navigate("quiz-processing");
      }, 400);
    } else {
      setSelections(prev => {
        if (prev.includes(opt)) return prev.filter(s => s !== opt);
        if (prev.length >= question.max) return prev;
        return [...prev, opt];
      });
    }
  };

  const handleContinue = () => {
    if (qIndex === 2) navigate("quiz-insight");
    else if (qIndex < 6) { setAnimDir("left"); navigate("quiz", { q: qIndex + 1 }); }
    else navigate("quiz-processing");
  };

  const handleBack = () => {
    if (qIndex === 0) navigate("quiz-start");
    else navigate("quiz", { q: qIndex - 1 });
  };

  useEffect(() => { setSelections([]); }, [qIndex]);

  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, padding: "0 24px", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
        <button onClick={handleBack} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
        <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{qIndex + 1} of 7</span>
      </header>
      <ProgressBar value={qIndex + 1} max={7} />
      
      <div style={{ flex: 1, maxWidth: 480, margin: "0 auto", width: "100%", paddingTop: 32, animation: "slideInLeft 0.3s ease" }} key={qIndex}>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, letterSpacing: "-0.02em", marginBottom: 8, lineHeight: 1.25 }}>
          {question.q}
        </h2>
        {question.sub && <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 28 }}>{question.sub}</p>}
        {!question.sub && <div style={{ marginBottom: 28 }} />}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {question.options.map(opt => (
            <Chip key={opt} label={opt} selected={selections.includes(opt)}
              disabled={question.type === "multi" && selections.length >= question.max && !selections.includes(opt)}
              onClick={() => toggleSelection(opt)} />
          ))}
        </div>
      </div>

      {question.type === "multi" && (
        <div style={{ padding: "20px 0 32px", maxWidth: 480, margin: "0 auto", width: "100%" }}>
          <Button full onClick={handleContinue} disabled={selections.length === 0}>
            Continue {Icons.arrowRight(16, "#fff")}
          </Button>
        </div>
      )}
    </div>
  );
}

function QuizInsightPage({ navigate }) {
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 400, textAlign: "center", animation: "scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
        <Card style={{ padding: 32, borderColor: T.accent + "30", textAlign: "center" }}>
          <div style={{ marginBottom: 20 }}>{Icons.sparkle(28, T.accent)}</div>
          <div style={{ fontFamily: T.font, fontSize: 13, color: T.accent, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>Early insight</div>
          <h3 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, marginBottom: 16, letterSpacing: "-0.02em" }}>
            You're a natural Problem Solver
          </h3>
          <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary, lineHeight: 1.6, marginBottom: 8 }}>
            People with your pattern thrive in roles that blend analytical thinking with creative problem-solving.
          </p>
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.accent, fontWeight: 500 }}>
            Top 12% of quiz takers
          </p>
        </Card>
        <div style={{ marginTop: 24 }}>
          <Button full onClick={() => navigate("quiz", { q: 3 })}>
            Keep going — 4 left {Icons.arrowRight(16, "#fff")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function QuizProcessingPage({ navigate }) {
  const [step, setStep] = useState(0);
  const steps = ["Analyzing your passions", "Matching your strengths", "Cross-referencing careers", "Finding your sweet spot"];
  useEffect(() => {
    const interval = setInterval(() => setStep(s => Math.min(s + 1, 3)), 1500);
    const timer = setTimeout(() => navigate("results"), 6500);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ marginBottom: 40, animation: "fadeIn 0.8s ease" }}>
        <IkigaiVenn size={180} animate />
      </div>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginBottom: 12, letterSpacing: "-0.01em" }}>
        Mapping your ikigai
      </h3>
      <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary, marginBottom: 32, height: 22, transition: "opacity 0.3s" }} key={step}>
        {steps[step]}...
      </p>
      <div style={{ width: 240 }}>
        <ProgressBar value={step + 1} max={4} />
      </div>
    </div>
  );
}

// --- RESULTS ---
function ResultsPage({ navigate }) {
  const u = MOCK.user;
  const [showShare, setShowShare] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  
  const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(""), 2500); };

  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, paddingBottom: 48 }}>
      <Toast message={toastMsg} visible={!!toastMsg} />
      
      {/* Hero */}
      <div style={{ padding: "32px 24px 0", textAlign: "center", animation: "fadeInUp 0.5s ease" }}>
        <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginBottom: 24, letterSpacing: "0.03em", textTransform: "uppercase" }}>Your ikigai profile</p>
        
        <Card style={{ padding: 32, maxWidth: 420, margin: "0 auto", borderColor: T.accent + "20" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 26, fontWeight: 700, color: T.text.primary, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: 24, textTransform: "uppercase" }}>
            {u.archetype.replace("The ", "")}
          </h2>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <IkigaiVenn size={160} />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, textAlign: "left" }}>
            {[
              { label: "Love", value: u.dimensions.love.join(" & "), color: T.ikigai.love },
              { label: "Strength", value: u.dimensions.skill.join(" & "), color: T.ikigai.skill },
              { label: "Mission", value: u.dimensions.need, color: T.ikigai.need },
              { label: "Livelihood", value: u.dimensions.paid.join(" & "), color: T.ikigai.paid },
            ].map((d, i) => (
              <div key={i}>
                <div style={{ fontFamily: T.font, fontSize: 11, color: d.color, fontWeight: 600, marginBottom: 3, letterSpacing: "0.04em", textTransform: "uppercase" }}>{d.label}</div>
                <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary, fontWeight: 450 }}>{d.value}</div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: 20, padding: "10px 0 0", borderTop: `1px solid ${T.border.subtle}` }}>
            <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>
              Only {u.rarityPercent}% of people share your profile
            </p>
          </div>
        </Card>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16, maxWidth: 420, margin: "16px auto 0" }}>
          <Button variant="secondary" small onClick={() => setShowShare(true)}>
            {Icons.share(16)} Share
          </Button>
          <Button variant="secondary" small onClick={() => showToast("Saved to device")}>
            {Icons.download(16)} Save
          </Button>
        </div>
      </div>

      {/* Superpowers */}
      <div style={{ padding: "40px 24px 0", maxWidth: 480, margin: "0 auto" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 20, fontWeight: 600, color: T.text.primary, marginBottom: 16, letterSpacing: "-0.01em" }}>
          Your superpowers
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {u.superpowers.map((sp, i) => (
            <Card key={i} style={{ animation: `fadeInUp 0.4s ease ${0.1 * i}s both` }}>
              <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 600, color: T.text.primary, marginBottom: 6 }}>{sp.name}</div>
              <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.55 }}>{sp.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Growth Edge */}
      <div style={{ padding: "32px 24px 0", maxWidth: 480, margin: "0 auto" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 20, fontWeight: 600, color: T.text.primary, marginBottom: 16, letterSpacing: "-0.01em" }}>
          Your growth edge
        </h3>
        <Card style={{ borderColor: T.green + "25", background: T.green + "08" }}>
          <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 600, color: T.green, marginBottom: 6 }}>{u.growthEdge.name}</div>
          <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.55 }}>{u.growthEdge.desc}</div>
        </Card>
      </div>

      {/* Career Matches */}
      <div style={{ padding: "32px 24px 0", maxWidth: 480, margin: "0 auto" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 20, fontWeight: 600, color: T.text.primary, marginBottom: 16, letterSpacing: "-0.01em" }}>
          Careers that fit your ikigai
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {MOCK.careers.map((c, i) => (
            <Card key={i} style={{ animation: `fadeInUp 0.4s ease ${0.1 * i}s both` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: T.font, fontSize: 16, fontWeight: 600, color: T.text.primary, marginBottom: 2 }}>{c.title}</div>
                  <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{c.industry}</div>
                </div>
                <MatchRing percent={c.match} size={44} />
              </div>
              <div style={{ display: "flex", gap: 16, marginBottom: 10, fontFamily: T.font, fontSize: 13, color: T.text.secondary }}>
                <span>${c.salaryMin}K – ${c.salaryMax}K</span>
                <span style={{ color: T.green }}>{c.demand}</span>
              </div>
              <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, lineHeight: 1.5 }}>{c.reason}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Direct CTA to onboarding — no signup wall */}
      <div style={{ padding: "40px 24px 0", maxWidth: 480, margin: "0 auto" }}>
        <Card style={{ padding: 28, borderColor: T.accent + "20", textAlign: "center" }}>
          <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 700, color: T.text.primary, marginBottom: 8, letterSpacing: "-0.02em" }}>
            Ready to land your dream role?
          </h3>
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginBottom: 20 }}>Let's build your career toolkit</p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 20, textAlign: "left" }}>
            {["AI-generated CV in seconds", "Jobs matched to your ikigai", "One-click apply", "AI interview coach"].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
                {Icons.check(16, T.green)}
                <span style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary }}>{f}</span>
              </div>
            ))}
          </div>

          <Button full onClick={() => navigate("onboarding")}>Let's go {Icons.arrowRight(16, "#fff")}</Button>
        </Card>
      </div>

      {/* Share Bottom Sheet */}
      {showShare && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 100, display: "flex", alignItems: "flex-end" }}
          onClick={() => setShowShare(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            width: "100%", background: T.bg.elevated, borderRadius: `${T.radius.xl}px ${T.radius.xl}px 0 0`,
            padding: "24px 24px 32px", animation: "slideUp 0.3s ease",
          }}>
            <div style={{ width: 32, height: 4, background: T.border.default, borderRadius: 2, margin: "0 auto 20px" }} />
            <h4 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary, marginBottom: 20 }}>Share your ikigai</h4>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              {["WhatsApp", "Instagram", "X", "Copy link", "Download"].map(s => (
                <button key={s} onClick={() => { showToast(`${s} — copied!`); setShowShare(false); }}
                  style={{ background: T.bg.card, border: `1px solid ${T.border.default}`, borderRadius: T.radius.lg, padding: "14px 8px", width: 72, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: T.font, fontSize: 11, color: T.text.secondary }}>{s}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- AUTH ---
function AuthPage({ navigate, mode }) {
  const isLogin = mode === "login";
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, display: "flex", flexDirection: "column", padding: "0 24px" }}>
      <header style={{ display: "flex", alignItems: "center", padding: "20px 0" }}>
        <button onClick={() => navigate("landing")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
      </header>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 400, margin: "0 auto", width: "100%", animation: "fadeIn 0.4s ease" }}>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: 28, fontWeight: 700, color: T.text.primary, marginBottom: 32, letterSpacing: "-0.02em" }}>
          {isLogin ? "Welcome back" : "Create your account"}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <input placeholder="Email" style={{ padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 15, outline: "none" }} />
          <input placeholder="Password" type="password" style={{ padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 15, outline: "none" }} />
          {!isLogin && <input placeholder="Confirm password" type="password" style={{ padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 15, outline: "none" }} />}
        </div>
        <Button full onClick={() => navigate(isLogin ? "dashboard" : "onboarding")} style={{ marginTop: 24 }}>
          {isLogin ? "Log in" : "Create account"}
        </Button>
        <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, textAlign: "center", marginTop: 20 }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={() => navigate(isLogin ? "signup" : "login")} style={{ color: T.accent, cursor: "pointer" }}>
            {isLogin ? "Sign up" : "Log in"}
          </span>
        </p>
      </div>
    </div>
  );
}

// --- ONBOARDING ---
function OnboardingPage({ navigate }) {
  const [step, setStep] = useState(0);
  const [uploadState, setUploadState] = useState("idle"); // idle, uploading, done

  const handleUpload = () => {
    setUploadState("uploading");
    setTimeout(() => setUploadState("done"), 1500);
  };

  const steps = [
    // Welcome
    <div key="welcome" style={{ textAlign: "center", animation: "fadeIn 0.4s ease" }}>
      <h2 style={{ fontFamily: T.fontDisplay, fontSize: 28, fontWeight: 700, color: T.text.primary, marginBottom: 12, letterSpacing: "-0.02em" }}>
        Welcome, Nico
      </h2>
      <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary, marginBottom: 32, lineHeight: 1.5 }}>
        Let's build your career toolkit. This takes about 2 minutes.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: "left", marginBottom: 32 }}>
        {["Your profile", "AI-generated CV", "Matched job feed"].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", background: T.bg.card, borderRadius: T.radius.md }}>
            <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, width: 20 }}>{i + 1}</span>
            <span style={{ fontFamily: T.font, fontSize: 15, color: T.text.primary }}>{s}</span>
          </div>
        ))}
      </div>
      <Button full onClick={() => setStep(1)}>Let's go {Icons.arrowRight(16, "#fff")}</Button>
    </div>,
    
    // Resume Upload
    <div key="upload" style={{ animation: "slideInLeft 0.3s ease" }}>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginBottom: 8, letterSpacing: "-0.01em" }}>Speed things up?</h3>
      <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginBottom: 24 }}>Upload your resume and we'll auto-fill your profile.</p>
      
      <div onClick={handleUpload} style={{
        border: `2px dashed ${uploadState === "done" ? T.green : T.border.default}`,
        borderRadius: T.radius.lg, padding: "40px 24px", textAlign: "center", cursor: "pointer",
        background: uploadState === "done" ? T.green + "08" : T.bg.input, transition: "all 0.2s",
      }}>
        {uploadState === "idle" && <>
          {Icons.upload(32, T.text.muted)}
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginTop: 12 }}>Drop your resume here or tap to browse</p>
          <p style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, marginTop: 4 }}>PDF, DOCX, or TXT — Max 5MB</p>
        </>}
        {uploadState === "uploading" && <>
          <div style={{ width: 32, height: 32, border: `2px solid ${T.accent}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} />
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginTop: 12 }}>Parsing your resume...</p>
        </>}
        {uploadState === "done" && <>
          {Icons.check(32, T.green)}
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.green, marginTop: 12, fontWeight: 500 }}>resume_nico.pdf</p>
          <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginTop: 4 }}>Found: 1 job, 1 degree, 6 skills</p>
        </>}
      </div>
      
      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
        <div style={{ flex: 1, height: 1, background: T.border.default }} />
        <span style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted }}>or</span>
        <div style={{ flex: 1, height: 1, background: T.border.default }} />
      </div>
      
      <input placeholder="linkedin.com/in/..." style={{ width: "100%", padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none", marginBottom: 20 }} />
      
      <Button full onClick={() => setStep(2)}>Continue {Icons.arrowRight(16, "#fff")}</Button>
      <button onClick={() => setStep(2)} style={{ display: "block", width: "100%", textAlign: "center", background: "none", border: "none", color: T.text.muted, fontFamily: T.font, fontSize: 13, cursor: "pointer", marginTop: 12 }}>
        Skip — I'll fill it in myself
      </button>
    </div>,

    // Education
    <div key="education" style={{ animation: "slideInLeft 0.3s ease" }}>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginBottom: 24, letterSpacing: "-0.01em" }}>Your education</h3>
      {[{ label: "School / University", value: "University of the Philippines" }, { label: "Degree / Program", value: "BS Computer Science" }, { label: "Graduation Year", value: "2025" }].map((f, i) => (
        <div key={i} style={{ marginBottom: 16 }}>
          <label style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, display: "block", marginBottom: 6 }}>{f.label}</label>
          <input defaultValue={f.value} style={{ width: "100%", padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 15, outline: "none" }} />
        </div>
      ))}
      <Button full onClick={() => setStep(3)} style={{ marginTop: 8 }}>Continue {Icons.arrowRight(16, "#fff")}</Button>
    </div>,

    // Experience
    <div key="experience" style={{ animation: "slideInLeft 0.3s ease" }}>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginBottom: 8, letterSpacing: "-0.01em" }}>Your experience</h3>
      <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 24 }}>Jobs, internships, projects — anything counts</p>
      <Card>
        {[{ label: "Role / Title", value: "Marketing Intern" }, { label: "Company", value: "Startup XYZ" }, { label: "Duration", value: "Jun 2024 – Sep 2024" }].map((f, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, display: "block", marginBottom: 6 }}>{f.label}</label>
            <input defaultValue={f.value} style={{ width: "100%", padding: "12px 14px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.sm, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none" }} />
          </div>
        ))}
        <div>
          <label style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, display: "block", marginBottom: 6 }}>What did you do?</label>
          <textarea defaultValue="Managed social media, grew following by 200%" rows={2} style={{ width: "100%", padding: "12px 14px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.sm, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none", resize: "none" }} />
        </div>
      </Card>
      <Button full onClick={() => setStep(4)} style={{ marginTop: 20 }}>Continue {Icons.arrowRight(16, "#fff")}</Button>
    </div>,

    // Skills
    <div key="skills" style={{ animation: "slideInLeft 0.3s ease" }}>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginBottom: 8, letterSpacing: "-0.01em" }}>Almost there</h3>
      <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 20 }}>We suggested some skills based on your ikigai</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
        {["Python", "Marketing", "Research", "Writing", "Data Analysis", "Strategy"].map((s, i) => (
          <Chip key={s} label={s} selected={i < 5} onClick={() => {}} />
        ))}
      </div>
      <input placeholder="Type to add a skill..." style={{ width: "100%", padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none", marginBottom: 24 }} />
      
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary, marginBottom: 12, display: "block" }}>Where are you looking for work?</label>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: T.bg.card, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md }}>
          <span style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary }}>Open to remote</span>
          <div style={{ width: 40, height: 22, borderRadius: 11, background: T.accent, padding: 2, cursor: "pointer" }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#fff", marginLeft: 18, transition: "margin-left 0.2s" }} />
          </div>
        </div>
      </div>
      
      <Button full onClick={() => setStep(5)}>Build my CV {Icons.arrowRight(16, "#fff")}</Button>
    </div>,

    // CV Generating
    <div key="generating" style={{ textAlign: "center", animation: "fadeIn 0.4s ease", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400 }}>
      {Icons.file(40, T.accent)}
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, marginTop: 24, marginBottom: 8, letterSpacing: "-0.01em" }}>Building your CV</h3>
      <CVGenerating navigate={navigate} />
    </div>,
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, padding: "0 24px" }}>
      {step > 0 && step < 5 && (
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <button onClick={() => setStep(Math.max(0, step - 1))} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Step {step} of 4</span>
        </header>
      )}
      {step > 0 && step < 5 && <ProgressBar value={step} max={4} />}
      <div style={{ maxWidth: 480, margin: step === 0 ? "0 auto" : "24px auto 0", paddingTop: step === 0 ? 80 : 0, paddingBottom: 48 }}>
        {steps[step]}
      </div>
    </div>
  );
}

function CVGenerating({ navigate }) {
  const [genStep, setGenStep] = useState(0);
  const msgs = ["Writing your professional summary", "Optimizing for ATS systems", "Polishing your experience", "Done"];
  useEffect(() => {
    const interval = setInterval(() => setGenStep(s => Math.min(s + 1, 3)), 1000);
    const timer = setTimeout(() => navigate("dashboard"), 4500);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, []);
  return (
    <>
      <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginBottom: 24, height: 20 }} key={genStep}>{msgs[genStep]}...</p>
      <div style={{ width: 200 }}><ProgressBar value={genStep + 1} max={4} /></div>
    </>
  );
}

// --- APP SHELL ---
function AppShell({ children, activeTab, navigate }) {
  const tabs = [
    { id: "dashboard", label: "Home", icon: Icons.home },
    { id: "jobs", label: "Jobs", icon: Icons.briefcase },
    { id: "cv", label: "CV", icon: Icons.file },
    { id: "prep", label: "Prep", icon: Icons.mic },
    { id: "profile", label: "Me", icon: Icons.user },
  ];
  return (
    <div style={{ minHeight: "100vh", background: T.bg.base, paddingBottom: 72 }}>
      {children}
      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0, height: 64, background: T.bg.raised,
        borderTop: `1px solid ${T.border.subtle}`, display: "flex", alignItems: "center", justifyContent: "space-around",
        zIndex: 50, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => navigate(t.id)}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", padding: "8px 12px" }}>
            {t.icon(20, activeTab === t.id ? T.accent : T.text.muted)}
            <span style={{ fontFamily: T.font, fontSize: 11, color: activeTab === t.id ? T.accent : T.text.muted, fontWeight: activeTab === t.id ? 600 : 400 }}>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// --- DASHBOARD ---
function DashboardPage({ navigate }) {
  const u = MOCK.user;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <AppShell activeTab="dashboard" navigate={navigate}>
      <div style={{ padding: "24px 24px 0", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 600, color: T.text.primary, marginBottom: 24, letterSpacing: "-0.02em" }}>
          {greeting}, {u.name.split(" ")[0]}
        </h2>

        {/* Ikigai Summary */}
        <Card hover onClick={() => navigate("profile")} style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <IkigaiVenn size={56} mini />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>{u.archetype.replace("The ", "")}</div>
              <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary }}>92% match: Product Manager</div>
            </div>
            {Icons.chevronRight(16, T.text.muted)}
          </div>
        </Card>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
          {[{ n: 12, l: "Jobs matched" }, { n: 3, l: "Applied" }, { n: 1, l: "Interview" }].map((s, i) => (
            <Card key={i} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, marginBottom: 2 }}>{s.n}</div>
              <div style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted }}>{s.l}</div>
            </Card>
          ))}
        </div>

        {/* CV Card */}
        <Card hover onClick={() => navigate("cv")} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {Icons.file(20, T.accent)}
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>Nico_Reyes_CV.pdf</div>
              <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>ATS Score: {MOCK.cv.atsScore}/100 · Updated today</div>
            </div>
            {Icons.chevronRight(16, T.text.muted)}
          </div>
        </Card>

        {/* Top Jobs */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <h3 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary }}>Top matches</h3>
          <button onClick={() => navigate("jobs")} style={{ background: "none", border: "none", color: T.accent, fontFamily: T.font, fontSize: 13, cursor: "pointer", fontWeight: 500 }}>See all</button>
        </div>
        {MOCK.jobs.slice(0, 2).map(j => (
          <Card key={j.id} hover onClick={() => navigate("job-detail", { id: j.id })} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>{j.title}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{j.company} · {j.location}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginTop: 2 }}>{j.salary}</div>
              </div>
              <MatchRing percent={j.match} size={40} strokeWidth={2.5} />
            </div>
          </Card>
        ))}

        {/* Upcoming Interview */}
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary, marginTop: 24, marginBottom: 12 }}>Upcoming</h3>
        <Card hover onClick={() => navigate("prep")} style={{ borderLeft: `3px solid ${T.green}` }}>
          <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary, marginBottom: 4 }}>Interview: EdTech Co</div>
          <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginBottom: 10 }}>Apr 3, 2:00 PM</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <ProgressBar value={60} max={100} color={T.green} />
            <span style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, whiteSpace: "nowrap" }}>60% ready</span>
          </div>
        </Card>

        {/* Coach Teaser */}
        <Card hover onClick={() => navigate("coach")} style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "start", gap: 12 }}>
            {Icons.chat(20, T.accent)}
            <div>
              <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.5 }}>
                Based on your ikigai, I'd recommend focusing on Product Manager roles in EdTech. Want me to explain?
              </p>
              <span style={{ fontFamily: T.font, fontSize: 13, color: T.accent, fontWeight: 500, marginTop: 8, display: "inline-block" }}>Chat with coach</span>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

// --- CV ---
function CVPage({ navigate }) {
  const [editing, setEditing] = useState(false);
  const cv = MOCK.cv;
  
  if (editing) {
    return (
      <AppShell activeTab="cv" navigate={navigate}>
        <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto" }}>
          <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
            <button onClick={() => setEditing(false)} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
            <span style={{ fontFamily: T.fontDisplay, fontSize: 17, fontWeight: 600, color: T.text.primary }}>Editing CV</span>
            <div style={{ width: 20 }} />
          </header>
          
          {[
            { title: "Summary", content: cv.summary, aiRewrite: true },
            { title: "Education", content: `${cv.education[0].degree}\n${cv.education[0].school}, ${cv.education[0].year}` },
            { title: "Experience", content: `${cv.experience[0].title} — ${cv.experience[0].company}\n${cv.experience[0].bullets.join("\n")}`, aiRewrite: true },
          ].map((section, i) => (
            <Card key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontFamily: T.font, fontSize: 12, fontWeight: 600, color: T.text.muted, letterSpacing: "0.05em", textTransform: "uppercase" }}>{section.title}</span>
                {section.aiRewrite && (
                  <button style={{ display: "flex", alignItems: "center", gap: 4, background: T.accentMuted, border: "none", borderRadius: T.radius.full, padding: "4px 10px", cursor: "pointer" }}>
                    {Icons.sparkle(12, T.accent)}
                    <span style={{ fontFamily: T.font, fontSize: 11, color: T.accent, fontWeight: 500 }}>Rewrite</span>
                  </button>
                )}
              </div>
              <textarea defaultValue={section.content} rows={4} style={{ width: "100%", padding: "12px 14px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.sm, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none", resize: "vertical", lineHeight: 1.5 }} />
            </Card>
          ))}
          
          <Card style={{ marginBottom: 12 }}>
            <span style={{ fontFamily: T.font, fontSize: 12, fontWeight: 600, color: T.text.muted, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 10 }}>Skills</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {cv.skills.map(s => (
                <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 12px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.full, fontFamily: T.font, fontSize: 13, color: T.text.primary }}>
                  {s} <span style={{ cursor: "pointer", color: T.text.muted, marginLeft: 2 }}>{Icons.x(12)}</span>
                </span>
              ))}
            </div>
          </Card>
          
          <Button full onClick={() => setEditing(false)} style={{ marginTop: 8 }}>Save changes</Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell activeTab="cv" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, letterSpacing: "-0.01em" }}>My CV</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <Button small variant="secondary" onClick={() => setEditing(true)}>{Icons.edit(14)} Edit</Button>
            <Button small variant="secondary">{Icons.download(14)}</Button>
          </div>
        </header>

        {/* CV Preview */}
        <div style={{ background: "#ffffff", borderRadius: T.radius.lg, padding: "28px 24px", color: "#1a1a1a", marginBottom: 16 }}>
          <h3 style={{ fontFamily: T.font, fontSize: 22, fontWeight: 700, color: "#111", marginBottom: 2 }}>NICO REYES</h3>
          <p style={{ fontFamily: T.font, fontSize: 13, color: "#666", marginBottom: 16 }}>{cv.headline}</p>
          
          <div style={{ borderTop: "1px solid #e0e0e0", paddingTop: 14, marginBottom: 14 }}>
            <h4 style={{ fontFamily: T.font, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Summary</h4>
            <p style={{ fontFamily: T.font, fontSize: 13, color: "#333", lineHeight: 1.55 }}>{cv.summary}</p>
          </div>
          
          <div style={{ borderTop: "1px solid #e0e0e0", paddingTop: 14, marginBottom: 14 }}>
            <h4 style={{ fontFamily: T.font, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Education</h4>
            <p style={{ fontFamily: T.font, fontSize: 13, color: "#333", fontWeight: 500 }}>{cv.education[0].degree}</p>
            <p style={{ fontFamily: T.font, fontSize: 12, color: "#666" }}>{cv.education[0].school}, {cv.education[0].year}</p>
          </div>
          
          <div style={{ borderTop: "1px solid #e0e0e0", paddingTop: 14, marginBottom: 14 }}>
            <h4 style={{ fontFamily: T.font, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Experience</h4>
            <p style={{ fontFamily: T.font, fontSize: 13, color: "#333", fontWeight: 500 }}>{cv.experience[0].title}</p>
            <p style={{ fontFamily: T.font, fontSize: 12, color: "#666", marginBottom: 6 }}>{cv.experience[0].company} · {cv.experience[0].duration}</p>
            {cv.experience[0].bullets.map((b, i) => (
              <p key={i} style={{ fontFamily: T.font, fontSize: 12, color: "#555", lineHeight: 1.5, paddingLeft: 12, position: "relative" }}>
                <span style={{ position: "absolute", left: 0 }}>·</span> {b}
              </p>
            ))}
          </div>
          
          <div style={{ borderTop: "1px solid #e0e0e0", paddingTop: 14 }}>
            <h4 style={{ fontFamily: T.font, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Skills</h4>
            <p style={{ fontFamily: T.font, fontSize: 12, color: "#555" }}>{cv.skills.join(" · ")}</p>
          </div>
        </div>

        <Card style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>ATS Compatibility</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ProgressBar value={cv.atsScore} max={100} color={T.green} />
            <span style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.green, minWidth: 36 }}>{cv.atsScore}%</span>
          </div>
        </Card>

        <Button full variant="secondary" style={{ marginTop: 12 }} onClick={() => navigate("job-detail", { id: "1" })}>
          {Icons.target(16)} Tailor to a job
        </Button>
      </div>
    </AppShell>
  );
}

// --- JOBS ---
function JobsPage({ navigate }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  
  return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <header style={{ padding: "20px 0" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, letterSpacing: "-0.01em", marginBottom: 16 }}>Jobs for you</h2>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
            <button onClick={() => navigate("applications")} style={{ background: "none", border: "none", color: T.accent, fontFamily: T.font, fontSize: 13, cursor: "pointer", fontWeight: 500 }}>My applications</button>
          </div>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}>{Icons.search(16, T.text.muted)}</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles, companies..."
              style={{ width: "100%", padding: "12px 14px 12px 40px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none" }} />
          </div>
        </header>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
          {[{ id: "all", label: "All" }, { id: "remote", label: "Remote" }, { id: "local", label: "Local" }].map(f => (
            <Chip key={f.id} label={f.label} selected={filter === f.id} onClick={() => setFilter(f.id)} />
          ))}
        </div>

        <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginBottom: 16 }}>
          {MOCK.jobs.length} jobs matched to your ikigai
        </p>

        {MOCK.jobs.map(j => (
          <Card key={j.id} hover onClick={() => navigate("job-detail", { id: j.id })} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.font, fontSize: 16, fontWeight: 600, color: T.text.primary, marginBottom: 3 }}>{j.title}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{j.company}</div>
              </div>
              <MatchRing percent={j.match} size={44} />
            </div>
            <div style={{ display: "flex", gap: 12, marginBottom: 10, fontFamily: T.font, fontSize: 13, color: T.text.secondary }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>{Icons.mapPin(12, T.text.muted)} {j.location}</span>
              <span>{j.salary}</span>
              <span style={{ color: T.text.muted }}>{j.posted}</span>
            </div>
            <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, lineHeight: 1.45, marginBottom: 12 }}>{j.reason}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <Button small onClick={(e) => { e.stopPropagation(); }}>Quick apply</Button>
              <Button small variant="secondary" onClick={(e) => { e.stopPropagation(); }}>{Icons.bookmark(14)}</Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

function JobDetailPage({ navigate, params }) {
  const job = MOCK.jobs.find(j => j.id === (params?.id || "1")) || MOCK.jobs[0];
  const [state, setState] = useState("detail");

  useEffect(() => { if (state === "applying") { const t = setTimeout(() => setState("applied"), 2000); return () => clearTimeout(t); } }, [state]);

  if (state === "applied") return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", padding: 24, textAlign: "center", animation: "scaleIn 0.4s ease" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.green + "18", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>{Icons.check(32, T.green)}</div>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, marginBottom: 8 }}>Application sent</h3>
        <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary, marginBottom: 32 }}>Applied to {job.title} at {job.company}</p>
        <Card hover onClick={() => navigate("prep")} style={{ maxWidth: 320, width: "100%", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{Icons.target(20, T.accent)}<div><div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>Prep for this interview</div><div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Get a head start</div></div></div>
        </Card>
        <Card hover onClick={() => navigate("coach")} style={{ maxWidth: 320, width: "100%", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{Icons.chat(20, T.accent)}<div><div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>Ask career coach</div><div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Salary tips</div></div></div>
        </Card>
        <button onClick={() => navigate("applications")} style={{ background: "none", border: "none", color: T.accent, fontFamily: T.font, fontSize: 14, cursor: "pointer" }}>View all applications</button>
      </div>
    </AppShell>
  );

  if (state === "applying") return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", padding: 24 }}>
        <div style={{ width: 48, height: 48, border: `3px solid ${T.accent}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", marginBottom: 24 }} />
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 20, fontWeight: 600, color: T.text.primary, marginBottom: 8 }}>Submitting application</h3>
        <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary }}>Sending tailored CV and cover letter...</p>
      </div>
    </AppShell>
  );

  if (state === "review") return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "slideInLeft 0.3s ease" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <button onClick={() => setState("detail")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <span style={{ fontFamily: T.fontDisplay, fontSize: 16, fontWeight: 600, color: T.text.primary }}>Review application</span>
          <div style={{ width: 20 }} />
        </header>
        <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginBottom: 20 }}>Applying for <strong style={{ color: T.text.primary }}>{job.title}</strong> at {job.company}</p>
        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.file(16, T.accent)}<span style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.text.primary }}>Tailored CV</span></div>
          <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, lineHeight: 1.5 }}>Summary and skills reordered to highlight strategic thinking and EdTech experience.</p>
        </Card>
        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.edit(16, T.accent)}<span style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.text.primary }}>Cover letter</span></div>
          <div style={{ background: T.bg.input, borderRadius: T.radius.sm, padding: "14px 16px", border: `1px solid ${T.border.subtle}` }}>
            <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.secondary, lineHeight: 1.6 }}>Dear Hiring Team, I'm excited to apply for the {job.title} position at {job.company}. As a Compassionate Strategist with a passion for education access, my strategic thinking and empathy align with your mission. In my recent role, I grew social media following by 200% and drove 50K+ monthly impressions...</p>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 4, background: T.accentMuted, border: "none", borderRadius: T.radius.full, padding: "6px 12px", cursor: "pointer" }}>{Icons.sparkle(12, T.accent)}<span style={{ fontFamily: T.font, fontSize: 12, color: T.accent, fontWeight: 500 }}>Regenerate</span></button>
          </div>
        </Card>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>{Icons.chat(16, T.accent)}<span style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.text.primary }}>Application questions</span></div>
          {[{q:"Why this role?",a:"My Ikigai as a Compassionate Strategist aligns perfectly. I'm passionate about education access and bring strategic thinking to product decisions."},{q:"Salary expectation?",a:"$85K-$100K based on market data."}].map((qa,i)=><div key={i} style={{marginBottom:i===0?14:0}}><p style={{fontFamily:T.font,fontSize:13,color:T.text.primary,fontWeight:500,marginBottom:6}}>{qa.q}</p><div style={{background:T.bg.input,borderRadius:T.radius.sm,padding:"10px 14px",border:`1px solid ${T.border.subtle}`}}><p style={{fontFamily:T.font,fontSize:13,color:T.text.secondary,lineHeight:1.5}}>{qa.a}</p></div></div>)}
        </Card>
        <Button full onClick={() => setState("applying")}>Submit application {Icons.arrowRight(16, "#fff")}</Button>
        <Button full variant="ghost" onClick={() => setState("detail")} style={{ marginTop: 8 }}>Go back</Button>
      </div>
    </AppShell>
  );

  return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.3s ease" }}>
        <header style={{ display: "flex", alignItems: "center", padding: "20px 0" }}>
          <button onClick={() => navigate("jobs")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
        </header>
        <div style={{ marginBottom: 20 }}>
          <div style={{ width: 48, height: 48, borderRadius: T.radius.md, background: job.color + "20", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{Icons.briefcase(20, job.color)}</div>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, letterSpacing: "-0.02em", marginBottom: 4 }}>{job.title}</h2>
          <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary }}>{job.company}</p>
          <div style={{ display: "flex", gap: 16, marginTop: 10, fontFamily: T.font, fontSize: 13, color: T.text.muted }}><span style={{ display: "flex", alignItems: "center", gap: 4 }}>{Icons.mapPin(12)} {job.location}</span><span>{job.salary}</span><span>{job.posted}</span></div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: T.accentMuted, borderRadius: T.radius.md, marginBottom: 24 }}>
          <MatchRing percent={job.match} size={40} strokeWidth={2.5} /><span style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary, fontWeight: 500 }}>{job.match}% Ikigai Match</span>
        </div>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 17, fontWeight: 600, color: T.text.primary, marginBottom: 12 }}>Why you're a fit</h3>
        <Card style={{ marginBottom: 24 }}>
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.55, marginBottom: 12 }}>Your Compassionate Strategist profile aligns strongly:</p>
          {["Strategic thinking \u2192 Product vision & roadmap","Communication \u2192 Stakeholder alignment","Education passion \u2192 Domain expertise"].map((r,i)=><div key={i} style={{display:"flex",alignItems:"start",gap:8,marginBottom:6}}>{Icons.check(14,T.green)}<span style={{fontFamily:T.font,fontSize:13,color:T.text.secondary}}>{r}</span></div>)}
        </Card>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 17, fontWeight: 600, color: T.text.primary, marginBottom: 12 }}>About the role</h3>
        <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.6, marginBottom: 16 }}>{job.desc || "We're looking for a " + job.title + " to join our team."}</p>
        {job.reqs && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <div><h4 style={{ fontFamily: T.font, fontSize: 12, fontWeight: 600, color: T.text.muted, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>Requirements</h4>{job.reqs.map((r,i)=><p key={i} style={{fontFamily:T.font,fontSize:13,color:T.text.secondary,marginBottom:4,paddingLeft:10,position:"relative"}}><span style={{position:"absolute",left:0,color:T.text.muted}}>\u00b7</span>{r}</p>)}</div>
          <div><h4 style={{ fontFamily: T.font, fontSize: 12, fontWeight: 600, color: T.text.muted, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>Benefits</h4>{job.perks.map((b,i)=><p key={i} style={{fontFamily:T.font,fontSize:13,color:T.text.secondary,marginBottom:4,paddingLeft:10,position:"relative"}}><span style={{position:"absolute",left:0,color:T.green}}>\u00b7</span>{b}</p>)}</div>
        </div>}
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: 17, fontWeight: 600, color: T.text.primary, marginBottom: 12 }}>Your tailored application</h3>
        {[{icon:Icons.file,l:"Tailored CV",s:"Summary & skills rewritten"},{icon:Icons.edit,l:"Cover letter",s:"AI-generated, personalized"},{icon:Icons.chat,l:"Application answers",s:"Pre-filled from profile"}].map((item,i)=><Card key={i} hover onClick={()=>setState("review")} style={{marginBottom:8,display:"flex",alignItems:"center",gap:14}}>{item.icon(18,T.accent)}<div style={{flex:1}}><div style={{fontFamily:T.font,fontSize:14,fontWeight:500,color:T.text.primary}}>{item.l}</div><div style={{fontFamily:T.font,fontSize:12,color:T.text.muted}}>{item.s}</div></div>{Icons.chevronRight(14,T.text.muted)}</Card>)}
        <div style={{ marginTop: 20, paddingBottom: 24 }}>
          <Button full onClick={() => setState("review")}>Review & apply {Icons.arrowRight(16, "#fff")}</Button>
          <Button full variant="secondary" style={{ marginTop: 8 }}>{Icons.bookmark(16)} Save for later</Button>
        </div>
      </div>
    </AppShell>
  );
}

function ApplicationsPage({ navigate }) {
  const [activeTab, setActiveTab] = useState("all");
  const statuses = ["all", "active", "interviewing", "offered"];
  const apps = MOCK.applications.map(a => ({ ...a, job: MOCK.jobs.find(j => j.id === a.jobId) }));
  const filtered = activeTab === "all" ? apps : apps.filter(a => a.status === activeTab || (activeTab === "active" && ["applied", "interviewing"].includes(a.status)));
  const stepLabels = ["Applied", "Reviewed", "Interview", "Offer"];

  return (
    <AppShell activeTab="jobs" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.3s ease" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <button onClick={() => navigate("jobs")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary }}>My Applications</h2>
          <div style={{ width: 20 }} />
        </header>

        <TabBar tabs={statuses.map(s => ({ id: s, label: s === "all" ? `All (${apps.length})` : s.charAt(0).toUpperCase() + s.slice(1) }))} active={activeTab} onSelect={setActiveTab} />

        {filtered.map((a, i) => (
          <Card key={i} hover style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 10 }}>
              <div>
                <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary, marginBottom: 2 }}>{a.job?.title}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{a.job?.company}</div>
              </div>
              <Badge status={a.status} />
            </div>
            <div style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, marginBottom: 10 }}>Applied: {a.appliedDate}</div>
            {a.interviewDate && <div style={{ fontFamily: T.font, fontSize: 13, color: T.green, marginBottom: 10 }}>Interview: {a.interviewDate}</div>}
            {a.offerSalary && <div style={{ fontFamily: T.font, fontSize: 13, color: T.accent, marginBottom: 10 }}>{a.offerSalary}</div>}
            
            {/* Timeline */}
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              {a.steps.map((done, si) => (
                <div key={si} style={{ display: "flex", alignItems: "center", flex: si < 3 ? 1 : 0 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: done ? (a.status === "rejected" && si === a.steps.filter(Boolean).length - 1 ? T.red : T.accent) : T.border.default,
                  }} />
                  {si < 3 && <div style={{ flex: 1, height: 2, background: done && a.steps[si + 1] ? T.accent : T.border.default }} />}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              {stepLabels.map((l, si) => (
                <span key={si} style={{ fontFamily: T.font, fontSize: 10, color: a.steps[si] ? T.text.secondary : T.text.muted }}>{l}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

// --- INTERVIEW PREP ---
function PrepPage({ navigate }) {
  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <header style={{ padding: "20px 0" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, letterSpacing: "-0.01em" }}>Interview Prep</h2>
        </header>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Upcoming</h3>
        <Card style={{ marginBottom: 24, borderLeft: `3px solid ${T.green}` }}>
          <div style={{ fontFamily: T.font, fontSize: 16, fontWeight: 600, color: T.text.primary, marginBottom: 4 }}>Product Manager</div>
          <div style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, marginBottom: 2 }}>EdTech Co</div>
          <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginBottom: 14 }}>Apr 3, 2:00 PM · in 4 days</div>
          
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ flex: 1 }}><ProgressBar value={60} max={100} color={T.green} /></div>
            <span style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted }}>60%</span>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[{ done: true, label: "Company research" }, { done: true, label: "Role analysis" }, { done: false, label: "Mock interview" }, { done: false, label: "Final review" }].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {item.done ? Icons.check(14, T.green) : <div style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${T.border.default}` }} />}
                <span style={{ fontFamily: T.font, fontSize: 13, color: item.done ? T.text.secondary : T.text.muted }}>{item.label}</span>
              </div>
            ))}
          </div>
          
          <Button full onClick={() => navigate("prep-session")} style={{ marginTop: 16 }}>Continue prep {Icons.arrowRight(16, "#fff")}</Button>
        </Card>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Practice anytime</h3>
        <Card hover onClick={() => navigate("mock-interview")} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {Icons.target(20, T.accent)}
            <div>
              <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>General Mock Interview</div>
              <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Practice with AI feedback</div>
            </div>
          </div>
        </Card>
        <Card hover onClick={() => navigate("coach")} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {Icons.chat(20, T.accent)}
            <div>
              <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>Ask Career Coach</div>
              <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Get advice on anything career-related</div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function PrepSessionPage({ navigate }) {
  const questions = [
    { q: "Tell me about yourself and why you're interested in this role.", hint: "Reference your ikigai — education passion + strategic thinking" },
    { q: "Why EdTech specifically?", hint: "Connect your ikigai mission to their company mission" },
    { q: "How would you prioritize features for a product roadmap?", hint: "Show strategic framework — impact vs effort, user research" },
    { q: "Describe a time you disagreed with a teammate.", hint: "Show communication superpower + empathy" },
  ];

  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.3s ease" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <button onClick={() => navigate("prep")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 16, fontWeight: 600, color: T.text.primary }}>Product Manager Prep</div>
            <div style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted }}>EdTech Co</div>
          </div>
          <div style={{ width: 20 }} />
        </header>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Company intel</h3>
        <Card style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 600, color: T.text.primary, marginBottom: 8 }}>EdTech Co</div>
          <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, lineHeight: 1.6 }}>
            Founded 2019 · Series B · 120 employees<br />
            Mission: Democratize learning<br /><br />
            Recent: Raised $25M, launched in 3 new markets
          </div>
        </Card>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Likely questions</h3>
        {questions.map((q, i) => (
          <Card key={i} hover style={{ marginBottom: 8 }}>
            <div style={{ fontFamily: T.font, fontSize: 14, fontWeight: 500, color: T.text.primary, marginBottom: 6 }}>{q.q}</div>
            <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, marginBottom: 10 }}>{q.hint}</div>
            <button style={{ background: "none", border: "none", color: T.accent, fontFamily: T.font, fontSize: 13, cursor: "pointer", fontWeight: 500, padding: 0 }}>Practice this</button>
          </Card>
        ))}

        <Button full onClick={() => navigate("mock-interview")} style={{ marginTop: 16 }}>
          Start mock interview {Icons.arrowRight(16, "#fff")}
        </Button>
      </div>
    </AppShell>
  );
}

function MockInterviewPage({ navigate }) {
  const [qi, setQi] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(false);
  const [scores, setScores] = useState([]);
  const questions = ["Tell me about yourself and why you're interested in this Product Manager role.", "Describe a time you made a decision with incomplete data.", "Why EdTech specifically?", "How would you prioritize features for a product roadmap?"];
  const hints = ["Reference your ikigai — education passion + strategic thinking", "Use STAR method — show analytical + empathetic approach", "Connect your ikigai mission to their company mission", "Show strategic framework — impact vs effort"];
  const fbs = [
    { str: "Great connection between your background and the role.", imp: "Be more specific — mention a metric or outcome.", sc: 8 },
    { str: "Good structured approach. Analytical thinking came through.", imp: "Incorporate more emotional intelligence — how did the decision affect people?", sc: 7 },
    { str: "Authentic motivation. Your ikigai connection is compelling.", imp: "Add a specific example of EdTech impacting you personally.", sc: 9 },
    { str: "Solid framework-based approach. Strong product thinking.", imp: "Mention stakeholder alignment — how would you get buy-in?", sc: 8 },
  ];

  const submit = () => { setFeedback(true); setScores([...scores, fbs[qi].sc]); };
  const next = () => { if (qi < 3) { setQi(qi + 1); setAnswer(""); setFeedback(false); } else navigate("mock-results", { scores: [...scores] }); };

  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 72px)" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <button onClick={() => navigate("prep")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary, fontFamily: T.font, fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>{Icons.x(18)} End</button>
          <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>Question {qi + 1} of 4</span>
        </header>
        <ProgressBar value={qi + 1} max={4} color={T.green} />
        <div style={{ flex: 1, paddingTop: 20 }}>
          <Card style={{ marginBottom: 16, borderColor: T.accent + "20" }}>
            <div style={{ fontFamily: T.font, fontSize: 12, color: T.accent, fontWeight: 500, marginBottom: 8 }}>Interviewer</div>
            <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.primary, lineHeight: 1.55 }}>{questions[qi]}</p>
          </Card>
          {!feedback && <>
            <Card style={{ marginBottom: 16, background: T.amber + "08", borderColor: T.amber + "20" }}>
              <div style={{ display: "flex", alignItems: "start", gap: 8 }}>{Icons.zap(14, T.amber)}<p style={{ fontFamily: T.font, fontSize: 13, color: T.text.secondary }}>{hints[qi]}</p></div>
            </Card>
            <textarea value={answer} onChange={e => setAnswer(e.target.value)} rows={5} placeholder="Type your answer..." style={{ width: "100%", padding: "14px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none", resize: "none", lineHeight: 1.5 }} />
            <Button full onClick={submit} disabled={!answer.trim()} style={{ marginTop: 12 }}>Submit answer {Icons.send(14, "#fff")}</Button>
          </>}
          {feedback && <Card style={{ animation: "scaleIn 0.3s ease", borderColor: T.green + "25" }}>
            <div style={{ fontFamily: T.font, fontSize: 13, color: T.green, fontWeight: 600, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.04em" }}>Feedback</div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontFamily: T.font, fontSize: 12, color: T.green, fontWeight: 500, marginBottom: 4 }}>Strength</div>
              <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.5 }}>{fbs[qi].str}</p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: T.font, fontSize: 12, color: T.amber, fontWeight: 500, marginBottom: 4 }}>Improve</div>
              <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.5 }}>{fbs[qi].imp}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1 }}><ProgressBar value={fbs[qi].sc} max={10} color={T.green} /></div>
              <span style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.green }}>{fbs[qi].sc}/10</span>
            </div>
            <Button full onClick={next}>{qi < 3 ? "Next question" : "See results"} {Icons.arrowRight(14, "#fff")}</Button>
          </Card>}
        </div>
      </div>
    </AppShell>
  );
}

function MockResultsPage({ navigate, params }) {
  const avg = params?.scores?.length ? Math.round(params.scores.reduce((a, b) => a + b, 0) / params.scores.length * 10) / 10 : 8;
  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "scaleIn 0.5s ease", textAlign: "center", paddingTop: 40 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.green + "18", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>{Icons.check(28, T.green)}</div>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, color: T.text.primary, marginBottom: 4 }}>Mock complete</h2>
        <p style={{ fontFamily: T.font, fontSize: 15, color: T.text.secondary, marginBottom: 32 }}>Average score: <strong style={{ color: T.green }}>{avg}/10</strong></p>
        <Card style={{ textAlign: "left", marginBottom: 16 }}>
          <div style={{ fontFamily: T.font, fontSize: 13, fontWeight: 600, color: T.green, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.04em" }}>Summary</div>
          <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.secondary, lineHeight: 1.6 }}>Strong performance. Your strategic thinking and education passion came through clearly. Focus on adding specific metrics to make answers more compelling. Practice the STAR method for behavioral questions.</p>
        </Card>
        <Card style={{ textAlign: "left", marginBottom: 24, background: T.accentMuted, borderColor: T.accent + "20" }}>
          <div style={{ display: "flex", alignItems: "start", gap: 10 }}>{Icons.zap(16, T.accent)}<div>
            <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary, fontWeight: 500, marginBottom: 4 }}>Coach tip</p>
            <p style={{ fontFamily: T.font, fontSize: 13, color: T.text.secondary, lineHeight: 1.5 }}>Before your Apr 3 interview, practice with specific numbers. "Grew following by 200%" is good — add more stats like these.</p>
          </div></div>
        </Card>
        <Button full onClick={() => navigate("prep")}>Back to prep {Icons.arrowRight(16, "#fff")}</Button>
        <Button full variant="secondary" onClick={() => navigate("mock-interview")} style={{ marginTop: 8 }}>Practice again</Button>
        <Button full variant="ghost" onClick={() => navigate("coach")} style={{ marginTop: 4 }}>Talk to career coach</Button>
      </div>
    </AppShell>
  );
}

function CoachPage({ navigate }) {
  const [messages, setMessages] = useState(MOCK.coachMessages);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", content: "That's a great question. Let me think about that in the context of your Compassionate Strategist profile. Based on your strengths in strategic thinking and empathy, I'd recommend..." }]);
    }, 1200);
  };

  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 72px)", maxWidth: 560, margin: "0 auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 24px" }}>
          <button onClick={() => navigate("dashboard")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <span style={{ fontFamily: T.fontDisplay, fontSize: 17, fontWeight: 600, color: T.text.primary }}>Career Coach</span>
          <button onClick={() => navigate("insights")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.muted }}>{Icons.target(18)}</button>
        </header>

        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              maxWidth: "85%",
              padding: "12px 16px",
              borderRadius: m.role === "user" ? `${T.radius.lg}px ${T.radius.lg}px 4px ${T.radius.lg}px` : `${T.radius.lg}px ${T.radius.lg}px ${T.radius.lg}px 4px`,
              background: m.role === "user" ? T.accent : T.bg.card,
              border: m.role === "user" ? "none" : `1px solid ${T.border.default}`,
              animation: "fadeIn 0.2s ease",
            }}>
              <p style={{ fontFamily: T.font, fontSize: 14, color: m.role === "user" ? "#fff" : T.text.primary, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{m.content}</p>
            </div>
          ))}
        </div>

        <div style={{ padding: "12px 24px 16px" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 10, overflowX: "auto" }}>
            {["Yes, help me prep", "Career path advice", "Skill development"].map(s => (
              <button key={s} onClick={() => { setInput(s); }}
                style={{ whiteSpace: "nowrap", padding: "8px 14px", background: T.bg.card, border: `1px solid ${T.border.default}`, borderRadius: T.radius.full, fontFamily: T.font, fontSize: 12, color: T.text.secondary, cursor: "pointer" }}>
                {s}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              style={{ flex: 1, padding: "12px 16px", background: T.bg.input, border: `1px solid ${T.border.default}`, borderRadius: T.radius.md, color: T.text.primary, fontFamily: T.font, fontSize: 14, outline: "none" }} />
            <button onClick={handleSend} style={{ width: 44, height: 44, background: T.accent, border: "none", borderRadius: T.radius.md, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {Icons.send(16, "#fff")}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

// --- INSIGHTS ---
function InsightsPage({ navigate }) {
  return (
    <AppShell activeTab="prep" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <header style={{ display: "flex", alignItems: "center", padding: "20px 0" }}>
          <button onClick={() => navigate("coach")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary, marginLeft: 12 }}>Career Insights</h2>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
          {[{ n: 42, l: "Jobs browsed" }, { n: 8, l: "Applied" }, { n: 3, l: "Interviews" }].map((s, i) => (
            <Card key={i} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 700, color: T.text.primary }}>{s.n}</div>
              <div style={{ fontFamily: T.font, fontSize: 11, color: T.text.muted }}>{s.l}</div>
            </Card>
          ))}
        </div>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Application funnel</h3>
        <Card style={{ marginBottom: 24 }}>
          {[{ label: "Viewed", value: 42, max: 42 }, { label: "Applied", value: 8, max: 42 }, { label: "Response", value: 5, max: 42 }, { label: "Interview", value: 3, max: 42 }, { label: "Offer", value: 1, max: 42 }].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < 4 ? 10 : 0 }}>
              <span style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, width: 64 }}>{f.label}</span>
              <div style={{ flex: 1, height: 6, background: T.border.default, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${(f.value / f.max) * 100}%`, height: "100%", background: T.accent, borderRadius: 3, transition: "width 0.6s ease" }} />
              </div>
              <span style={{ fontFamily: T.font, fontSize: 12, color: T.text.secondary, width: 24, textAlign: "right" }}>{f.value}</span>
            </div>
          ))}
        </Card>

        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Skills in demand</h3>
        <Card style={{ marginBottom: 24 }}>
          {[{ label: "Product Strategy", level: "High", w: 90 }, { label: "Data Analysis", level: "Med", w: 65 }, { label: "SQL", level: "Med", w: 60 }, { label: "Figma", level: "Low", w: 35 }].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < 3 ? 10 : 0 }}>
              <span style={{ fontFamily: T.font, fontSize: 13, color: T.text.primary, flex: 1 }}>{s.label}</span>
              <div style={{ width: 80, height: 4, background: T.border.default, borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: `${s.w}%`, height: "100%", background: s.level === "High" ? T.green : s.level === "Med" ? T.amber : T.text.muted, borderRadius: 2 }} />
              </div>
              <span style={{ fontFamily: T.font, fontSize: 11, color: T.text.muted, width: 30 }}>{s.level}</span>
            </div>
          ))}
        </Card>

        <Card style={{ borderColor: T.accent + "20", background: T.accentMuted }}>
          <div style={{ display: "flex", alignItems: "start", gap: 10 }}>
            {Icons.zap(16, T.accent)}
            <div>
              <p style={{ fontFamily: T.font, fontSize: 14, color: T.text.primary, lineHeight: 1.5, marginBottom: 8 }}>
                Learning SQL could increase your match rate by 12% across Product Manager roles.
              </p>
              <button style={{ background: "none", border: "none", color: T.accent, fontFamily: T.font, fontSize: 13, cursor: "pointer", fontWeight: 500, padding: 0 }}>Find SQL courses</button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

// --- PROFILE ---
function ProfilePage({ navigate }) {
  const u = MOCK.user;
  return (
    <AppShell activeTab="profile" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600, color: T.text.primary, letterSpacing: "-0.01em" }}>Profile</h2>
          <button onClick={() => navigate("settings")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.muted }}>{Icons.settings(20)}</button>
        </header>

        {/* User Info */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: T.accentMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: T.fontDisplay, fontSize: 20, fontWeight: 600, color: T.accent }}>{u.initials}</span>
          </div>
          <div>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary }}>{u.name}</div>
            <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>{u.email}</div>
          </div>
        </div>

        {/* Ikigai Card */}
        <Card style={{ marginBottom: 20, padding: 24, textAlign: "center", borderColor: T.accent + "20" }}>
          <div style={{ fontFamily: T.font, fontSize: 11, color: T.accent, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Your Ikigai</div>
          <h3 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 700, color: T.text.primary, letterSpacing: "-0.02em", marginBottom: 16, textTransform: "uppercase" }}>
            {u.archetype.replace("The ", "")}
          </h3>
          <IkigaiVenn size={140} />
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, textAlign: "left", marginTop: 20 }}>
            {[
              { label: "Love", value: u.dimensions.love.join(" & "), color: T.ikigai.love },
              { label: "Strength", value: u.dimensions.skill.join(" & "), color: T.ikigai.skill },
              { label: "Mission", value: u.dimensions.need, color: T.ikigai.need },
              { label: "Livelihood", value: u.dimensions.paid.join(" & "), color: T.ikigai.paid },
            ].map((d, i) => (
              <div key={i}>
                <div style={{ fontFamily: T.font, fontSize: 10, color: d.color, fontWeight: 600, marginBottom: 2, letterSpacing: "0.05em", textTransform: "uppercase" }}>{d.label}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.primary }}>{d.value}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Superpowers */}
        <h3 style={{ fontFamily: T.font, fontSize: 14, color: T.text.muted, marginBottom: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Superpowers</h3>
        {u.superpowers.map((sp, i) => (
          <Card key={i} style={{ marginBottom: 8 }}>
            <div style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.text.primary, marginBottom: 4 }}>{sp.name}</div>
            <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted, lineHeight: 1.5 }}>{sp.desc}</div>
          </Card>
        ))}

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <Button full variant="secondary" onClick={() => {}}>{Icons.share(14)} Share my ikigai</Button>
          <Button variant="ghost" onClick={() => navigate("quiz-start")}>Retake quiz</Button>
        </div>
      </div>
    </AppShell>
  );
}

// --- SETTINGS ---
function SettingsPage({ navigate }) {
  return (
    <AppShell activeTab="profile" navigate={navigate}>
      <div style={{ padding: "0 24px", maxWidth: 560, margin: "0 auto", animation: "fadeIn 0.3s ease" }}>
        <header style={{ display: "flex", alignItems: "center", padding: "20px 0" }}>
          <button onClick={() => navigate("profile")} style={{ background: "none", border: "none", cursor: "pointer", color: T.text.secondary }}>{Icons.arrowLeft(20)}</button>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.text.primary, marginLeft: 12 }}>Settings</h2>
        </header>

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: T.accentMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 600, color: T.accent }}>NR</span>
          </div>
          <div>
            <div style={{ fontFamily: T.font, fontSize: 15, fontWeight: 500, color: T.text.primary }}>Nico Reyes</div>
            <div style={{ fontFamily: T.font, fontSize: 13, color: T.text.muted }}>nico@email.com</div>
          </div>
        </div>

        {[
          { section: "Notifications", items: [
            { label: "New job matches", on: true },
            { label: "Application updates", on: true },
            { label: "Interview reminders", on: true },
            { label: "Coach tips", on: false },
          ]},
          { section: "Job Preferences", items: [
            { label: "Preferred roles", nav: true },
            { label: "Salary range", nav: true },
            { label: "Locations", nav: true },
            { label: "Remote preference", nav: true },
          ]},
          { section: "Account", items: [
            { label: "Change password", nav: true },
            { label: "Download my data", nav: true },
            { label: "Delete account", nav: true, danger: true },
          ]},
        ].map((s, si) => (
          <div key={si} style={{ marginBottom: 24 }}>
            <h4 style={{ fontFamily: T.font, fontSize: 12, color: T.text.muted, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{s.section}</h4>
            <Card style={{ padding: 0 }}>
              {s.items.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 16px",
                  borderBottom: i < s.items.length - 1 ? `1px solid ${T.border.subtle}` : "none",
                }}>
                  <span style={{ fontFamily: T.font, fontSize: 14, color: item.danger ? T.red : T.text.primary }}>{item.label}</span>
                  {item.on !== undefined && (
                    <div style={{ width: 40, height: 22, borderRadius: 11, background: item.on ? T.accent : T.border.default, padding: 2, cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ width: 18, height: 18, borderRadius: 9, background: "#fff", marginLeft: item.on ? 18 : 0, transition: "margin-left 0.2s" }} />
                    </div>
                  )}
                  {item.nav && Icons.chevronRight(14, T.text.muted)}
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Button full variant="ghost" onClick={() => navigate("landing")} style={{ color: T.red, marginBottom: 16 }}>
          Log out
        </Button>
        <p style={{ textAlign: "center", fontFamily: T.font, fontSize: 12, color: T.text.muted, paddingBottom: 32 }}>
          v1.0 · Powered by Open Campus
        </p>
      </div>
    </AppShell>
  );
}

// ============================================================
// MAIN APP — ROUTER
// ============================================================
export default function App() {
  const [route, setRoute] = useState("landing");
  const [params, setParams] = useState({});

  const navigate = useCallback((to, p = {}) => {
    setParams(p);
    setRoute(to);
    window.scrollTo(0, 0);
  }, []);

  const pages = {
    "landing": <LandingPage navigate={navigate} />,
    "quiz-start": <QuizSituationPage navigate={navigate} />,
    "quiz": <QuizPage navigate={navigate} params={params} />,
    "quiz-insight": <QuizInsightPage navigate={navigate} />,
    "quiz-processing": <QuizProcessingPage navigate={navigate} />,
    "results": <ResultsPage navigate={navigate} />,
    "onboarding": <OnboardingPage navigate={navigate} />,
    "dashboard": <DashboardPage navigate={navigate} />,
    "cv": <CVPage navigate={navigate} />,
    "jobs": <JobsPage navigate={navigate} />,
    "job-detail": <JobDetailPage navigate={navigate} params={params} />,
    "applications": <ApplicationsPage navigate={navigate} />,
    "prep": <PrepPage navigate={navigate} />,
    "prep-session": <PrepSessionPage navigate={navigate} />,
    "mock-interview": <MockInterviewPage navigate={navigate} />,
    "mock-results": <MockResultsPage navigate={navigate} params={params} />,
    "coach": <CoachPage navigate={navigate} />,
    "insights": <InsightsPage navigate={navigate} />,
    "profile": <ProfilePage navigate={navigate} />,
    "settings": <SettingsPage navigate={navigate} />,
  };

  return (
    <>
      <style>{baseStyles}</style>
      <div style={{ fontFamily: T.font, background: T.bg.base, minHeight: "100vh" }}>
        {pages[route] || pages["landing"]}
      </div>
    </>
  );
}
