import { createClient } from "@supabase/supabase-js";

const TRACKS = [
  { id: "foundations", name: "AI fluency", icon: "◉", short: "Think clearly", description: "Explain AI fundamentals, choose the right tools, and work with them responsibly.", lessonCount: 4, tone: "moss" },
  { id: "programming", name: "AI engineering", icon: "⌘", short: "Build with code", description: "Use code, APIs, and evaluation to turn AI capabilities into reliable workflows.", lessonCount: 4, tone: "clay" },
  { id: "building", name: "Product & impact", icon: "✳", short: "Ship useful work", description: "Solve a real problem, share your process, and show measurable outcomes.", lessonCount: 4, tone: "sky" },
];

const LEVELS = [
  { id: "L2", name: "AI Explorer", title: "Use AI with intent", description: "Understand the basics, choose appropriate tools, and explain what AI can and cannot do.", proof: "A clear problem statement and a thoughtful AI-assisted workflow.", project: "Turn one repetitive task into a documented AI-assisted workflow." },
  { id: "L3", name: "AI Practitioner", title: "Make workflows repeatable", description: "Structure prompts, use AI in your daily work, and check the quality of its output.", proof: "A repeatable workflow with examples, checks, and honest limitations.", project: "Publish a workflow that saves time on a real task." },
  { id: "L4", name: "AI Builder", title: "Ship a useful feature", description: "Build an AI-enabled prototype with an API, a clear user need, and basic evaluation.", proof: "A working demo, code or design notes, and test cases.", project: "Ship a small AI feature for a specific user." },
  { id: "L5", name: "AI Engineer", title: "Design dependable systems", description: "Work with structured outputs, retrieval, tool use, evaluation, privacy, and failure modes.", proof: "A tested system with documented tradeoffs and safeguards.", project: "Improve a prototype with evaluation and a reliability plan." },
  { id: "L6", name: "AI Product Engineer", title: "Deliver product outcomes", description: "Own an AI feature end to end, partner across roles, and measure its effect in real use.", proof: "A shipped feature with user feedback, metrics, and an iteration.", project: "Share a before-and-after product improvement with evidence." },
  { id: "L7", name: "AI Leader", title: "Scale impact through others", description: "Set a responsible AI direction, make sound build-versus-buy choices, and help teams deliver.", proof: "A strategy or system adopted by a team, with outcomes and lessons.", project: "Document a team-level AI initiative and what changed because of it." },
];

const COMPANIES = [
  { id: "anthropic", name: "Anthropic", group: "AI labs & startups", focus: "AI safety · models · product", url: "https://www.anthropic.com/careers" },
  { id: "openai", name: "OpenAI", group: "AI labs & startups", focus: "Models · developer tools · product", url: "https://openai.com/careers/" },
  { id: "huggingface", name: "Hugging Face", group: "AI labs & startups", focus: "Open source · ML platform", url: "https://huggingface.co/jobs" },
  { id: "mistral", name: "Mistral AI", group: "AI labs & startups", focus: "Models · infrastructure · enterprise", url: "https://mistral.ai/careers" },
  { id: "perplexity", name: "Perplexity", group: "AI labs & startups", focus: "AI search · consumer product", url: "https://www.perplexity.ai/careers" },
  { id: "cohere", name: "Cohere", group: "AI labs & startups", focus: "Enterprise AI · language models", url: "https://cohere.com/careers" },
  { id: "vercel", name: "Vercel", group: "Product & developer companies", focus: "Developer tools · AI infrastructure", url: "https://vercel.com/careers" },
  { id: "stripe", name: "Stripe", group: "Product & developer companies", focus: "Payments · developer experience", url: "https://stripe.com/jobs" },
  { id: "figma", name: "Figma", group: "Product & developer companies", focus: "Design tools · collaborative AI", url: "https://www.figma.com/careers/" },
  { id: "notion", name: "Notion", group: "Product & developer companies", focus: "Productivity · AI workflows", url: "https://www.notion.so/careers" },
  { id: "databricks", name: "Databricks", group: "Enterprise & platforms", focus: "Data · AI platform · infrastructure", url: "https://www.databricks.com/company/careers" },
  { id: "nvidia", name: "NVIDIA", group: "Enterprise & platforms", focus: "Compute · AI infrastructure", url: "https://www.nvidia.com/en-us/about-nvidia/careers/" },
  { id: "microsoft", name: "Microsoft", group: "Enterprise & platforms", focus: "Cloud · Copilot · enterprise AI", url: "https://careers.microsoft.com/" },
  { id: "salesforce", name: "Salesforce", group: "Enterprise & platforms", focus: "Enterprise software · AI agents", url: "https://careers.salesforce.com/" },
  { id: "shopify", name: "Shopify", group: "Enterprise & platforms", focus: "Commerce · product · applied AI", url: "https://www.shopify.com/careers" },
];

