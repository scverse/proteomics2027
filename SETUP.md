# Setup & Launch Checklist (`scverse/proteomics2027`)

## 1. Preview locally (zero extra dependencies)

```sh
hugo server -s website
```
Then open `http://localhost:1313/proteomics2027/`.

To test the date-gated hero/page CTA transitions before 5 January 2027, append `?preview_date=YYYY-MM-DD`:
- Pre-launch (`< 2027-01-05`): `http://localhost:1313/proteomics2027/?preview_date=2026-12-20`
- Both calls open (`2027-01-05` – `2027-03-01`): `http://localhost:1313/proteomics2027/?preview_date=2027-01-15`
- Workstreams selected, final week to apply (`2027-03-02` – `2027-03-14`): `http://localhost:1313/proteomics2027/?preview_date=2027-03-10`
- Applications closed (`> 2027-03-14`): `http://localhost:1313/proteomics2027/?preview_date=2027-04-01`

## 2. Publish to `github.com/scverse/proteomics2027` (when ready)

1. Merge `feat/initial-site-and-discussions` into `main` locally and push to `scverse/proteomics2027`:
   ```sh
   git checkout main
   git merge feat/initial-site-and-discussions
   gh repo create scverse/proteomics2027 --public --source=. --remote=origin --push
   ```
2. **Enable GitHub Discussions (EuBIC-MS voting setup):**
   - Go to **Settings → General → Features → check "Discussions"**.
   - Open the **Discussions** tab → click the pencil icon next to Categories → **New category**:
     - **Category name:** `Workstream Proposals` *(ensures the slug is `workstream-proposals`, matching `.github/DISCUSSION_TEMPLATE/workstream-proposals.yml` and all links)*
     - **Discussion format:** Choose **Ideas** *(critical: enables native `▲` upvote arrows and sorting by top votes, unlike Open-ended categories)*.
3. **Enable GitHub Pages (`https://scverse.org/proteomics2027/`):**
   - Once the `github pages` Actions workflow runs and creates the `gh-pages` branch, go to **Settings → Pages → Build and deployment → Deploy from a branch → `gh-pages` / `/ (root)`**.
4. **Before the 5 January 2027 launch (Task #12 / #13):**
   - Paste the live Luma event URL into `website/hugo.toml` under `[params.cta] url = "https://lu.ma/..."` and create/link the dedicated scverse Zulip channel under `zulipChannel`.
5. **Later campaign updates:**
   - **As sponsors sign:** Add each confirmed sponsor's logo to `website/static/img/sponsors/` and append an entry in `website/data/sponsors.yml`.
   - **On 8 March 2027 (Workstreams selected):** Populate `website/data/workstreams.yml` using the commented schema in that file (`title`, `pillar`, `description`, `lead_name`, `lead_github`).
   - **Once MDC campus (BIMSB Mitte vs. Buch) is confirmed:** Update `venueName` and `venueMapURL` in `website/hugo.toml`.
