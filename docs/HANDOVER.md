# Cape Coast Stays — project handover

Prepared 23 October 2026 (Africa/Johannesburg). This document records the existing project; it does not authorize additional product changes or change hosting settings.

## 1. Read this first

The redesigned website is live on GitHub Pages at **https://webfoundryza.github.io/cape-coast-stays-website/**. The current canonical repository is **https://github.com/webfoundryza/cape-coast-stays-website**. Both were verified during this handover.

The former URL `https://glorboes.github.io/cape-coast-stays-website/` now returns 404. GitHub redirects the old repository API location to the current repository. The local Git remote still points to the old `Glorboes` owner. Whether this resulted from an account rename or a repository transfer is unknown; do not invent a history for it.

The latest application commit is `9e6e942d8e59c9df91699f0378adfbb5bde8ae8c`. The live HTML, CSS, JavaScript and property JSON all matched the corresponding local files byte-for-byte on 23 October. GitHub's latest workflow reports success for this commit.

The active collection contains **eight properties**: seven supplied Airbnb listings plus 203 La Cabina. **No Langebaan property has been supplied or added.** Langebaan is an enquiry option, not a populated accommodation category.

## 2. Evidence labels and limits

- **Verified now:** read from local files, Git, or public HTTP/API responses on 23 October 2026.
- **Historically verified:** observed in tool results during the 7 October work; not re-tested in the browser today.
- **User requirement:** explicitly stated by the user in this conversation.
- **Decision/assumption:** implementation judgment, not a separate client sign-off.
- **Unverified:** requires current evidence or clarification.

The handover is based on this conversation and the checkout. It is not a fresh audit of Airbnb availability, property amenities, image licensing, business personnel, or the original WordPress installation. No login, reservation, payment, email send or owner transaction was tested.

## 3. Requirements and scope history

### Original request — user requirement

Refresh an Airbnb/holiday rental management company's website with a polished coastal feel similar in quality to the earlier Seajax project, while giving Cape Coast Stays its own appearance. Include Blouberg footage with Table Mountain, use ocean-view/property imagery from the company's actual website, retain relevant business information, and use modern colours informed by the logo.

Source business website: https://capecoaststays.com. Its WordPress pages were read for business copy, team biographies, contact details, original property descriptions, social links, owner login and images. No access to its WordPress admin, domain registrar or DNS was established.

### Hosting requests — user requirement

The user asked for a GitHub repository and then a Pages link. The repository was initially created private under Glorboes. When GitHub required public visibility for Pages on the account's plan, the user explicitly approved making the source, images and video public. GitHub Mobile verification was completed by the user. GitHub Actions/Pages was enabled and the Pages URL selected for the repository's About website field.

### Catalogue revision — user requirement

