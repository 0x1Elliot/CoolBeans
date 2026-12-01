# Fieldnotes

**Build AI skills. Show your work. Grow toward your next great role.**

Fieldnotes is a free, open-source learning and career-building hub for people who want to work with AI—from curious beginners to experienced builders and team leaders. It connects a practical **L2–L7 skill path** with hands-on lessons and a **Build in Public portfolio**, so learning can turn into visible, explainable proof of work.

The experience takes inspiration from the professional network and project portfolio: career direction and creator context meet honest build notes, demos, and code. Its focus is progress you can show—not claims of certification, guaranteed employment, or automatic access to employers.

**Try Fieldnotes:** [0x1elliot-solid-umbrella.vercel.app](https://0x1elliot-solid-umbrella.vercel.app)

## Who it is for

- People starting to explore AI who want a grounded, jargon-light entry point.
- Professionals who want to use AI more thoughtfully in their day-to-day work.
- Developers and product builders learning to prototype, evaluate, and ship AI features.
- Experienced practitioners who want to communicate technical judgment, product outcomes, or team-level impact.
- Anyone who wants a public body of work to support conversations with peers, hiring teams, and potential collaborators.

## The Fieldnotes path: L2 to L7

The roadmap treats career growth as a series of practical capabilities. Choose a current level, learn a concept, make or improve something, and share evidence of what you can do. Levels are **Fieldnotes’ self-assessed learning framework**—not job grades, a formal assessment, or an industry credential.

| Level | Focus | Example proof of work |
| --- | --- | --- |
| **L2 · AI Explorer** | Understand the basics, select appropriate tools, and explain what AI can and cannot do. | A clearly scoped problem and a thoughtful AI-assisted workflow. |
| **L3 · AI Practitioner** | Make AI workflows repeatable and check the quality of their outputs. | A documented workflow with examples, checks, and limitations. |
| **L4 · AI Builder** | Prototype and ship a useful AI-enabled feature for a real user need. | A working demo, code or design notes, and test cases. |
| **L5 · AI Engineer** | Improve reliability with evaluation, retrieval, tool use, privacy, and failure planning. | A tested system with documented tradeoffs and safeguards. |
| **L6 · AI Product Engineer** | Own a feature end to end and connect delivery to user and product outcomes. | A shipped improvement supported by feedback, metrics, and iteration. |
| **L7 · AI Leader** | Guide responsible AI direction and help teams scale their impact. | A team-level strategy or system with outcomes and lessons learned. |

These are directions for learning, not gates. Start where you are, move at your own pace, and use projects to show the skills relevant to the work you want to do.

## What you can do

### Learn by building

The guided curriculum contains 12 short lessons across three tracks:

- **AI fluency:** foundational concepts, machine learning, neural networks, and language models.
- **AI engineering:** coding fundamentals, AI-assisted programming, Python, APIs, and tools.
- **Product and impact:** choosing an appropriate AI use case, prototyping, responsible design, and iteration.

Lessons include short explanations and knowledge checks. Progress, completed lessons, and learning streaks help you keep track of your own practice.

### Publish work in public

Create a project card with a title, a description of the problem and approach, the skill level you practiced, what you learned, and an optional demo or code URL. You can also add a creator name and headline, and identify teams you hope to learn from. The intent is to make the work—and the thinking behind it—easy to discuss and share.

Each post can produce a **portable share link** containing a snapshot of that one project card. Anyone with the link can open the project on the Fieldnotes site. The feed itself is not a public directory: in this static version, posts and profile details are saved only in the current browser.

### Explore teams and opportunities

The company watchlist groups AI labs and startups, product and developer companies, and enterprise platforms. It links to each company’s careers page and lets you keep a personal shortlist in your browser. This is a research aid: Fieldnotes does not send your work to companies, notify recruiters, or claim that an employer has viewed your profile.

### Keep up with AI news

The daily dispatch retrieves recent AI-related stories through the public Hacker News Algolia Search API. It refreshes on request, caches results in the browser for up to 24 hours, and includes evergreen reading when live headlines are unavailable. Fieldnotes links to the original sources; it does not republish article text. Community-submitted headlines are not endorsements, so follow the source link and use your own judgment.

### Experiment without an API key

The AI lab is a small, local prompt-structure demonstration. Change the role and task to see how instructions shape a sample response. It is **not connected to a live AI model**, and the text entered in that demo is not sent to an AI service.

## Privacy and current limitations

Fieldnotes is intentionally a small, static MVP. It has no account system, backend, centralized feed, or employer-discovery service.

- Learning progress, profile, theme, company watchlist, and published feed are stored in browser `localStorage`; they are not synced across devices or browsers.
- A share URL contains a snapshot of one post in the URL fragment. The fragment is not sent in the web request to the server, but anyone you give the URL to can read the included project details and creator profile.
- Sharing a post does not publish your local feed or send anything to an employer.
- News is fetched from the public Hacker News Algolia API. There is no API key or account required.
- The prompt lab is illustrative and does not call a model or transmit prompt text.

Accounts, a truly shared searchable feed, employer discovery, cross-device sync, and analytics would require a backend and clear consent and privacy controls. The current version does not imply those capabilities.

## Run locally

No build step, package installation, environment variables, or API keys are needed. Serve the repository root with any static web server:

```sh
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deployment

The current public deployment is [Fieldnotes on Vercel](https://0x1elliot-solid-umbrella.vercel.app). The app is static and can be hosted on any static-site service by deploying the repository root; no build command or generated output directory is required.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | App shell, navigation, curriculum, publishing forms, and views. |
| `styles.css` | Responsive visual design, layout, and light/dark themes. |
| `app.js` | Learning content, L2–L7 roadmap, browser persistence, publishing and share links, company list, and daily news. |

## Contributing

Fieldnotes is designed to be easy to run and modify. Keep contributions focused, preserve the no-key static setup unless a change explicitly requires a backend, and describe user-facing behavior and privacy implications in pull requests.

For a quick JavaScript syntax and whitespace check:

```sh
node --check app.js
git diff --check
```
