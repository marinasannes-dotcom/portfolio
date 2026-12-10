# marinasannes.com

Marina Sannes's marketing and communications portfolio. Static site on GitHub Pages (custom domain in `CNAME`). No build step and no framework: plain HTML, one shared stylesheet (`styles.css`) and a little vanilla JS (`main.js`).

## Work rules
- Design source: Claude Design canvas "marinasannes.com V10 mock" (https://claude.ai/artifact/3adbHUTUQgApzLb6W4TbqS, version 1796323048-83f0). Every page matches its canvas page in layout, copy, spacing and behavior. Do not redesign without asking.
- Supporting docs (Career project): portfolio-v10-build-handoff.md and portfolio-v10-changes-dec3.md (the changes doc wins on conflicts).
- Work on a branch, never `main`. Push the branch and open a PR; Marina merges.
- One folder per route, each with an `index.html`: `/`, `/work/`, `/work/gamma-phi-beta/`, `/work/medikeeper/`, `/work/web-redesign-seo/`, `/work/chiara-project/`, `/writing/`, `/about/`, `/contact/`. Paths are root-absolute (`/styles.css`).
- Never put base64 images in HTML. Images live in `assets/` as files.
- No analytics, trackers or third-party requests. Fonts are self-hosted in `assets/fonts/`.
- SEO files: `robots.txt`, `sitemap.xml` (update `lastmod` and add new routes), `404.html`. Social previews: `assets/og/*.jpg` (1200x630), one per case study plus `home.jpg` for the other pages.
- Email privacy (Marina, Dec. 9, 2026: "my email should not be publicly visible for bots and spam"): the address is never rendered as text anywhere on the live site, including by JS on page load. `[data-mail]` ("Email me") builds the mailto link only on click; `[data-mail-copy]` copies the address only on click. No `[data-mail-text]` display and no "Copied" text. The address is stored encoded in `main.js`. Audit every page, footer, structured data, `sitemap.xml`, meta tags and any PDF for it.
- Accessible and responsive: semantic HTML, alt text, visible keyboard focus, labeled controls, works down to 320 px.

## Assets
- Source: Google Drive "Portfolio Assets" (id 14EjaN4ckWpfP2aknT698N5zSiw5AH4mR). The canvas is for design and placement only.
- Exceptions that come from the canvas: folder covers crystal (case 01), ink (case 03) and croc (case 04); the résumé PDF; the case 03 screenshots of sarahsanneslaw.com. Teal folder cover (case 02) comes from Drive (folder-teal-circles.png).
- Résumé: removed from the site on Dec. 10, 2026 until Marina supplies the updated version. No PDF in the repo, no links and no download buttons; the nav label is "Contact". When it returns, host it here as `assets/docs/marina-sannes-resume.pdf` (never Drive's older marina-sannes-resume.pdf) with a view-and-download page on this site.
- Logos and folder covers: transparent PNG. No color added or removed, except to make a background transparent. Logos keep their brand colors.
- Photos: JPEG about q85, max 2000 px wide, never cropped (contain, never cover).
- When the same asset exists twice, use the best-quality original and make one optimized copy.

## Copy rules (hard)
- Copy and numbers come from the canvas and the handoff docs, as revised in the Dec. 3, 2026 audit pass (PR "Audit fixes"); the repo's current copy now wins over the canvas wording. Do not add or change any claim.
- No cum laude, no GPA. B.A. Journalism, Emphasis in Public Relations; Minor in Cultural Proficiency; SDSU, finished in three years.
- No paid advertising claims. No invented or inflated metrics. No French.
- No underperformance callouts.
- Roya.com: one "Now" line and an About timeline entry only. No Roya stats, client names or counts; "many of them medical practices" is approved.
- Conscious Living PR: About timeline only (and the résumé when it returns).
- Conferences were presented virtually. Say so.
- Case 03: no outcomes or rankings claims; no "best, expert, specialist"; no testimonials.
- AP style; semicolons welcome; em dashes and hyphens only when grammatically correct.

## Standing rules (Marina, Dec. 9, 2026; newer than anything above)
- Relocation: say only "open to relocating." Do not name San Francisco or any city other than San Diego anywhere on the public site. Keep it vague so anyone can see themselves hiring her.
- Hosted documents: do not send visitors to Google Drive. Host viewable and downloadable copies on this site. Unlisted pages use `<meta name="robots" content="noindex">`, stay out of `sitemap.xml` and are not linked from the nav. Files come from Drive "Portfolio Assets".
- Olympic College does not appear on the site. It was a high school dual enrollment program through which she earned her AA; do not show it as a school or imply a degree path.
- "6M+" is the Home and About stat and is labeled "lifetime views"; Case 01 also says 6M+ (changed from 6.1M on Dec. 10) and the Dec. 9 growth strip is unchanged.
- "Selected Work" as a header or label becomes "Case Studies."

## Verified numbers
- Gamma Phi Beta (GphiChella): 6M+ lifetime views, 281.9K shares, 99.2% non-follower reach; growth strip shows only Oct. 25, 2025 (2.49M) and Dec. 9, 2025 (3.78M), with no 2026 figures highlighted; Instagram 21,800 to 33,000 (+51%); TikTok 8,000 to 11,042 (+38%); Edikted collab Reel more than 475K views and 2.9K shares. KATSEYE TikTok: "the team made it" (never claim the idea or the filming); GphiChella: Marina came up with the idea and led the team.
- MediKeeper: white paper release (Nov. 2025) 399 syndicated pickups; Wexer release (Feb. 2026) about 300; 700+ combined; 10+ markets applies to both. Inc. covered the white paper Nov. 20, 2025.
- Case 03 (Sarah Sannes Law): 13.4K search impressions Sept. 2 to Dec. 2, 2026; 209 from Jun. 1 to Aug. 19, 2026, before the new site (Search Console, read Dec. 2, 2026); the client is Marina's mom, Sarah Sannes; PageSpeed SEO score 100 (Dec. 2026).
- Chiara Project: two conference papers (nearly the same paper for two conferences); 4th International One-Health Conference (Rome, Sept. 30 to Oct. 2, 2025), IEEE Baja California (Tijuana, Oct. 2025), COP30 (Nov. 2025), all virtual.

## Design tokens (V10, "Sea Glass")
- Ground: #FCFCFD to #EEF0F2 to #E2E5E9 gradient with a white glow top right. Footer #2A3744.
- Ink #1B2027; secondary text #232B35 and #3A4450 (darkened for readability); rules #A8AEB5.
- Accent: black cherry #4A1222, for metrics, labels and the one italic accent word in a heading.
- Type: Playfair Display at weight 500 (headings, italic accent word), Inter Tight at 450 (body; paragraphs 17 px). Bodoni Moda was replaced Dec. 3, 2026 because its hairlines were too thin to read. Headlines cap at 64 px; labels 16 px; buttons 15 px.
- Layout: 1320 px content column; side padding 40 px, 22 px under 640 px wide.
- No hero photo, no floating bubbles or decorations.
