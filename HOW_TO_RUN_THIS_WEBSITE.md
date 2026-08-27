# HOW TO RUN THE WEBSITE ON THE OTHER PC

This is a Next.js (TypeScript + Tailwind) project. The live site is
https://vindhyabhavan.ae, deployed on Vercel with the domain on
Hostinger.

## What is in this folder

```
app/                 Next.js App Router pages and layouts
components/          Reusable React components
lib/                 Shared utilities and constants
public/              Static images, favicon, robots.txt, etc.
package.json         Dependency list, npm scripts
package-lock.json    Exact dependency versions (do not delete)
next.config.ts       Next.js config
tsconfig.json        TypeScript config
vercel.json          Vercel deployment config
eslint.config.mjs    Linter rules
postcss.config.mjs   PostCSS / Tailwind hook
README.md            Project notes from the original build
LIGHTHOUSE.md        Performance audit notes
.gitignore           Files git ignores
vindhyabhavan-website-upload.zip   The static export zip used for
                     the initial Hostinger upload, kept as a backup
```

## What is NOT in this folder (intentionally)

```
node_modules/   Hundreds of MB of npm packages. Auto-regenerates
                when you run `npm install` below.
.next/          Next.js build output. Auto-regenerates on build.
out/            Static export output. Auto-regenerates on build.
.git/           Git history. The team can re-init or pull from
                their own remote if they want version control.
.vercel/        Vercel CLI link data. Re-runs on `vercel link`.
```

## To run it locally on the other PC

```
Open Terminal, then:

   cd "~/Desktop/Vidhya Bhawan Handover/06_website"
   npm install
   npm run dev

This starts the site at http://localhost:3000.
Edit any file in app/ or components/ and the browser auto-reloads.
```

Prerequisites the other PC needs (install once, free):

```
Node.js 18 or later     Download from https://nodejs.org
                        (or `brew install node` on Mac with Homebrew)
A code editor           VS Code is what the original build used:
                        https://code.visualstudio.com
```

## To deploy changes to the live site

The live deployment is already linked to a Vercel project. Two ways
to push a change:

```
Option A (easiest)
   1. Drag the project folder into https://vercel.com/new
   2. Sign in with the Vercel account already linked to the site
   3. Vercel auto-detects Next.js and deploys
   4. Production URL stays the same: https://vindhyabhavan.ae

Option B (CLI, if Vercel CLI is installed)
   cd "~/Desktop/Vidhya Bhawan Handover/06_website"
   npx vercel link        (only first time, links to existing project)
   npx vercel             (deploys preview)
   npx vercel --prod      (deploys to production)
```

## What to ask Claude when working on the website

The next Claude on the team's PC has full access to this folder.
You can ask it things like:

```
- "Update the About page on the website with the brand story
   from 06_BRAND_STORY.md in the parent folder."
- "Add a Menu page to the website with the dishes from
   01_content_pack/02_*.md."
- "Replace the placeholder food images on the home page with the
   4 hero shots from 03_hero_food_shots/."
- "Add a contact form that opens WhatsApp to +971 56 858 0788."
- "Run npm run build and tell me if there are errors."
- "Audit the website with Lighthouse and tell me what to improve."
```

Claude can read every file in this folder, edit them, run npm in
the Cowork sandbox, and deploy via the browser tools.

## Notes from the original build

- The site is set up as STATIC EXPORT (next.config.ts has
  `output: 'export'`) so it can also be uploaded to Hostinger
  directly as plain HTML. The zip in this folder is that static
  build.
- Tailwind CSS is the styling system. Brand colours are defined
  in the Tailwind config, matching the brand palette in
  02_BRAND_GUIDELINES.md (deep maroon, lotus red, saffron, cream).
- Fonts are loaded from Google Fonts (Playfair Display for serif
  headlines, Inter for body). Replace with self-hosted DejaVu if
  the team prefers no external font requests.
- See README.md in this same folder for the build-specific notes
  from the original session.

End of How to Run.
