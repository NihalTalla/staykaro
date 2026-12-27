# AGENTRIXS corporate website

This workspace contains a dependency-free static site generator. Pages are emitted as HTML files so each route has meaningful content and metadata in its initial response; page content does not depend on client-side route replacement.

Edit `home.mjs` for the homepage and partner list, `build.mjs` for shared layouts and page templates, and `routes.json` for route copy and policies. Browser interactions live in `main.js`. Run the build after editing source files to regenerate the HTML in `dist/`. VS Code Live Server is configured to serve `dist/`.

## Build

Requires Node.js 18 or later.

```sh
npm run build
```

The site is generated into `dist/`. Set `SITE_URL` to the approved public origin before a production build to emit absolute canonical URLs, `sitemap.xml`, and the matching sitemap entry in `robots.txt`:

```sh
SITE_URL=https://approved-domain.example npm run build
```

Deploy the contents of `dist/` to a static host that serves each directory's `index.html` for its trailing-slash route.

## Launch inputs still needed

- Approved company domain, for canonical URLs and sitemap generation.
- The supplied workplace video runs as a muted looping homepage background; the original SVG artwork is its poster/fallback.
- Approved contact address and working enquiry/beta registration handling. This static prototype does not collect or submit personal data.
- Verified AI Caller feature, integration, use-case, screenshot, and beta registration information.
- Approved legal copy, final identity, and deployment/analytics settings.

GPTBot is disallowed in `robots.txt` pending a company decision. OAI-SearchBot and ChatGPT-User are allowed, independently of GPTBot.
