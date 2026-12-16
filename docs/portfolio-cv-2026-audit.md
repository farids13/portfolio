# Portfolio CV 2026 Sync

## Scope

Portfolio content is synchronized with the finalized CV profile provided by the owner. Career metrics are owner-provided, not independently audited business results. Wedding, Firestore workflows, and the personal roadmap dashboard are outside this change.

## Audit and Changes

| Area | Previous state | Updated state |
| --- | --- | --- |
| Hero / biography | Generic Full Stack Developer; no detailed career summary | Senior Full-Stack, Back-End & AI-Native Software Engineer; South Jakarta; localized 2026 biography |
| Experience counter | 4 years | 6+ years |
| Work history | No dedicated work history section | Five roles, latest first; January 2025–December 2026 IFSS-2 technical lead role first |
| Project content | Duplicated title/image arrays in two carousel components | Shared project data, IFSS-2 first, followed by Ano POS, ISMAYA+, AI R&D, and infrastructure tooling |
| Ano POS | Generic project title | Independent Google Play product; March 2024–Present; offline-first stack and capabilities |
| ISMAYA+ | Generic backend project title | Formerly FOOMA; 500K+ downloads and 4.4-star rating; 2022–2023 |
| Skills / tools | Logo lists only | Existing logo UI retained, versioned labels updated, plus five comprehensive skill categories |
| Education | No dedicated section | UNESA degree, GPA, robotics, certification, KRPAI recognition |
| Localization | Generic ID/EN bio; missing English navigation keys | Updated ID/EN content, section labels, experience/CV labels, shared localized project/work data |
| Metadata | Generic title/description | Updated title/description, homepage canonical/OpenGraph/Twitter, Person/ProfilePage JSON-LD |
| CV | Google Drive folder of unverified contents | Local PDF generated from the shared 2026 content |

The audit did not find `Surabaya, East Java`, medical analysis/INA-CBG/`code-expert` portfolio entries, or the old March–November 2024 project dates in the scanned application content. Surabaya remains correctly present as the university's location/name.

## Content Sources

- `data/portfolio.ts`: profile, work history, featured projects, categorized skills, education.
- `public/locales/en.json` and `public/locales/id.json`: translated biography and interface labels.
- `data/skills.json` and `data/additional-skills.json`: existing skill logo carousels.

## Downloadable CV

The original finalized CV attachment was not available in the repository. `public/cv/farid-satria-cv-2026.pdf` is a new English PDF generated from the owner's supplied content, not a retrieved or verified copy of the former Drive document.

Regenerate after changing shared content:

```sh
npm run generate:cv
```

The generator uses TypeScript already declared in the project; it adds no PDF dependency and uploads no personal data. The production download URL is `https://www.difast.my.id/cv/farid-satria-cv-2026.pdf`. It becomes available on that domain after deployment.

## UI Preservation

Existing background colors, primary/lime accents, photography, skill logo carousels, project hover/slideshow interactions, contact form, and language-switch mechanism are retained. Additional content uses matching dark cards and responsive grids. AI/infrastructure projects use text-based gradient artwork rather than invented screenshots.

The interactive homepage is extracted into `HomePortfolio.tsx` so the route can export server-side metadata without changing its client interactions. Canonical and social metadata are scoped to the homepage rather than assigned to wedding/database routes.