const LESSONS = [
  { id: "what-is-ai", track: "foundations", title: "So, what actually is AI?", duration: "8 min", level: "START HERE", description: "A useful definition, the big picture, and what AI isn't.", body: ["Artificial intelligence is a broad name for computer systems that do tasks we associate with human intelligence: recognizing patterns, understanding language, making predictions, and generating ideas.", "It isn't one single technology, and it doesn't mean a computer thinks or understands like a person. The practical question is always: what task is the system doing, and how well does it do it?"], callout: "Think of AI as a toolbox, not a robot. Different tools are designed for different jobs.", quiz: { question: "Which is the most useful way to think about AI?", answers: ["A machine that thinks exactly like a human", "A toolbox of systems designed to do specific tasks", "A single technology that can do every task"], correct: 1, feedback: "Exactly. AI includes many different approaches, each suited to different tasks." } },
  { id: "ml-patterns", track: "foundations", title: "How machines learn from examples", duration: "10 min", level: "CORE CONCEPT", description: "Meet machine learning, training data, and pattern recognition.", body: ["Traditional software follows instructions written by a programmer. Machine learning takes another route: show a system lots of examples, and let it adjust its internal settings to find patterns that help it make predictions.", "A model trained on labeled photos of cats and dogs might learn to classify new photos. Its training examples matter enormously: gaps or biases in those examples can show up in the model's mistakes."], callout: "A model learns patterns from examples. It doesn't memorize a complete set of rules for every possible case.", quiz: { question: "What does a machine-learning model learn from?", answers: ["Examples and the patterns they contain", "A list of instructions for every situation", "Nothing; it already knows the answer"], correct: 0, feedback: "Right. Training examples help a model adjust to recognize patterns." } },
  { id: "neural-networks", track: "foundations", title: "A gentle introduction to neural networks", duration: "12 min", level: "CORE CONCEPT", description: "Layers, weights, and why the brain analogy only goes so far.", body: ["A neural network is a machine-learning model built from connected layers of simple calculations. During training, the network adjusts the strength of those connections—called weights—so its predictions get closer to the examples it was shown.", "The name is inspired by the brain, but artificial neural networks are mathematical systems, not miniature brains. Understanding that distinction helps keep expectations grounded."], callout: "Training adjusts weights to reduce errors. Inference is what happens when the trained model responds to a new input.", quiz: { question: "What are weights used for in a neural network?", answers: ["They store a copy of every training example", "They control how strongly signals affect later calculations", "They measure how intelligent the model is"], correct: 1, feedback: "Yes. Training adjusts connection weights to improve the model's predictions." } },
  { id: "language-models", track: "foundations", title: "How language models work", duration: "11 min", level: "CORE CONCEPT", description: "Tokens, context windows, and next-token prediction.", body: ["A language model breaks text into tokens, then estimates which token is likely to come next given the context so far. Repeating that process produces a sentence, a paragraph, or code.", "That next-token objective can produce remarkably useful behavior, but it doesn't guarantee truth. Models can generate fluent answers that are incomplete, outdated, or simply wrong—so verification is part of using them well."], callout: "Fluency is not the same thing as factual accuracy. Check important claims against reliable sources.", quiz: { question: "Why should you verify an AI-generated answer?", answers: ["A fluent answer can still contain errors", "The model always knows when it's uncertain", "Models only generate text copied verbatim"], correct: 0, feedback: "Correct. Confident-sounding language is not a guarantee of accuracy." } },
  { id: "code-first-steps", track: "programming", title: "Your first steps in code", duration: "9 min", level: "START HERE", description: "Variables, functions, and how to ask code questions.", body: ["Programming is writing precise instructions a computer can execute. A variable gives a value a name; a function groups steps into a reusable operation.", "AI coding assistants can explain code, suggest changes, or help diagnose errors. You remain the driver: run the code, inspect the output, and ask questions when a suggestion is unclear."], callout: "The fastest way to learn code is to make a small change, run it, and notice what happened.", quiz: { question: "An AI coding assistant suggests code. What should you do next?", answers: ["Assume it works and ship it", "Run it, inspect the result, and understand the change", "Paste it into every project"], correct: 1, feedback: "Good habit. You are responsible for checking what the code does." } },
  { id: "talking-to-code", track: "programming", title: "Pair-programming with an AI", duration: "10 min", level: "PRACTICE", description: "Give coding tools context, constraints, and smaller tasks.", body: ["A coding assistant works better when it can see the relevant files and understand your goal. Start with a clear description of what should change, what must stay the same, and how you'll verify the result.", "Break big requests into small steps. Review the diff, run relevant tests, and ask the assistant to explain unfamiliar decisions. This makes its help easier to verify and easier to learn from."], callout: "Treat suggestions like a teammate's draft: useful starting points that still deserve a review.", quiz: { question: "Which coding request is easiest to verify?", answers: ["Rewrite my whole app to be better", "Change the save button label and keep its existing behavior", "Make everything modern"], correct: 1, feedback: "Exactly. A focused task with clear constraints is easier to review." } },
  { id: "python-for-ai", track: "programming", title: "Python for your first AI project", duration: "14 min", level: "PRACTICE", description: "The small amount of Python that unlocks a lot.", body: ["Python is popular in AI because its syntax is readable and its ecosystem is huge. You can start with variables, lists, dictionaries, functions, and reading a file—then build from there.", "A tiny script that cleans a text file teaches you the same fundamentals as a much larger project: input, transformation, output, and debugging."], callout: "You don't need to master all of Python before making something. Learn the next concept when your project needs it.", quiz: { question: "What's a useful way to learn Python for AI?", answers: ["Memorize the whole language before starting", "Build small projects and learn concepts as you need them", "Only read about Python; avoid running code"], correct: 1, feedback: "Yes. Small projects make each new concept feel useful right away." } },
  { id: "apis-tools", track: "programming", title: "APIs, tools, and the AI stack", duration: "12 min", level: "GO A LITTLE FURTHER", description: "How programs talk to services and AI models.", body: ["An API is a defined way for one program to request something from another. An application can send a prompt to a model service and receive a response in a predictable format.", "Real applications also need error handling, privacy choices, and sensible limits. Keep secrets such as API keys on a server, never in front-end code shared with every visitor."], callout: "A model API is one component in a product—not the product itself.", quiz: { question: "Where should a private model API key live?", answers: ["In public browser JavaScript", "In a secure server-side environment", "In a public GitHub repository"], correct: 1, feedback: "Right. Browser code is visible to users; keep secret keys on the server." } },
  { id: "first-ai-feature", track: "building", title: "Choose your first AI feature", duration: "8 min", level: "START HERE", description: "Find a real user need before reaching for a model.", body: ["Start with the person and the problem. What are they trying to do? Where do they get stuck? An AI feature is only helpful if it makes an actual task easier, safer, or more accessible.", "Next, define what a good result looks like and what a bad result could cost. Not every problem needs AI; a simple search, form, or rule may be more predictable."], callout: "Start with the problem. Choose AI only when its strengths fit the job and its risks are manageable.", quiz: { question: "What should guide your choice to use AI?", answers: ["Whether it solves a real user problem well", "Whether AI is trending this week", "Whether the model can generate a lot of text"], correct: 0, feedback: "Exactly. The user problem comes first; technology follows." } },
  { id: "prototype-prompt", track: "building", title: "Prototype with prompts", duration: "11 min", level: "MAKE A THING", description: "Design a repeatable prompt and test real examples.", body: ["A useful prompt often includes a role, task, relevant context, constraints, and an output format. That structure makes the request easier to understand and the answer easier to check.", "Write down a few realistic test cases before you iterate. Try normal inputs, confusing ones, and edge cases. Small evaluation sets help you see whether a change really improved the result."], callout: "One impressive example is a demo. A set of representative test cases is the start of an evaluation.", quiz: { question: "How do you know whether a prompt change helped?", answers: ["One answer sounds nicer", "Test the same set of realistic cases and compare", "Add more words until it feels done"], correct: 1, feedback: "Right. Consistent test cases make improvements measurable." } },
  { id: "responsible-ai", track: "building", title: "Build with guardrails", duration: "13 min", level: "MAKE IT RESPONSIBLE", description: "Think through privacy, reliability, and human oversight.", body: ["AI features can make mistakes, reflect gaps in their training data, or surprise people with how their information is used. Consider what data you truly need, tell people how it's handled, and avoid sending sensitive details to services without a clear reason.", "For higher-impact decisions, include appropriate human review and a way to correct mistakes. Monitor how the system behaves after launch, not just during a demo."], callout: "Responsible AI is a set of product decisions made before, during, and after launch.", quiz: { question: "Which is a responsible product choice?", answers: ["Send all available user data to the model", "Explain data use and collect only what's needed", "Assume model outputs never need review"], correct: 1, feedback: "Exactly. Minimize data and make its use clear to people." } },
  { id: "ship-improve", track: "building", title: "Ship, learn, and improve", duration: "10 min", level: "THE NEXT ITERATION", description: "Make a small launch a learning loop, not a finish line.", body: ["A first release is a chance to learn. Keep it small enough to observe, set expectations honestly, and define what success and failure look like before users arrive.", "Collect feedback responsibly, monitor for recurring errors, and improve the product based on what people actually need. If the feature doesn't help, it's okay to change course."], callout: "A thoughtful AI product gets better by learning from its real-world outcomes.", quiz: { question: "When is an AI feature truly finished?", answers: ["Before anyone tries it", "After a single successful demo", "It should be monitored and improved over time"], correct: 2, feedback: "Yes. Real-world use reveals things a demo can't." } },
];