Remove these 18 listings (names normalized from the user's spelling):

1. 11 Xanadu
2. 1405 Blouberg Heights
3. 170 Eden on the Bay
4. 205 Ocean Mist
5. 44 Balmoral Heights
6. 6 sleeper
7. 63 Balmoral Heights
8. 8 sleeper house Voelklip (Hermanus)
9. 97 Thornhill
10. High Tide – Blouberg Beach Villa
11. Lagoon Cottage
12. Low Tide – Blouberg Beach Villa
13. Modern Villa
14. Nirvana 1
15. Nirvana 5
16. Portico 902
17. Sprigg Villa
18. Spring Tide – Blouberg Beach Villa

Replace Hermanus with Langebaan, and add/update the seven supplied Airbnb listings. These removals are reflected in the active JSON and featured selection. Some old photographs remain in the tracked assets and Git history; removal from the displayed collection did not mean erasing historical media.

## 4. Active catalogue — verified from local source and live deployment

| Display name | Stable ID | Booking destination | Current displayed location |
| --- | --- | --- | --- |
| 14 Biccardi Beach House | `biccardi` | https://www.airbnb.co.uk/rooms/1739698793281384912 | Cape Town |
| 14 Big Bay Beach Club | `14-big-bay-beach-club` | https://www.airbnb.co.uk/rooms/1739875419683374772 | Big Bay · Bloubergstrand |
| 176 Blauuwberg Rd | `176-blaauwberg` | https://www.airbnb.co.uk/rooms/1717993647466802718 | Cape Town |
| 184 Eden on the Bay | `184-eden-on-the-bay` | https://www.airbnb.co.uk/rooms/1687501273434554916 | Big Bay · Bloubergstrand |
| 303 Witsand | `303-witsand` | https://www.airbnb.co.uk/rooms/1739869833078524703 | Bloubergstrand |
| 703 Witsand | `703-witsand` | https://www.airbnb.co.uk/rooms/1744942361093356491 | Bloubergstrand |
| 158 Eden on the Bay | `158-eden-on-the-bay` | https://www.airbnb.co.uk/rooms/902133861433152208 | Big Bay · Bloubergstrand |
| 203 La Cabina | `203-la-cabina` | https://capecoaststays.com/product/203-la-cabina/ | Blouberg |

Featured order is 158 Eden on the Bay, 14 Biccardi Beach House, then 184 Eden on the Bay. This is hard-coded in `dist/app.js`, independently of the JSON order.

The seven Airbnb URLs were stripped of share/tracking parameters. Their downloaded Open Graph metadata identified them as Cape Town properties on 7 October. The broad Cape Town classification was therefore evidence-based; exact neighbourhood labels were not independently geocoded.

**Decision/assumption:** 203 La Cabina was retained because it was absent from the removal list. The assistant stated that interpretation to the user; no explicit confirmation or correction appears in the conversation.

**Decision/assumption:** Langebaan was implemented as an enquiry option while awaiting actual Langebaan listings. An asynchronous clarification was asked, but no answer is recorded. Do not move the Cape Town listings into Langebaan merely because they were supplied in the same message.

## 5. Design and technical decisions

- Static, single-page HTML/CSS/JavaScript site. No framework, package manager, build step, database, server-side API or CMS is required.
- `dist/` is the editable source **and** the deployment output. Do not expect a hidden `src/` build pipeline or regenerate `dist/` from another project.
- Navy, gold and warm ivory palette, based on company brand artwork. CSS variables include navy `#102738`, paper `#f6f4ee`, gold `#d7b577`, ink `#1c303d` and muted `#647078`.
- Google Fonts import: DM Sans and Libre Caslon Display, with local fallback fonts. This remains an external runtime dependency.
- Header uses a typographic wordmark. `assets/logo.png` is the favicon; `brand-artwork.png` is retained as reference, not a full header graphic.
- Full-width muted looping coastline video, static poster, manual pause/play control, reduced-motion and data-saver checks.
- Real company property photographs were used. No Seajax apartment photographs were reused. The existing coastline clip from the Seajax work was reused in a new layout.
- Booking is delegated to Airbnb or the existing company listing. No rates, availability calendar or instant reservation capability is fabricated.
- Contact/enquiry actions use `mailto:` and `tel:` links. There is no form backend or email delivery system.
- Existing owner login remains external: https://capecoaststays.com/owner-login/.

## 6. Completed functionality

Verified in source; browser behaviour was historically checked on 7 October:

- Responsive desktop/mobile navigation with mobile menu.
- Hero video and pause/play controls.
- Featured/all/Langebaan filters and name/location search.
- Search switches from Featured to All when a query is entered.
- Accessible property detail dialog with title, photo, description, external booking link and property-specific email subject.
- No-match message; Langebaan displays a contact invitation and email link because it has no records.
- Owner-services section covering marketing/photography, guest communication/check-in, 24-hour support, cleaning, maintenance and calendar management.
- Three manually selected historical guest reviews with previous/next controls. These are not a live review feed or an aggregate rating.
- Team photos and expandable biographies.
- Contact/social/footer links and dynamic copyright year.
- GitHub Actions deployment on pushes to `main`, plus manual workflow dispatch.

Business details currently in source: `info@capecoaststays.com`, `+27 64 424 3923`, Blouberg, Cape Town, 7441. Team: Michelle Lotz (Founder & CEO), Mila Lotz (Operations Manager), Krystle Bell (Car Hire KJing partner), Dale Wharburton (photographer). These were sourced from the original site on 7 October; their business accuracy has not been reconfirmed today.

## 7. Files, locations and environment

Primary checkout:

`/Users/keaganpeterson/Documents/ChatGPT/New project/cape-coast-stays`

| Relative path | Purpose |
| --- | --- |
| `dist/index.html` | All page sections, navigation, copy, contact/social links and dialog shell |
| `dist/style.css` | Complete styling, breakpoints, typography and motion preferences |
| `dist/app.js` | Catalogue rendering/filtering, featured IDs, dialog, menu, video, reviews |
| `dist/properties.json` | Eight active listing records; preferred place to edit listing content |
| `dist/assets/` | Property and team photos, brand references and hero video |
| `dist/assets/airbnb-<room-id>.webp` | Seven current Airbnb listing photos |
| `dist/assets/blouberg.mp4` | Hero coastline footage |
| `dist/assets/eden158.webp` | Balcony photo in coastline section |
| `dist/assets/interior.webp` | Ocean-view hero poster/contact imagery despite its filename |
| `.github/workflows/pages.yml` | GitHub Pages workflow, uploads `dist/` |
| `.openai/hosting.json` | Older Sites project identity and static directory declaration |
| `README.md` | Brief project notes, attribution and catalogue update note |
| `docs/HANDOVER.md` | This detailed handover |

Historical screenshot outside repository:
`/Users/keaganpeterson/Documents/ChatGPT/New project/cape-coast-stays-preview.png` — initial design screenshot, not proof of the current catalogue.

Related Seajax reference checkout:
`/Users/keaganpeterson/Documents/ChatGPT/Seajax/seajax-redesign` — separate project; do not modify it for Cape Coast Stays.

Machine/runtime notes:

- macOS with zsh; writable project workspace as above.
- `node` was not on PATH during the initial work. The executable confirmed present during this handover is `/Users/keaganpeterson/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`.
- `python3`, Git and curl were used. GitHub CLI `gh` was not found during initial setup; do not assume it is now installed.
- Git SSH authentication to GitHub succeeded historically. No new SSH push/authentication test was performed for this handover.
- Prior local preview servers were stopped. No persistent server is required in production; current unrelated machine processes were not audited.
- Temporary extraction scripts and source HTML were placed under `/tmp` during development. They are not reliable deliverables and must not be required to continue.
- Do not copy credentials from old tool output. Sites credentials were temporary; obtain fresh credentials through the supported tool if needed.

## 8. Deployment details and source history

### GitHub Pages — current public deployment

- Repository: https://github.com/webfoundryza/cape-coast-stays-website
- Public site: https://webfoundryza.github.io/cape-coast-stays-website/
- Default branch: `main`.
- Verified repository visibility: public.
- Verified GitHub repository homepage field: the new webfoundryza Pages URL.
- Local origin still recorded as `git@github.com:Glorboes/cape-coast-stays-website.git`.
- Canonical SSH URL reported by GitHub: `git@github.com:webfoundryza/cape-coast-stays-website.git`.
- Before the next push, update origin to the canonical URL and check the remote branch state. This handover did not modify Git remotes.
- Workflow source: GitHub Actions. Checkout v4 → configure-pages v5 → upload-pages-artifact v3 (`path: dist`) → deploy-pages v4.
- Permissions: contents read, pages write, id-token write. Environment: `github-pages`. Concurrency group `pages`, cancel-in-progress false.
- No custom domain is configured in local source. No DNS/domain changes were made in this conversation. The client business domain was not migrated.

Application history:

| Commit | Work |
| --- | --- |
| `46dc25d` | Initial website source |
| `91526ca` | GitHub Pages deployment workflow |
| `9e6e942` | Eight-property catalogue, Airbnb photos/links, Langebaan enquiries |

### Sites — historical private preview, separate deployment

- URL: https://cape-coast-stays-refresh.wxzpdsh88y.chatgpt.site
- Project ID: `appgprj_6ac62da8d5e4819196af4e6564c6e479`.
- Manifest: `.openai/hosting.json`, static directory `dist`.
- Historically successful deployment: `appgdep_6ac63169c46081918de1cdacb7dfd6d7`.
- Saved version: `appgprj_6ac62da8d5e4819196af4e6564c6e479~appgver_d1ca19a30e648191ba5dea924864cf62`.
- Last confirmed Sites source commit: `46dc25db93ba88d033522dcb426fadd785e3f7e9`.
- The later catalogue revision was deployed to GitHub Pages; no later Sites deployment is recorded. **Assume the private preview is stale until authenticated verification proves otherwise.**
- An unauthenticated request returned 403 on 23 October. This does not prove the Site is broken; it was created owner-private.
- Initial source upload failed over HTTP/2 and succeeded after repository-local `http.version=HTTP/1.1` was set. Use fresh Sites tooling/instructions if returning to that host. A GitHub push does not automatically update Sites.

## 9. Known issues, gaps and unfinished work

1. **Langebaan catalogue pending.** Need actual properties, booking links, location confirmation, photos and facts. Until then the existing enquiry state is intentional.
2. **Old URLs are stale.** The former Glorboes Pages URL returns 404. Local origin still references the old owner. Update bookmarks/handover references and remote before further Git work. Do not infer the cause of ownership/name change.
3. **Private Sites preview likely stale.** Authenticated inspection and a deliberate decision about keeping it synchronized are needed. GitHub Pages is the current verified version.
4. **Property naming discrepancies.** User supplied “14 Biccardi Beach House”; Airbnb metadata read “14 Biccard Beach House.” User supplied “176 Blauuwberg Rd”; Airbnb metadata read “176 Blaauwberg Rd.” Display names preserve the supplied names; confirm preferred spelling before changing them.
5. **303 Witsand metadata anomaly.** Airbnb Open Graph metadata returned “No bathroom” with two bedrooms/five beds. The implementation omitted that bathroom claim rather than treating it as reliable. Confirm actual bathroom and bed counts; no bathroom count is currently displayed for this property.
6. **203 La Cabina continuation is an assumption.** Retained because not requested for removal. It still links to the older company listing rather than a supplied Airbnb link. Confirm active status and preferred booking URL.
7. **Fallback may expose outdated inventory.** JavaScript fetch failure and the no-JavaScript fallback link to the original `/bookyourstay/` page, which could still list removed properties. Original site content was not updated by this project.
8. **Legacy images remain public assets.** Removed property images remain in `dist/assets/` and history. They are no longer rendered as listings, but can remain addressable. Cleanup was not requested or performed.
9. **README is partially stale.** Its assertion that original booking listings remain destinations no longer describes the seven Airbnb destinations accurately; this handover has the precise mapping. No README cleanup was included in this documentation-only task.
10. **No live availability, booking backend, CMS or email service.** These are absent by design, not partially implemented integrations. Future additions need explicit scope and service choices.
11. **No broad automated test suite.** There are syntax/basic consistency checks and historic manual browser checks. No current cross-browser, screen-reader, performance, SEO or full mobile regression certification exists.
12. **Asset/rights verification limits.** Existing-site and Airbnb photos were retrieved for the user-requested redesign. Ownership/permission was not independently documented. Pexels attribution is in README; the applicable license was recorded historically but not re-audited today.
13. **Current external business facts not rechecked.** Airbnb amenities/prices/availability, team roles, contact details, original owner login and external booking flows may change. Check them when relevant; do not invent missing data.

## 10. Verification ledger

### Passed on 23 October 2026

- Read local status: application checkout was clean before writing this document.
- Read full current commit SHA, three application commits, origin URL, workflow, manifest and catalogue.
- Node syntax check on `dist/app.js` completed with exit code 0.
- `git diff --check` completed with exit code 0 before writing the handover.
- GitHub API resolved canonical repository `webfoundryza/cape-coast-stays-website`, public visibility, main branch and updated homepage field.
- Latest Actions run: completed/success for `9e6e942d8e59c9df91699f0378adfbb5bde8ae8c`.
- New Pages root, properties JSON, app JS and CSS returned HTTP 200 and matched local bytes.
- Old Pages root returned HTTP 404; old repository API redirected successfully.
- Private Sites URL returned HTTP 403 without authentication; private deployment contents not verified.

### Historically verified on 7 October

- Desktop and 390px mobile layouts, no horizontal overflow in the inspected mobile view, playing video and no broken loaded images in that inspection.
- Original collection filters, search, no-result message, mobile menu, property dialog links and review controls.
- Following revision: exact eight property names, 303 Witsand's supplied Airbnb URL in the dialog, Langebaan enquiry state, successful Pages workflow and live eight-record JSON.

### Not run for this handover

Fresh visual/browser regression tests, all external booking links, Airbnb content recrawl, authenticated Sites inspection, email/phone actions, transaction tests, asset-by-asset HTTP checks, security/SEO/performance audits and a fresh GitHub push/authentication check.

## 11. How to continue safely

1. Read this file and the latest user message. Confirm whether the next task is content work, Langebaan additions, deployment maintenance or something else. No developer/subagent currently owns an implementation task.
2. Inspect `git status`, `git log`, remotes and upstream; preserve unrelated changes. The handover document may be the only new uncommitted file, as described below.
3. Confirm the current repository owner from GitHub, then update local origin if still stale:

   ```sh
   git remote set-url origin git@github.com:webfoundryza/cape-coast-stays-website.git
   git fetch origin
   git status -sb
   ```

4. For listing edits, change `dist/properties.json`; keep unique stable IDs. Fields are `id`, `name`, `url`, `image`, `region`, `short`, `description`, and optional `tag`. Use local relative asset paths. Update `featured` in `app.js` when removing/replacing a featured ID.
5. A Langebaan property must use region exactly `Langebaan` for the current filter. Once actual listings exist, test both populated and empty/search states. Do not assign a Cape Town property there to fill the section.
6. Start a preview from the checkout:

   ```sh
   python3 -m http.server 4187 --bind 127.0.0.1 --directory dist
   ```

   Use an available port if busy. Use HTTP, not a file URL, because the catalogue uses fetch. Desktop sandbox/network approval may be necessary.
7. Run JavaScript syntax and diff checks, then test changed functionality in the browser. Check images, filters, featured IDs, dialog destinations and narrow-screen layout. Stop the owned preview server afterward.
8. For an authorized website update, commit and push `main`; the workflow publishes `dist/`. Confirm the matching workflow succeeded and check the deployed content. Check a fresh response if CDN caching shows the old catalogue immediately after publication.
9. Keep repository metadata pointing to the canonical Pages URL. Do not change the actual client domain or Sites audience without explicit authorization.

## 12. Handover state

- Task: produce detailed documentation, not modify or redeploy the website.
- Next owner: user or next assigned agent; no parallel work is active.
- Application work is committed and deployed at the SHA above.
- The user subsequently explicitly requested publishing this handover to GitHub. It is tracked at `docs/HANDOVER.md` in the public repository; its local machine paths and operational history are included with that authorization.
- No application file, remote, hosting setting or deployment was changed during this handover.
- Immediate product follow-up, if requested: obtain Langebaan listing details and resolve the naming/303 Witsand/La Cabina questions.
