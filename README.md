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

Create a project card with a title, a description of the problem and approach, the skill level you practiced, what you learned, and an optional demo or code URL. You can also add a creator name and headline, and identify teams you hope to learn from. Guest profiles remain on the current browser. When account sign-in is configured, the creator profile is saved to the signed-in Supabase account and can be retrieved on another device.

Each post can produce a **portable share link** containing a snapshot of that one project card. Anyone with the link can open the project on the Fieldnotes site. The feed itself is not a public directory: project posts and learning activity remain account-scoped in the current browser and are not synced to the server.

### Personalize your profile with an account

When Supabase is configured, Fieldnotes offers email/password sign-up and sign-in. Supabase Auth manages credentials and sessions; Fieldnotes never stores a raw password. A private `profiles` table stores the creator name, headline, and selected level. Row-level security lets an authenticated user read or update only their own profile. Guest use remains available if account configuration is absent.

### Explore teams and opportunities

The company watchlist groups AI labs and startups, product and developer companies, and enterprise platforms. It links to each company’s careers page and lets you keep a personal shortlist in your browser. This is a research aid: Fieldnotes does not send your work to companies, notify recruiters, or claim that an employer has viewed your profile.

### Keep up with AI news

The daily dispatch retrieves recent AI-related stories through the public Hacker News Algolia Search API. It refreshes on request, caches results in the browser for up to 24 hours, and includes evergreen reading when live headlines are unavailable. Fieldnotes links to the original sources; it does not republish article text. Community-submitted headlines are not endorsements, so follow the source link and use your own judgment.

### Experiment without an API key

The AI lab is a small, local prompt-structure demonstration. Change the role and task to see how instructions shape a sample response. It is **not connected to a live AI model**, and the text entered in that demo is not sent to an AI service.

## Privacy and current limitations

Fieldnotes is a static front end with optional managed authentication and profile storage. It does not have a centralized feed or employer-discovery service.

- Without Supabase configuration, profile and app data stay in browser `localStorage` and the app works in guest mode.
- With Supabase configured, account credentials and the creator profile are managed by Supabase. Learning progress, theme, company watchlist, and project feed remain in browser `localStorage`, namespaced by account ID; these are not synced across devices.
- A share URL contains a snapshot of one post plus its creator name and headline in the URL fragment. It does not contain the account email, account ID, or credentials. The fragment is not sent in the web request to the server, but anyone you give the URL to can read its project details and included creator information.
- Sharing a post does not publish your local feed or send anything to an employer.
- News is fetched from the public Hacker News Algolia API. There is no API key or account required.
- The prompt lab is illustrative and does not call a model or transmit prompt text.
- The Supabase URL and publishable key are public client configuration. Never put a Supabase `service_role` key in frontend code or Vite environment variables; access is protected by the table's row-level security policies.

A truly shared searchable feed, employer discovery, cross-device sync for projects and learning activity, and analytics remain out of scope and would need additional backend features and explicit privacy controls.

## Run locally

Install dependencies and start the Vite development server:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Then visit [http://localhost:5173](http://localhost:5173). If the Supabase variables are left blank or unset, the site runs in guest mode; account actions display a configuration notice.

### Configure Supabase accounts

1. Create a Supabase project and enable the Email provider in Authentication settings.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. It creates the private profile table and owner-only row-level security policies.
3. Set the Supabase Site URL and allowed redirect URLs for your local development URL and deployed Fieldnotes URL. Keep email confirmation enabled if you want verified addresses.
4. Put the project URL and **publishable** client key in `.env.local`:

   ```dotenv
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-public-publishable-key
   ```

5. Add those same two variables to the Vercel project's environment settings and redeploy to enable accounts on the hosted app.

The publishable key is intended to be visible to browsers; the RLS policies are the access boundary. Do not use a secret or `service_role` key here.

Create a production build with:

```sh
npm run build
```

## Deployment

The current public deployment is [Fieldnotes on Vercel](https://0x1elliot-solid-umbrella.vercel.app). Vercel detects the Vite project and publishes the generated `dist/` directory. Account features are available in a deployment only when the Supabase URL and publishable key are configured for that environment.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | App shell, navigation, curriculum, publishing forms, and views. |
| `styles.css` | Responsive visual design, layout, and light/dark themes. |
| `app.js` | Learning content, L2–L7 roadmap, local workspace persistence, account auth/profile integration, publishing and share links, company list, and daily news. |
| `supabase/schema.sql` | Profiles table and owner-only row-level security policies. |
| `.env.example` | Names of the public Supabase configuration variables. |
| `package.json` | Vite development/build scripts and Supabase client dependency. |

## Contributing

Fieldnotes is designed to be easy to run and modify. Keep contributions focused, preserve guest mode, never expose privileged credentials, and describe user-facing behavior and privacy implications in pull requests.

For a quick JavaScript syntax and whitespace check:

```sh
node --check app.js
npm run build
git diff --check
```