const STORAGE_KEY = "fieldnotes-progress-v1";
const NEWS_CACHE_KEY = "fieldnotes-news-v1";
const NEWS_CACHE_MS = 24 * 60 * 60 * 1000;
const BUILDS_KEY = "fieldnotes-builds-v1";
const PROFILE_KEY = "fieldnotes-profile-v1";
const WATCHLIST_KEY = "fieldnotes-watchlist-v1";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const supabase = supabaseUrl && supabasePublishableKey
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;
const DEFAULT_NEWS = [
  { title: "A gentle introduction to how large language models work", url: "https://huggingface.co/learn/llm-course/chapter1/1", source: "Hugging Face", created_at_i: 0, points: 0, category: "research", evergreen: true },
  { title: "The Illustrated Transformer: attention, explained", url: "https://jalammar.github.io/illustrated-transformer/", source: "Jay Alammar", created_at_i: 0, points: 0, category: "research", evergreen: true },
  { title: "A visual introduction to machine learning", url: "https://r2d3.us/visual-intro-to-machine-learning-part-1/", source: "R2D3", created_at_i: 0, points: 0, category: "products", evergreen: true },
  { title: "How to build trustworthy AI products", url: "https://www.nist.gov/itl/ai-risk-management-framework", source: "NIST", created_at_i: 0, points: 0, category: "policy", evergreen: true },
];
let progress = loadProgress();
let activeTrackFilter = "all";
let activeNewsFilter = "all";
let allNews = [];
let currentLesson = null;
let sharedBuild = null;
let toastTimer;
let authUser = null;
let activeAccountId = null;
let profileLoadedAccountId = null;
let authReady = false;
let authMode = "signin";
let builds = loadStored(BUILDS_KEY, []);
let profile = loadStored(PROFILE_KEY, { name: "", headline: "", level: "L2" });
let watchlist = loadStored(WATCHLIST_KEY, []);

