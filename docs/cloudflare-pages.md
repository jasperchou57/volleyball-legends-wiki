# Cloudflare Pages deployment

- Project: `volleyball-legends-wiki`
- Git source: `jasperchou57/volleyball-legends-wiki`, branch `main`
- Build: `npm run build`; output: `out`; Node: `.node-version`
- Canonical host: `https://www.volleyballlegends.wiki`
- GitHub app: Cloudflare Workers and Pages, with this repository explicitly included under **Only select repositories**. Public read-only access alone does not enable repository push events.
- The former Vercel Git auto-deployment is disabled by `vercel.json`; releases are verified on Pages.

The site uses Next.js static export. Search and the spin-budget query reader run in the browser. Comparison and saved-plan storage retain their existing behavior and localStorage keys.

The postbuild scripts generate HTTP redirects from Next's route metadata, retain a top-level 404 page, set JSON and PNG response types, and check the exported files. The Pages preview hosts carry `X-Robots-Tag: noindex`; the production host retains its existing canonical URLs and metadata.

After pushing a release, confirm the production `/deployment.json` matches the pushed commit and expected codes revision, then check `/api/code-status`, the visible codes and rewards, search, and tool links. A successful Git push or build alone is insufficient to acknowledge an automated publication.

Game announcements continue through the configured local Codex collector and its isolated publication clone. Pages builds from Git without receiving local ChatGPT, Discord or Cloudflare credentials. The collector reads `hosting.json` and verifies the public commit marker and visible codes instead of the old Vercel deployment status. Brixumi remains paused under its existing publication policy.

Hosting changes must preserve the Codes title, description and H1, the existing domain and paths, and real content/verification timestamps. A hosting migration does not advance game-content freshness dates.
