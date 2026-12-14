/* ====== EDIT THESE: your real profile links ====== */
const LINKS = {
  github:   "https://github.com/",       // e.g. https://github.com/yourname
  linkedin: "https://www.linkedin.com/", // e.g. https://www.linkedin.com/in/yourname
  leetcode: "https://leetcode.com/",     // e.g. https://leetcode.com/u/yourname
  repoRag:  "https://github.com/",       // RAG project repo URL
  repoUpi:  "https://github.com/"        // UPI project repo URL
};
const EMAIL = "kunalkumar10616@gmail.com";

/* apply links */
const setHref = (id, url) => { const el = document.getElementById(id); if (el) el.href = url; };
setHref("lnkGithub", LINKS.github);   setHref("lnkGithub2", LINKS.github);
setHref("lnkLinkedin", LINKS.linkedin); setHref("lnkLinkedin2", LINKS.linkedin);
setHref("lnkLeetcode", LINKS.leetcode); setHref("lnkLeetcode2", LINKS.leetcode);
document.querySelectorAll("[data-repo]").forEach(a => {
  a.href = a.dataset.repo === "rag" ? LINKS.repoRag : LINKS.repoUpi;
});

/* mobile menu */
const burger = document.getElementById("burger");
const nav = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); burger.setAttribute("aria-expanded", false);
}));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* contact form -> mailto */
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
});

/* panels */
const toggle = (panel, open) => {
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", !open);
};
const themePanel = document.getElementById("themePanel");
const chatPanel = document.getElementById("chatPanel");
document.getElementById("themeBtn").onclick = () => { toggle(chatPanel, false); toggle(themePanel, !themePanel.classList.contains("open")); };
document.getElementById("themeClose").onclick = () => toggle(themePanel, false);
document.getElementById("chatBtn").onclick = () => { toggle(themePanel, false); toggle(chatPanel, !chatPanel.classList.contains("open")); };
document.getElementById("chatClose").onclick = () => toggle(chatPanel, false);
document.addEventListener("keydown", e => { if (e.key === "Escape") { toggle(themePanel, false); toggle(chatPanel, false); } });

/* themes */
const THEMES = {
  midnight: { bg: "#090a10", accent: "#7c5cff" },
  ocean:    { bg: "#07131c", accent: "#22d3ee" },
  forest:   { bg: "#07140e", accent: "#34d399" },
  ember:    { bg: "#150b09", accent: "#fb923c" }
};
const accentInput = document.getElementById("accent");
function applyTheme(bg, accent, save = true) {
  const r = document.documentElement.style;
  r.setProperty("--bg", bg); r.setProperty("--accent", accent);
  accentInput.value = accent;
  document.querySelector('meta[name="theme-color"]').content = bg;
  if (save) { try { localStorage.setItem("kk-theme", JSON.stringify({ bg, accent })); } catch (_) {} }
}
document.querySelectorAll("#themes button").forEach(b => b.onclick = () => {
  const t = THEMES[b.dataset.theme]; applyTheme(t.bg, t.accent);
});
accentInput.addEventListener("input", () => {
  applyTheme(getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#090a10", accentInput.value);
});
document.getElementById("reset").onclick = () => {
  try { localStorage.removeItem("kk-theme"); } catch (_) {}
  applyTheme(THEMES.midnight.bg, THEMES.midnight.accent, false);
};
try {
  const saved = JSON.parse(localStorage.getItem("kk-theme") || "null");
  if (saved) applyTheme(saved.bg, saved.accent, false);
} catch (_) {}

/* Q&A (no API, answers from resume) */
const QA = {
  "What does Kunal work with?": "Java, Python, JavaScript and SQL. On the backend: Spring Boot, REST APIs and Hibernate/JPA. Frontend: React.js, HTML and CSS. Databases: MySQL and MongoDB. Tools: Git, GitHub, Docker, Linux and AWS. In AI: RAG, vector search, LLMs, NLP and machine learning.",
  "What has Kunal built?": "A Vector Search & RAG System in Java and Spring Boot (HNSW, KD-Tree, Brute Force, Ollama), and an Offline UPI Payment System that simulates offline transactions over a local mesh with RSA + AES-GCM encryption and idempotency checks.",
  "Where does Kunal study?": "B.Tech in Information Technology at Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar, Aug 2023 to June 2027, CGPA 7.07.",
  "What leadership roles?": "Student Coordinator at the Training & Placement Cell, Vice President of KSAC Societies (1,000+ members), Team Lead at Echelon (MLSA), plus roles at KIIT MUN, Spring Fest (IIT Kharagpur), KIIT Fest and TEDx KIIT.",
  "How can I get in touch?": `Email ${EMAIL} or call +91 96612 44684. You can also use the contact form on this page.`
};
const log = document.getElementById("log");
const suggest = document.getElementById("suggest");
const add = (t, c) => { const d = document.createElement("div"); d.className = "msg " + c; d.textContent = t; log.appendChild(d); log.scrollTop = log.scrollHeight; };
Object.keys(QA).forEach(q => {
  const b = document.createElement("button"); b.textContent = q;
  b.onclick = () => { add(q, "q"); setTimeout(() => add(QA[q], "a"), 250); };
  suggest.appendChild(b);
});
add("Hi! Ask me anything about Kunal's background.", "a");