function localDataKey(key) {
  return activeAccountId ? `${key}:${activeAccountId}` : key;
}
function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(localDataKey(STORAGE_KEY)));
    if (stored && Array.isArray(stored.completed) && Array.isArray(stored.activity)) return stored;
    return { completed: [], activity: [] };
  }
  catch { return { completed: [], activity: [] }; }
}
function loadStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(localDataKey(key))) ?? fallback; }
  catch { return fallback; }
}
function saveProgress() { localStorage.setItem(localDataKey(STORAGE_KEY), JSON.stringify(progress)); }
function trackFor(trackId) { return TRACKS.find((track) => track.id === trackId); }
function trackProgress(trackId) {
  const lessons = LESSONS.filter((lesson) => !trackId || lesson.track === trackId);
  return lessons.length ? Math.round(lessons.filter((lesson) => progress.completed.includes(lesson.id)).length / lessons.length * 100) : 0;
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function setToday() {
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}
function renderStreak() {
  const dates = new Set(progress.activity);
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
  const today = new Date();
  const mondayOffset = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - mondayOffset);
  document.getElementById("streakWeek").innerHTML = dayLabels.map((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const iso = date.toLocaleDateString("en-CA");
    const done = dates.has(iso);
    return `<span class="streak-day ${done ? "done" : ""}"><i>${done ? "✓" : "·"}</i>${label}</span>`;
  }).join("");
  let count = 0;
  const cursor = new Date(today);
  while (dates.has(cursor.toLocaleDateString("en-CA"))) { count++; cursor.setDate(cursor.getDate() - 1); }
  document.getElementById("streakCount").textContent = `${count} day${count === 1 ? "" : "s"} streak`;
}
function renderProgress() {
  const percentage = trackProgress();
  document.getElementById("completedCount").textContent = progress.completed.length;
  document.getElementById("miniProgressBar").style.width = `${percentage}%`;
  document.getElementById("miniProgressText").textContent = `${percentage}% of the learning path`;
  document.querySelectorAll("[data-track-progress]").forEach((el) => { el.style.width = `${trackProgress(el.dataset.trackProgress)}%`; });
  document.querySelectorAll("[data-track-complete]").forEach((el) => { el.textContent = `${LESSONS.filter((lesson) => lesson.track === el.dataset.trackComplete && progress.completed.includes(lesson.id)).length}/${trackFor(el.dataset.trackComplete).lessonCount}`; });
  document.querySelectorAll("[data-lesson-id]").forEach((el) => {
    const done = progress.completed.includes(el.dataset.lessonId);
    el.classList.toggle("completed", done);
    const status = el.querySelector(".lesson-status");
    if (status) status.textContent = done ? "✓" : "·";
  });
  renderStreak();
}
function renderTracks() {
  document.getElementById("sidebarTracks").innerHTML = LEVELS.map((level) => `<a href="#learn" class="track-link level-nav ${profile.level === level.id ? "current" : ""}" data-level-nav="${level.id}"><span class="level-chip">${level.id}</span>${level.name}<span class="track-complete">${builds.filter((build) => build.level === level.id).length}</span></a>`).join("");
  document.getElementById("trackGrid").innerHTML = TRACKS.map((track) => `<article class="track-card" data-open-track="${track.id}" tabindex="0" role="button" aria-label="View ${track.name} lessons"><div class="track-card-top"><span class="track-card-icon">${track.icon}</span><span class="track-count">${track.lessonCount} LESSONS</span></div><h3>${track.name}</h3><p>${track.description}</p><div class="track-card-bottom"><span>PROGRESS</span><div class="mini-progress"><span data-track-progress="${track.id}"></span></div><span data-track-complete="${track.id}">0/${track.lessonCount}</span></div></article>`).join("");
  document.getElementById("trackFilters").innerHTML = `<button class="filter-pill selected" data-track-filter="all">All lessons</button>${TRACKS.map((track) => `<button class="filter-pill" data-track-filter="${track.id}">${track.name}</button>`).join("")}`;
  renderProgress();
}
function renderLevelRoadmap() {
  document.getElementById("levelRoadmap").innerHTML = LEVELS.map((level, index) => {
    const projectCount = builds.filter((build) => build.level === level.id).length;
    const active = profile.level === level.id;
    const marker = active || index === 0 || projectCount ? "✓" : "↗";
    return `<article class="level-card ${active ? "current" : ""}"><div class="level-card-top"><span class="level-number">${level.id}</span><span class="level-projects">${projectCount} BUILD${projectCount === 1 ? "" : "S"}</span></div><div class="level-card-label">${escapeHtml(level.name)}</div><h2>${escapeHtml(level.title)}</h2><p>${escapeHtml(level.description)}</p><div class="level-proof"><span>PROOF TO SHOW</span><p>${escapeHtml(level.proof)}</p></div><div class="level-project"><span>TRY THIS BUILD</span><p>${escapeHtml(level.project)}</p></div><button class="level-select ${active ? "selected" : ""}" data-set-level="${level.id}">${active ? "Your current level" : `Set ${level.id} as current`} ${marker}</button></article>`;
  }).join("");
}
function renderCompanyGroups() {
  const groups = [...new Set(COMPANIES.map((company) => company.group))];
  document.getElementById("companyGroups").innerHTML = groups.map((group) => `<section class="company-group"><div class="company-group-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> TARGET SECTOR</div><h2>${escapeHtml(group)}</h2></div><span>${COMPANIES.filter((company) => company.group === group).length} TEAMS</span></div><div class="company-grid">${COMPANIES.filter((company) => company.group === group).map((company) => `<article class="company-card"><div class="company-monogram">${escapeHtml(company.name.slice(0, 1))}</div><div class="company-copy"><h3>${escapeHtml(company.name)}</h3><p>${escapeHtml(company.focus)}</p></div><button class="watch-button ${watchlist.includes(company.id) ? "following" : ""}" data-follow-company="${company.id}">${watchlist.includes(company.id) ? "Watching ✓" : "+ Watch"}</button><a class="careers-link" href="${company.url}" target="_blank" rel="noreferrer">Careers ↗</a></article>`).join("")}</div></section>`).join("");
  renderWatchlist();
}
function renderWatchlist() {
  const companies = watchlist.map((id) => COMPANIES.find((company) => company.id === id)).filter(Boolean);
  document.getElementById("watchlist").innerHTML = companies.length
    ? companies.map((company) => `<span class="watchlist-chip">${escapeHtml(company.name)}<button data-follow-company="${company.id}" aria-label="Remove ${escapeHtml(company.name)} from watchlist">×</button></span>`).join("")
    : `<p class="watchlist-empty">Your watchlist is a shortlist for your own job search. Pick a team above to start.</p>`;
}
function updateProfileUI() {
  const currentLevel = LEVELS.find((level) => level.id === profile.level) || LEVELS[0];
  const displayName = profile.name || "Your profile";
  document.getElementById("profileName").textContent = displayName;
  document.getElementById("profileLevel").textContent = `${currentLevel.id} · ${currentLevel.name}`;
  document.getElementById("profileAvatar").textContent = displayName.trim().charAt(0).toUpperCase() || "Y";
  document.getElementById("homeLevel").textContent = currentLevel.id;
  document.getElementById("homeLevelName").textContent = currentLevel.name;
  document.getElementById("feedCount").textContent = builds.length;
  renderLevelRoadmap();
  document.querySelectorAll("[data-level-nav]").forEach((link) => link.classList.toggle("current", link.dataset.levelNav === currentLevel.id));
}
function setAuthStatus(message, kind = "info") {
  const status = document.getElementById("authStatus");
  status.textContent = message;
  status.dataset.kind = kind;
}
function updateAuthButton() {
  const button = document.getElementById("authButton");
  button.textContent = authUser ? "Account" : "Sign in";
  button.setAttribute("aria-label", authUser ? `Account signed in as ${authUser.email}` : "Sign in or create an account");
  button.disabled = !authReady;
}
function updateAuthDialog() {
  document.getElementById("authSetupNotice").hidden = Boolean(supabase);
  document.getElementById("authFormPanel").hidden = !supabase || Boolean(authUser);
  document.getElementById("signedInPanel").hidden = !authUser;
  if (!supabase) {
    setAuthStatus("Guest mode is ready. Account features become available after Supabase is configured.", "info");
  } else if (authUser) {
    document.getElementById("authAccountEmail").textContent = authUser.email || "";
    setAuthStatus("");
  } else {
    setAuthStatus("");
  }
}
function openAuthModal() {
  updateAuthDialog();
  const modal = document.getElementById("authModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (supabase && !authUser) document.getElementById("authEmail").focus();
}
function closeAuthModal() {
  const modal = document.getElementById("authModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function setAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "signin";
  document.querySelectorAll("[data-auth-mode]").forEach((tab) => {
    const active = tab.dataset.authMode === authMode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.getElementById("authSubmit").innerHTML = authMode === "signup" ? "Create account <span>↗</span>" : "Sign in <span>↗</span>";
  document.getElementById("authPassword").autocomplete = authMode === "signup" ? "new-password" : "current-password";
  setAuthStatus("");
}
function refreshWorkspace() {
  renderTracks();
  renderLessons(document.getElementById("globalSearch").value);
  renderBuildFeed(document.getElementById("globalSearch").value);
  renderCompanyGroups();
  updateProfileUI();
  updateContinueCard();
}
async function saveProfile(profileData) {
  if (!authUser) {
    localStorage.setItem(localDataKey(PROFILE_KEY), JSON.stringify(profileData));
    return;
  }
  const { error } = await supabase.from("profiles").upsert({
    id: authUser.id,
    display_name: profileData.name,
    headline: profileData.headline,
    level: profileData.level,
    updated_at: new Date().toISOString(),
  }, { onConflict: "id" });
  if (error) throw error;
}
async function activateAccount(session, { render = true } = {}) {
  if (!supabase || !session?.user) return;
  if (authUser?.id === session.user.id && profileLoadedAccountId === session.user.id) return;
  authUser = session.user;
  activeAccountId = session.user.id;
  progress = loadProgress();
  builds = loadStored(BUILDS_KEY, []);
  if (!Array.isArray(builds)) builds = [];
  watchlist = loadStored(WATCHLIST_KEY, []);
  if (!Array.isArray(watchlist)) watchlist = [];
  profile = { name: "", headline: "", level: "L2" };
  try {
    const { data, error } = await supabase.from("profiles")
      .select("display_name, headline, level")
      .eq("id", authUser.id)
      .maybeSingle();
    if (error) throw error;
    if (data) {
      profile = {
        name: typeof data.display_name === "string" ? data.display_name.slice(0, 60) : "",
        headline: typeof data.headline === "string" ? data.headline.slice(0, 100) : "",
        level: LEVELS.some((level) => level.id === data.level) ? data.level : "L2",
      };
    }
    profileLoadedAccountId = authUser.id;
  } catch (error) {
    profileLoadedAccountId = null;
    if (render) {
      refreshWorkspace();
      updateAuthButton();
    }
    throw error;
  }
  if (render) {
    refreshWorkspace();
    updateAuthButton();
  }
}
function activateGuestWorkspace() {
  if (!authUser && !activeAccountId) return;
  authUser = null;
  activeAccountId = null;
  profileLoadedAccountId = null;
  progress = loadProgress();
  builds = loadStored(BUILDS_KEY, []);
  profile = loadStored(PROFILE_KEY, { name: "", headline: "", level: "L2" });
  watchlist = loadStored(WATCHLIST_KEY, []);
  refreshWorkspace();
  updateAuthButton();
}
function initializeAuth() {
  updateAuthButton();
  if (!supabase) return;
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      window.setTimeout(activateGuestWorkspace, 0);
    } else if (session?.user && session.user.id !== authUser?.id) {
      window.setTimeout(() => {
        if (session.user.id === authUser?.id) return;
        void activateAccount(session).catch((error) => {
          const message = `Signed in, but the account profile could not load: ${error.message}`;
          if (document.getElementById("authModal").classList.contains("open")) setAuthStatus(message, "error");
          else showToast(message);
        });
      }, 0);
    }
  });
}
function renderBuildCard(build, { compact = false, shared = false, creator = profile } = {}) {
  const level = LEVELS.find((item) => item.id === build.level) || LEVELS[0];
  const name = creator.name || "Fieldnotes learner";
  const date = new Date(build.createdAt || Date.now()).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const projectUrl = safeHttpUrl(build.url);
  const audiences = (build.audience || "").split(",").map((item) => item.trim()).filter(Boolean).slice(0, 4);
  return `<article class="build-card ${compact ? "compact" : ""} ${shared ? "shared" : ""}">
    <div class="build-card-head"><div class="creator-avatar">${escapeHtml(name.charAt(0).toUpperCase())}</div><div class="creator-byline"><strong>${escapeHtml(name)}</strong><span>${escapeHtml(creator.headline || "Building AI skills in public")} · ${date}</span></div><span class="build-level">${level.id} · ${escapeHtml(level.name)}</span></div>
    <h3>${escapeHtml(build.title)}</h3><p class="build-summary">${escapeHtml(build.summary)}</p>
    ${build.learning ? `<div class="build-learning"><span>FIELDNOTE</span><p>${escapeHtml(build.learning)}</p></div>` : ""}
    ${audiences.length ? `<div class="build-audience"><span>CURIOUS ABOUT</span>${audiences.map((company) => `<span class="audience-chip">${escapeHtml(company)}</span>`).join("")}</div>` : ""}
    <div class="build-card-foot">${projectUrl ? `<a class="project-link" href="${escapeHtml(projectUrl)}" target="_blank" rel="noreferrer">View the build ↗</a>` : `<span class="project-link muted">WORK IN PROGRESS</span>`}<span class="build-skill">${escapeHtml(level.title)}</span><button class="copy-build-link" data-share-post="${escapeHtml(build.id)}">Copy share link ↗</button>${shared ? "" : `<button class="remove-build" data-remove-build="${escapeHtml(build.id)}" aria-label="Remove ${escapeHtml(build.title)}">×</button>`}</div>
  </article>`;
}
function renderBuildFeed(query = "") {
  const needle = query.trim().toLowerCase();
  const visible = builds.filter((build) => !needle || `${build.title} ${build.summary} ${build.learning} ${build.level} ${build.audience}`.toLowerCase().includes(needle));
  const container = document.getElementById("buildFeed");
  container.innerHTML = visible.length ? visible.map((build) => renderBuildCard(build)).join("") : `<div class="build-empty"><div class="empty-graphic"><span>✳</span><i></i><i></i><i></i></div><div class="eyebrow"><span class="eyebrow-line"></span> EVERY GREAT CAREER HAS A FIRST SHIP</div><h2>${needle ? "No builds match that search." : "Your first build belongs here."}</h2><p>${needle ? "Try a different search, or publish a new project." : "It doesn't need to be perfect. Share a small thing you made, the skill you practiced, and what you learned along the way."}</p><button class="button button-dark" data-action="new-post">Write your first build note <span>↗</span></button></div>`;
  const home = document.getElementById("homeBuildFeed");
  home.innerHTML = builds.length ? builds.slice(0, 2).map((build) => `<article class="news-item build-teaser"><div><h3>${escapeHtml(build.title)}</h3><div class="news-item-meta">${escapeHtml(build.level)} · ${new Date(build.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</div></div><button class="text-link" data-share-post="${escapeHtml(build.id)}">Copy link ↗</button></article>`).join("") : `<div class="build-home-empty">No posts yet. Your first shipped thing can start a conversation.</div>`;
  document.getElementById("feedCount").textContent = builds.length;
  renderLevelRoadmap();
}
function openPublishModal() {
  document.getElementById("publishForm").reset();
  document.getElementById("projectLevel").value = profile.level;
  document.getElementById("publishModal").classList.add("open");
  document.getElementById("publishModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("projectTitle").focus();
}
function closePublishModal() {
  const modal = document.getElementById("publishModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function encodeShareData(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeShareData(encoded) {
  if (!encoded || encoded.length > 12000) return null;
  try {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64 + "=".repeat((4 - base64.length % 4) % 4));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data.title !== "string" || typeof data.summary !== "string") return null;
    if (data.title.length > 120 || data.summary.length > 600) return null;
    const creator = data.creator && typeof data.creator === "object" ? data.creator : {};
    return { id: "shared", title: data.title, summary: data.summary, learning: typeof data.learning === "string" ? data.learning.slice(0, 350) : "", level: LEVELS.some((level) => level.id === data.level) ? data.level : "L2", audience: typeof data.audience === "string" ? data.audience.slice(0, 100) : "", url: safeHttpUrl(data.url), createdAt: Number(data.createdAt) || Date.now(), creator: { name: typeof creator.name === "string" ? creator.name.slice(0, 60) : "", headline: typeof creator.headline === "string" ? creator.headline.slice(0, 100) : "" } };
  } catch { return null; }
}
function shareUrl(build) {
  const creator = build.creator || profile;
  const portable = { title: build.title, summary: build.summary, learning: build.learning, level: build.level, audience: build.audience, url: build.url, createdAt: build.createdAt, creator: { name: creator.name || "", headline: creator.headline || "" } };
  return `${window.location.origin}${window.location.pathname}${window.location.search}#work=${encodeShareData(portable)}`;
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    return copied;
  }
}
async function copyBuildLink(build) {
  const copied = await copyText(shareUrl(build));
  showToast(copied ? "Share link copied. Your work is ready to travel." : "Could not copy automatically. Open this post to copy its link.");
}
function openProfileModal() {
  document.getElementById("profileNameInput").value = profile.name || "";
  document.getElementById("profileHeadlineInput").value = profile.headline || "";
  document.getElementById("profileLevelInput").value = profile.level;
  document.getElementById("profileModal").classList.add("open");
  document.getElementById("profileModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("profileNameInput").focus();
}
function closeProfileModal() {
  const modal = document.getElementById("profileModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function renderSharedProject(build) {
  sharedBuild = build;
  document.getElementById("sharedProjectRoot").innerHTML = `<div class="shared-header"><div class="eyebrow"><span class="eyebrow-line"></span> A FIELDNOTES BUILD NOTE</div><h1 class="page-title">Work worth <span class="serif-accent">sharing.</span></h1><p class="page-intro">A real project, shared in progress. Skills get stronger when the work is visible.</p></div>${renderBuildCard(build, { shared: true, creator: build.creator })}<div class="shared-actions"><button class="button button-dark" data-share-post="shared">Copy this project link <span>↗</span></button><button class="text-link" data-navigate="build">Start building your own proof ↗</button></div><p class="build-footnote">This link contains a snapshot of the project card. It does not expose the creator’s local feed or browser data.</p>`;
}
function renderLessons(query = "") {
  const needle = query.trim().toLowerCase();
  const lessons = LESSONS.filter((lesson) => (activeTrackFilter === "all" || lesson.track === activeTrackFilter)
    && (!needle || `${lesson.title} ${lesson.description} ${trackFor(lesson.track).name}`.toLowerCase().includes(needle)));
  document.getElementById("lessonCount").textContent = `${lessons.length} lesson${lessons.length === 1 ? "" : "s"}`;
  document.getElementById("lessonList").innerHTML = lessons.length ? lessons.map((lesson, index) => `<article class="lesson-row ${progress.completed.includes(lesson.id) ? "completed" : ""}" data-lesson-id="${lesson.id}" tabindex="0" role="button" aria-label="Open lesson: ${escapeHtml(lesson.title)}"><span class="lesson-number">${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.description)}</p></div><span class="lesson-meta">${trackFor(lesson.track).name.toUpperCase()} &nbsp;·&nbsp; ${lesson.duration.toUpperCase()}</span><span class="lesson-status">${progress.completed.includes(lesson.id) ? "✓" : "·"}</span></article>`).join("") : `<div class="empty-state">No lessons match that search. Try another word.</div>`;
}
function navigate(view) {
  const page = document.querySelector(`[data-page="${view}"]`);
  if (!page) return;
  if (view !== "share") history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${view}`);
  document.querySelectorAll(".view").forEach((element) => element.classList.toggle("active", element === page));
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.getElementById("breadcrumbCurrent").textContent = ({ home: "Career dashboard", learn: "L2 — L7 roadmap", build: "Build in Public", companies: "Company watchlist", share: "Shared project", playground: "AI lab", news: "AI dispatch" })[view];
  document.getElementById("sidebar").classList.remove("open");
  if (view === "learn") renderLessons(document.getElementById("globalSearch").value);
  if (view === "build") renderBuildFeed(document.getElementById("globalSearch").value);
  if (view === "companies") renderCompanyGroups();
  if (view === "news") renderNews("newsGrid", document.getElementById("globalSearch").value);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function openLesson(lessonId) {
  const lesson = LESSONS.find((item) => item.id === lessonId);
  if (!lesson) return;
  currentLesson = lesson;
  document.getElementById("modalTrack").textContent = trackFor(lesson.track).name.toUpperCase();
  document.getElementById("modalDuration").textContent = lesson.duration.toUpperCase();
  document.getElementById("modalTitle").textContent = lesson.title;
  document.getElementById("modalBody").innerHTML = `${lesson.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}<div class="lesson-callout">${escapeHtml(lesson.callout)}</div>`;
  document.getElementById("modalQuiz").innerHTML = `<strong>${escapeHtml(lesson.quiz.question)}</strong>${lesson.quiz.answers.map((answer, index) => `<button class="quiz-answer" data-answer="${index}">${escapeHtml(answer)}</button>`).join("")}<div class="quiz-feedback" aria-live="polite"></div>`;
  const completeButton = document.getElementById("completeLesson");
  completeButton.innerHTML = `${progress.completed.includes(lesson.id) ? "Completed" : "Mark lesson complete"} <span>✓</span>`;
  completeButton.disabled = progress.completed.includes(lesson.id);
  completeButton.style.opacity = completeButton.disabled ? ".7" : "1";
  const modal = document.getElementById("lessonModal");
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}
function closeLesson() { const modal = document.getElementById("lessonModal"); modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
function completeCurrentLesson() {
  if (!currentLesson || progress.completed.includes(currentLesson.id)) return;
  progress.completed.push(currentLesson.id);
  const today = new Date().toLocaleDateString("en-CA");
  if (!progress.activity.includes(today)) progress.activity.push(today);
  saveProgress(); renderProgress(); renderLessons(document.getElementById("globalSearch").value);
  updateContinueCard();
  document.getElementById("completeLesson").innerHTML = "Completed <span>✓</span>";
  document.getElementById("completeLesson").disabled = true;
  showToast("Lesson complete. A little more AI makes sense.");
}
function showToast(message) { const toast = document.getElementById("toast"); toast.textContent = message; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600); }
function timeAgo(timestamp) {
  const hours = Math.max(0, Math.floor((Date.now() - timestamp * 1000) / 3600000));
  if (hours < 1) return "JUST NOW";
  if (hours < 24) return `${hours}H AGO`;
  const days = Math.floor(hours / 24);
  return `${days}D AGO`;
}
function categoryFor(story) {
  const text = `${story.title} ${story.url || ""}`.toLowerCase();
  if (/policy|regulat|law|privacy|safety|ethic|government|copyright|jobs|labor|impact/.test(text)) return "policy";
  if (/launch|release|tool|product|app|open.source|github|build|coding|agent|startup|api/.test(text)) return "products";
  return "research";
}
function categoryLabel(category) { return ({ research: "Research & models", products: "Products & tools", policy: "People & policy" })[category] || "AI & technology"; }
function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch { return ""; }
}
function renderNews(target = "newsGrid", query = "") {
  const needle = query.trim().toLowerCase();
  const stories = allNews.filter((story) => safeHttpUrl(story.url) && (activeNewsFilter === "all" || story.category === activeNewsFilter)
    && (!needle || `${story.title} ${story.source} ${story.category}`.toLowerCase().includes(needle)));
  const element = document.getElementById(target);
  if (target === "homeNews") {
    element.innerHTML = stories.slice(0, 3).map((story) => `<article class="news-item"><div><h3><a href="${escapeHtml(story.url)}" target="_blank" rel="noreferrer">${escapeHtml(story.title)}</a></h3><div class="news-item-meta">${escapeHtml(story.source)} &nbsp;·&nbsp; ${story.evergreen ? "EVERGREEN READ" : timeAgo(story.created_at_i)}</div></div><span class="news-item-tag">${escapeHtml(categoryLabel(story.category).split(" ")[0])}</span></article>`).join("") || `<div class="empty-state">No recent headlines right now. Check back soon.</div>`;
    return;
  }
  element.innerHTML = stories.length ? stories.map((story) => `<article class="news-card"><div class="news-card-top"><span class="news-card-tag">${escapeHtml(categoryLabel(story.category))}</span><span class="news-card-score">${story.evergreen ? "GUIDE" : `↑ ${story.points || 0}`}</span></div><h3><a href="${escapeHtml(story.url)}" target="_blank" rel="noreferrer">${escapeHtml(story.title)}</a></h3><div class="news-card-meta"><span>${escapeHtml(story.source)} · ${story.evergreen ? "EVERGREEN READ" : timeAgo(story.created_at_i)}</span><a href="${escapeHtml(story.url)}" target="_blank" rel="noreferrer">Read story ↗</a></div></article>`).join("") : `<div class="empty-state">${needle ? "No stories match that search." : "No stories in this filter right now."}</div>`;
}
function setNewsStatus(message) { document.getElementById("newsStatus").innerHTML = `<span class="status-pulse"></span> ${escapeHtml(message)}`; }
async function fetchNews(force = false) {
  const cached = JSON.parse(localStorage.getItem(NEWS_CACHE_KEY) || "null");
  if (!force && cached && Date.now() - cached.fetchedAt < NEWS_CACHE_MS && Array.isArray(cached.stories)) {
    allNews = cached.stories; renderNews(); renderNews("homeNews"); setNewsStatus(`Updated ${timeAgo(cached.fetchedAt / 1000).toLowerCase()} · refreshes daily`);
    return;
  }
  setNewsStatus("Refreshing the daily dispatch…");
  const oneWeekAgo = Math.floor(Date.now() / 1000) - 7 * 86400;
  try {
    const queries = ["AI", "artificial intelligence", "machine learning"];
    const results = await Promise.all(queries.map(async (query) => {
      const url = `https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(query)}&tags=story&numericFilters=created_at_i%3E${oneWeekAgo}&hitsPerPage=12`;
      const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
      if (!response.ok) throw new Error(`News feed returned ${response.status}`);
      return response.json();
    }));
    const relevant = /\bAI\b|artificial intelligence|machine learning|\bLLM\b|language model|neural network|deep learning|generative|OpenAI|Claude|Gemini|ChatGPT|Anthropic|\bGPT[- ]?\d|transformer|diffusion model/i;
    const uniqueStories = new Map();
    for (const result of results) {
      for (const hit of result.hits || []) {
        if (!hit.title || !hit.created_at_i || !(hit.url || hit.story_url) || !relevant.test(hit.title)) continue;
        const safeUrl = safeHttpUrl(hit.url || hit.story_url);
        if (!safeUrl || uniqueStories.has(safeUrl)) continue;
        const host = new URL(safeUrl).hostname.replace(/^www\./, "");
        uniqueStories.set(safeUrl, { title: hit.title, url: safeUrl, source: host, created_at_i: hit.created_at_i, points: hit.points || 0, category: categoryFor(hit) });
      }
    }
    const stories = [...uniqueStories.values()].sort((a, b) => b.created_at_i - a.created_at_i);
    if (!stories.length) throw new Error("No recent headlines found");
    allNews = stories;
    localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), stories }));
    setNewsStatus(`Updated just now · ${stories.length} stories from the last 7 days`);
  } catch {
    if (cached && Array.isArray(cached.stories)) {
      allNews = cached.stories; setNewsStatus("Showing your last saved dispatch · live feed unavailable");
    } else {
      allNews = DEFAULT_NEWS;
      setNewsStatus("Live feed unavailable · showing a few evergreen AI reads instead");
    }
  }
  renderNews(); renderNews("homeNews");
}
function runExperiment() {
  const task = document.getElementById("promptInput").value.trim();
  if (!task) { showToast("Add a task first, then run your experiment."); document.getElementById("promptInput").focus(); return; }
  const role = document.getElementById("promptRole").selectedOptions[0].textContent;
  const lower = task.toLowerCase();
  let observation;
  if (/neural|network|learn/.test(lower)) observation = "Imagine planting seeds across a garden. You try many varieties, notice which ones thrive in each patch, then adjust where you plant next season. A neural network does something similar with patterns: it makes a prediction, checks its error, and adjusts connection weights over many examples.";
  else if (/prompt|instruction|context/.test(lower)) observation = "A prompt is like a clear project brief. The task says what to do, context says what matters, and constraints describe what to avoid. More relevant context can help, but adding vague instructions doesn't guarantee a better result.";
  else observation = `A useful first step is to make the task concrete: "${escapeHtml(task)}". Break it into one small question, name the context that matters, and decide what a helpful answer should include. Then test that same instruction with a few different examples.`;
  const wrapper = document.createElement("div");
  wrapper.className = "output-response";
  wrapper.innerHTML = `<strong>${escapeHtml(role)} · a structured example</strong><p>${observation}</p><span class="demo-note">This local demo shows how role and instructions frame a response. It does not call an AI model or send your text anywhere.</span>`;
  document.getElementById("promptOutput").replaceChildren(wrapper);
}
function updateContinueCard() {
  const levelIndex = Math.max(0, LEVELS.findIndex((level) => level.id === profile.level));
  const currentLevel = LEVELS[levelIndex];
  const nextLevel = LEVELS[Math.min(levelIndex + 1, LEVELS.length - 1)];
  document.getElementById("continueTitle").textContent = currentLevel.project;
  document.getElementById("continueDescription").textContent = currentLevel.proof;
  document.getElementById("nextLevelMeta").innerHTML = levelIndex === LEVELS.length - 1
    ? `${currentLevel.id} <span>·</span> KEEP RAISING THE BAR`
    : `${currentLevel.id} → ${nextLevel.id} <span>·</span> YOUR NEXT BUILD`;
  document.getElementById("homeLevel").textContent = currentLevel.id;
  document.getElementById("homeLevelName").textContent = currentLevel.name;
}
async function init() {
  let sessionRestoreError = null;
  authReady = !supabase;
  updateAuthButton();
  setToday();
  document.getElementById("projectLevel").innerHTML = LEVELS.map((level) => `<option value="${level.id}">${level.id} · ${escapeHtml(level.name)}</option>`).join("");
  document.getElementById("profileLevelInput").innerHTML = LEVELS.map((level) => `<option value="${level.id}">${level.id} · ${escapeHtml(level.name)}</option>`).join("");
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (data.session) await activateAccount(data.session, { render: false });
    } catch (error) {
      sessionRestoreError = error;
    }
  }
  authReady = true;
  initializeAuth();
  if (!Array.isArray(builds)) builds = [];
  if (!Array.isArray(watchlist)) watchlist = [];
  if (!profile || typeof profile !== "object") profile = { name: "", headline: "", level: "L2" };
  profile.name = typeof profile.name === "string" ? profile.name.slice(0, 60) : "";
  profile.headline = typeof profile.headline === "string" ? profile.headline.slice(0, 100) : "";
  if (!LEVELS.some((level) => level.id === profile.level)) profile.level = "L2";
  renderTracks();
  updateProfileUI();
  updateContinueCard();
  renderCompanyGroups();
  renderBuildFeed();
  renderLessons();
  fetchNews();
  const shareMatch = window.location.hash.match(/^#work=([^&]*)$/);
  if (shareMatch) {
    const shared = decodeShareData(shareMatch[1]);
    if (shared) renderSharedProject(shared);
    else document.getElementById("sharedProjectRoot").innerHTML = `<div class="build-empty"><div class="eyebrow"><span class="eyebrow-line"></span> LINK NOT AVAILABLE</div><h2>This project link couldn’t be opened.</h2><p>It may be incomplete or out of date. Head back to the feed and ask the creator for a fresh link.</p><button class="button button-dark" data-navigate="build">Explore Build in Public <span>↗</span></button></div>`;
    navigate("share");
  } else {
    const initialView = window.location.hash.slice(1);
    if (document.querySelector(`[data-page="${initialView}"]`)) navigate(initialView);
  }
  if (sessionRestoreError) showToast(`Could not restore your account session: ${sessionRestoreError.message}`);
}

document.addEventListener("click", async (event) => {
  const nav = event.target.closest("[data-view]");
  if (nav) { event.preventDefault(); navigate(nav.dataset.view); return; }
  const customNav = event.target.closest("[data-navigate]");
  if (customNav) { event.preventDefault(); navigate(customNav.dataset.navigate); return; }
  if (event.target.closest('[data-action="new-post"]')) { openPublishModal(); return; }
  if (event.target.closest("[data-close-publish]")) { closePublishModal(); return; }
  if (event.target.closest("[data-close-profile]")) { closeProfileModal(); return; }
  if (event.target.closest("[data-close-auth]")) { closeAuthModal(); return; }
  const authTab = event.target.closest("[data-auth-mode]");
  if (authTab) { setAuthMode(authTab.dataset.authMode); return; }
  const levelNav = event.target.closest("[data-level-nav]");
  if (levelNav) {
    event.preventDefault();
    const updatedProfile = { ...profile, level: levelNav.dataset.levelNav };
    try { await saveProfile(updatedProfile); }
    catch (error) { showToast(`Could not save your profile: ${error.message}`); return; }
    profile = updatedProfile;
    updateProfileUI(); updateContinueCard(); navigate("learn");
    return;
  }
  const setLevel = event.target.closest("[data-set-level]");
  if (setLevel) {
    const updatedProfile = { ...profile, level: setLevel.dataset.setLevel };
    try { await saveProfile(updatedProfile); }
    catch (error) { showToast(`Could not save your profile: ${error.message}`); return; }
    profile = updatedProfile;
    updateProfileUI(); updateContinueCard(); renderTracks();
    showToast(`${profile.level} set as your current skill level.`);
    return;
  }
  const followCompany = event.target.closest("[data-follow-company]");
  if (followCompany) {
    const companyId = followCompany.dataset.followCompany;
    watchlist = watchlist.includes(companyId) ? watchlist.filter((id) => id !== companyId) : [...watchlist, companyId];
    localStorage.setItem(localDataKey(WATCHLIST_KEY), JSON.stringify(watchlist));
    renderCompanyGroups();
    showToast(watchlist.includes(companyId) ? `${COMPANIES.find((company) => company.id === companyId).name} added to your watchlist.` : "Removed from your watchlist.");
    return;
  }
  const sharePost = event.target.closest("[data-share-post]");
  if (sharePost) {
    const build = builds.find((item) => item.id === sharePost.dataset.sharePost) || (sharedBuild && sharePost.dataset.sharePost === "shared" ? sharedBuild : null);
    if (build) void copyBuildLink(build);
    return;
  }
  const removeBuild = event.target.closest("[data-remove-build]");
  if (removeBuild) {
    builds = builds.filter((build) => build.id !== removeBuild.dataset.removeBuild);
    localStorage.setItem(localDataKey(BUILDS_KEY), JSON.stringify(builds));
    renderBuildFeed(); updateProfileUI();
    showToast("Build removed from your local feed.");
    return;
  }
  const trackNav = event.target.closest("[data-track-nav]");
  if (trackNav) { event.preventDefault(); activeTrackFilter = trackNav.dataset.trackNav; navigate("learn"); renderLessons(); document.querySelectorAll("[data-track-filter]").forEach((button) => button.classList.toggle("selected", button.dataset.trackFilter === activeTrackFilter)); return; }
  const trackCard = event.target.closest("[data-open-track]");
  if (trackCard) { activeTrackFilter = trackCard.dataset.openTrack; navigate("learn"); document.querySelectorAll("[data-track-filter]").forEach((button) => button.classList.toggle("selected", button.dataset.trackFilter === activeTrackFilter)); return; }
  const filter = event.target.closest("[data-track-filter]");
  if (filter) { activeTrackFilter = filter.dataset.trackFilter; document.querySelectorAll("[data-track-filter]").forEach((button) => button.classList.toggle("selected", button === filter)); renderLessons(document.getElementById("globalSearch").value); return; }
  const newsFilter = event.target.closest("[data-news-filter]");
  if (newsFilter) { activeNewsFilter = newsFilter.dataset.newsFilter; document.querySelectorAll("[data-news-filter]").forEach((button) => button.classList.toggle("selected", button === newsFilter)); renderNews("newsGrid", document.getElementById("globalSearch").value); return; }
  const lessonRow = event.target.closest("[data-lesson-id]");
  if (lessonRow) { openLesson(lessonRow.dataset.lessonId); return; }
  if (event.target.closest("[data-close-modal]")) { closeLesson(); return; }
  const answer = event.target.closest("[data-answer]");
  if (answer && currentLesson) {
    const correct = Number(answer.dataset.answer) === currentLesson.quiz.correct;
    document.querySelectorAll(".quiz-answer").forEach((button) => { button.disabled = true; if (Number(button.dataset.answer) === currentLesson.quiz.correct) button.classList.add("correct"); });
    if (!correct) answer.classList.add("incorrect");
    document.querySelector(".quiz-feedback").textContent = correct ? currentLesson.quiz.feedback : "Not quite. The highlighted answer is the best fit.";
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); document.getElementById("globalSearch").focus(); }
  if (event.key === "Escape") { closeLesson(); closePublishModal(); closeProfileModal(); document.getElementById("sidebar").classList.remove("open"); }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-lesson-id],[data-open-track]")) { event.preventDefault(); event.target.click(); }
});
document.getElementById("globalSearch").addEventListener("input", (event) => {
  const search = event.target.value;
  const newsIsActive = document.getElementById("newsView").classList.contains("active");
  const buildsAreActive = document.getElementById("buildView").classList.contains("active");
  if (search.trim() && !newsIsActive && !buildsAreActive) navigate("learn");
  if (document.getElementById("learnView").classList.contains("active")) renderLessons(search);
  if (newsIsActive) renderNews("newsGrid", search);
  if (buildsAreActive) renderBuildFeed(search);
  if ((event.metaKey || event.ctrlKey) && event.key === "k") event.target.focus();
});
document.getElementById("completeLesson").addEventListener("click", completeCurrentLesson);
document.getElementById("refreshNews").addEventListener("click", () => fetchNews(true));
document.getElementById("runPrompt").addEventListener("click", runExperiment);
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("editProfile").addEventListener("click", openProfileModal);
document.getElementById("authButton").addEventListener("click", openAuthModal);
document.getElementById("authForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) { setAuthStatus("Account sign-in is not configured for this deployment.", "error"); return; }
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const submit = document.getElementById("authSubmit");
  submit.disabled = true;
  setAuthStatus(authMode === "signup" ? "Creating your account…" : "Signing in…");
  try {
    if (authMode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}${window.location.pathname}` },
      });
      if (error) throw error;
      if (data.session) {
        await activateAccount(data.session);
        updateAuthDialog();
        setAuthStatus("Your account is ready. Edit your creator profile to add a name and headline.");
      } else {
        setAuthStatus("Account created. Check your email to confirm the address, then sign in.");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await activateAccount(data.session);
      updateAuthDialog();
      setAuthStatus("You’re signed in. Your account profile is ready.");
    }
  } catch (error) {
    if (authUser) updateAuthDialog();
    setAuthStatus(error.message || "Account request failed. Please try again.", "error");
  } finally {
    submit.disabled = false;
  }
});
document.getElementById("signOutButton").addEventListener("click", async () => {
  const button = document.getElementById("signOutButton");
  button.disabled = true;
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    activateGuestWorkspace();
    updateAuthDialog();
    setAuthStatus("You’re signed out. Your guest profile is still on this browser.");
  } catch (error) {
    setAuthStatus(`Could not sign out: ${error.message}`, "error");
  } finally {
    button.disabled = false;
  }
});
document.getElementById("publishForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title") || "").trim();
  const summary = String(form.get("summary") || "").trim();
  const urlInput = String(form.get("url") || "").trim();
  const url = urlInput ? safeHttpUrl(urlInput) : "";
  if (!title || !summary) { showToast("Add a project title and a short description first."); return; }
  if (urlInput && !url) { showToast("Project links must use http or https."); return; }
  const build = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    summary,
    learning: String(form.get("learning") || "").trim(),
    level: LEVELS.some((level) => level.id === form.get("level")) ? String(form.get("level")) : profile.level,
    audience: String(form.get("audience") || "").trim(),
    url,
    createdAt: Date.now(),
  };
  builds = [build, ...builds];
  try { localStorage.setItem(localDataKey(BUILDS_KEY), JSON.stringify(builds)); }
  catch { builds.shift(); showToast("This browser couldn't save the post. Free up local storage and try again."); return; }
  closePublishModal(); renderBuildFeed(); updateProfileUI(); navigate("build");
  void copyBuildLink(build);
});
document.getElementById("profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const updatedProfile = {
    name: String(form.get("name") || "").trim().slice(0, 60),
    headline: String(form.get("headline") || "").trim().slice(0, 100),
    level: LEVELS.some((level) => level.id === form.get("level")) ? String(form.get("level")) : "L2",
  };
  try { await saveProfile(updatedProfile); }
  catch (error) { showToast(`Could not save your profile: ${error.message}`); return; }
  profile = updatedProfile;
  closeProfileModal(); updateProfileUI(); updateContinueCard(); renderBuildFeed();
  showToast("Your creator profile is updated.");
});
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("fieldnotes-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
window.addEventListener("hashchange", () => {
  const shareMatch = window.location.hash.match(/^#work=([^&]*)$/);
  if (shareMatch) {
    const shared = decodeShareData(shareMatch[1]);
    if (shared) renderSharedProject(shared);
    else document.getElementById("sharedProjectRoot").innerHTML = `<div class="build-empty"><div class="eyebrow"><span class="eyebrow-line"></span> LINK NOT AVAILABLE</div><h2>This project link couldn’t be opened.</h2><p>It may be incomplete or out of date. Head back to the feed and ask the creator for a fresh link.</p><button class="button button-dark" data-navigate="build">Explore Build in Public <span>↗</span></button></div>`;
    navigate("share");
    return;
  }
  const view = window.location.hash.slice(1);
  if (document.querySelector(`[data-page="${view}"]`)) navigate(view);
});
if (localStorage.getItem("fieldnotes-theme") === "dark") document.body.classList.add("dark");
void init();
