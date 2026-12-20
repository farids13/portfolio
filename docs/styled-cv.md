# Styled CV — HTML / Print

- Preview route: `/cv/styled`.
- Print using **Print / Save as PDF**. Choose A4, 100% scale, no browser headers/footers.
- The portfolio download button offers two choices: direct ATS DOCX download and a new-tab styled CV preview (`/cv/styled`), whose toolbar provides both **Download PDF** and **Print / Save as PDF**.
- Final styled PDF: `public/assets/cv/CV_Farid_Satria_2026.pdf` (4 A4 pages, exported from the local production `/cv/styled` route with Chromium/Edge headless, browser headers/footers disabled). Regenerate this asset after CV content or layout changes; do not use `generate:cv`, which produces the older summarized text-only PDF.
- `/cv/styled` is linked from the download choices and remains noindex, not an authenticated/private route. No editing controls are exposed; print controls appear only on the CV preview.
- Full CV content: `data/cv-full.json`, extracted verbatim from the supplied DOCX using `python3 scripts/extract-cv-content.py`. Do not substitute summarized portfolio content for the full CV. Contact URL uses the portfolio's current domain.
- Layout: `app/cv/styled/page.tsx`.
- Print/screen styling: `app/cv/styled/resume.module.css`.
- Original ATS DOCX asset: `public/assets/cv/CV_Farid_Satria_2026.docx`, moved unchanged from the repository root.
- Portrait: `public/assets/cv/portrait.png`, cropped from page 1 of the owner's PDF reference.

The HTML follows the supplied PDF's monochrome header, circular photograph, contact row, and divided two-column layout. The old PDF is an image-based reference and has not been overwritten. Unlike that outdated PDF, HTML content uses the current 2026 portfolio data and `www.difast.my.id`.

The supplied DOCX still contains `www.satria-dev.my.id`; it is preserved verbatim as requested, not automatically synchronized.

`PaginatedResume.tsx` measures paragraph heights after fonts and the portrait load, then fills each A4 column to its available height before continuing onto a new sheet. There is no fixed page count or manual split by section. Headings are kept with their following paragraph where space permits. Screen preview preserves the A4 width (horizontal scrolling on small screens) to keep measurements consistent with print. Each sheet has a footer/page number and an explicit print page break. All 65 non-empty DOCX paragraphs remain in extracted data, including all 29 work-experience and 18 project paragraphs; identity/contact paragraphs are represented by the header. Verify pagination in a browser before distributing the exported PDF. The original root PDF and the previously generated downloadable PDF are not overwritten by these HTML changes.
