# Fieldnotes

Fieldnotes helps people build AI skills, show their work, and grow toward a great role. Think career community meets project portfolio: a practical L2–L7 skill path, hands-on learning, a Build in Public feed, and a watchlist of teams to learn from.

## Run locally

No build step, package installation, or API key is required. Serve the repository root with any static web server. For example:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## What’s inside

- **L2–L7 skill roadmap:** six self-assessed stages from AI Explorer through AI Leader, each with skills to practice, project prompts, and proof to share. These are Fieldnotes’ learning levels, not an industry credential.
- **Build in Public:** publish a project note with its level, the problem it addresses, lessons learned, audience tags, and an optional demo or code link. Posts are saved in this browser and each one gets a portable, copyable share link.
- **Creator profile:** add your name, role headline, and current level; those details are included with a shared project snapshot.
- **Company watchlist:** explore careers pages from AI startups, product companies, and enterprise platforms. The watchlist is personal; Fieldnotes does not send posts to employers or imply they are viewing your profile.
- **Hands-on curriculum and AI lab:** keep the existing short lessons, quizzes, progress tracking, and local prompt-structure demo.
- **Daily dispatch:** recent AI stories from the public Hacker News Algolia Search API. Headlines are cached in the browser for 24 hours, with manual refresh and evergreen fallback links. No key is required.
- **Responsive interface:** desktop and mobile layouts, with an optional dark theme.

### Sharing and publishing

This is a static, no-backend MVP. Your feed and profile stay in the current browser. A share link contains a bounded snapshot of one project card in its URL fragment, so it can be opened by anyone with the same Fieldnotes site URL; that fragment is not sent to the web server. The link does not expose your local feed or publish it to a global directory. A multi-user public feed, accounts, employer discovery, or analytics would require a backend and explicit privacy controls.

The news view links to original sources; it displays headlines and metadata, not article content. Stories are community-submitted, so use the source links to assess context and reliability.

## Project structure

- `index.html` — app layout and views
- `styles.css` — responsive visual design and themes
- `app.js` — skill ladder, local creator feed, portable project links, curriculum, and news feed
