# Utkarsh Jadhav — Personal Portfolio

A responsive, editorial-style portfolio built with the existing Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion and Lucide React stack.

## Run locally

Requires Node.js 20.9 or newer.

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000.

## Production build

\`\`\`bash
npm run build
npm start
\`\`\`

## Profile photograph

The approved original profile photograph was not present in the repository or the files available during this update. No substitute or generated portrait is used.

When you have the original photo ready, place a copy here:

\`public/images/utkarsh-profile.webp\`

Keep the original file unchanged. Update the portrait area in \`components/portfolio.tsx\` to render that asset using a 4:5 crop, \`object-fit: cover\`, and a carefully tuned \`object-position\`. Do not commit a different person's image or an AI-generated replacement.

## Content maintenance

- All supplied portfolio content is maintained in \`lib/portfolio-data.ts\`.
- Page structure and interactions are in \`components/portfolio.tsx\`.
- Design tokens and responsive styling are in \`app/globals.css\`.
- Experience entries preserve the supplied employment labels, dates and organization names.
- The detailed brief's itemized experience entries resolve to 24 distinct roles when the three Techfest roles are kept separate, while its final checklist says 23. All itemized roles are retained pending owner review.
- Entries with incomplete issuer/date/description details display only the information supplied.
- Certificate image previews are not shown because the referenced original certificate image files were not present in the repository at implementation time.

## Contact form behaviour

The contact form performs browser-side required-field and email validation, then prepares a message in the visitor's default email application addressed to \`uttax3007@gmail.com\`. It does **not** submit to a website backend or store messages. Configure a real email provider and server-side validation before describing it as a server-submitted form.

## SEO

Set \`NEXT_PUBLIC_SITE_URL\` in the deployment environment to the exact production URL. This enables the absolute sitemap URL and the sitemap reference in \`robots.txt\`. Do not set it to a guessed domain.

## Deploy to Vercel

1. Import \`uttax3007-lgtm/utkarsh-jadhav-portfolio\` into Vercel.
2. Select the portfolio update branch for preview, then merge it to \`main\` after review.
3. Keep the framework preset as Next.js and use the default build command \`npm run build\`.
4. Add \`NEXT_PUBLIC_SITE_URL\` with the verified production URL.
5. Add the approved profile photo and any original certificate images before claiming the gallery/photo requirements are complete.
6. Verify navigation, contact mailto behaviour, mobile layout, metadata and the production build.

No deployment is claimed by this repository update.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4 / custom CSS
- Framer Motion
- Lucide React

## Accuracy notes

This portfolio intentionally avoids invented testimonials, metrics, certificate IDs, proficiency percentages, employer verification claims and social profile URLs. LinkedIn destination was not supplied, so the site does not guess one. A resume download is not shown because a resume file was not supplied.
