# scverse × Proteomics Community Event 2027

**Monday 24 – Wednesday 26 May 2027 · Max Delbrück Center (MDC), Berlin, Germany**

🌐 **Event website:** [https://scverse.org/proteomics2027/](https://scverse.org/proteomics2027/)  
💡 **Workstream proposals & community voting:** [GitHub Discussions — Workstream Proposals](https://github.com/scverse/proteomics2027/discussions/categories/workstream-proposals)

---

This repository is the unified home for **scverse × Proteomics 2027**—a 3-day, in-person event for 50–60 researchers, bioinformaticians, tool developers, and scverse maintainers combining plenary lectures, hands-on Python workshops (3 parallel rooms: *Beginner*, *Advanced LC-MS*, *Advanced Imaging Spatial*), and collaborative hacking on community-proposed workstreams.

Both **mass-spectrometry / affinity proteomics** and **imaging-based spatial proteomics** are in scope, with a flagship deliverable supporting the **HUPO-PSI AnnData/MuData proteomics quantification specification**, a joint **BioHackrXiv preprint**, and ongoing collaboration in the standing **scverse proteomics working group**.

## Propose or vote on a workstream (EuBIC-MS model)

1. **Read the guidelines:** Check [`WORKSTREAM_GUIDELINES.md`](./WORKSTREAM_GUIDELINES.md) before submitting.
2. **Submit a proposal (5 January – 1 March 2027):** Open a new proposal using our structured form in [**GitHub Discussions → Workstream Proposals**](https://github.com/scverse/proteomics2027/discussions/new?category=workstream-proposals).
3. **Comment & upvote:** Browse submitted ideas in [Workstream Proposals](https://github.com/scverse/proteomics2027/discussions/categories/workstream-proposals), leave constructive feedback, and click the **`▲` upvote button** on the projects you find most exciting.
   - *Note:* Voting helps us select the 4–5 workstreams and refine their scope—it does **not** lock you into a team. Accepted participants choose their team freely on Day 1 (Monday 24 May).

## Key dates

| Date | Milestone |
| :--- | :--- |
| **5 January 2027** | Applications (Luma) & Workstream Call (GitHub Discussions) open |
| **1 March 2027** | Workstream proposals and community voting close |
| **8 March 2027** | Selected workstreams announced (4–5 workstreams) |
| **14 March 2027** | Participant & travel-grant applications close *(early non-EU visa decisions available on request from February)* |
| **21 March 2027** | Acceptances and travel-grant decisions sent |
| **16 April 2027** | Full schedule, speakers, and flash talks published |
| **26 April 2027** | Workstream repositories, cleared datasets, and locked `pixi` / `uv` environments ready |
| **~12 May 2027** | Online preparation session (Python, AnnData, environment setup) |
| **24 – 26 May 2027** | **scverse × Proteomics 2027** at Max Delbrück Center (MDC), Berlin |
| **End of July 2027** | Joint BioHackrXiv report submitted (all participants as co-authors) |

## Repository layout

- `website/` — Hugo source for [`scverse.org/proteomics2027`](https://scverse.org/proteomics2027/)
- `WORKSTREAM_GUIDELINES.md` — Scope, rules, dataset/environment requirements, and selection criteria for workstream proposals
- `.github/DISCUSSION_TEMPLATE/workstream-proposals.yml` — Structured proposal form for GitHub Discussions
- `workstreams/` — Onboarding briefs, locked environments, and small test datasets for selected workstreams (populated after 8 March; production code PRs go directly into target community repositories)
- `report/` — Collaborative sections for the joint BioHackrXiv preprint (drafting starts Wednesday 26 May afternoon)

---

All interactions in this repository, in GitHub Discussions, and on site in Berlin are governed by the [**scverse Code of Conduct**](https://scverse.org/about/code_of_conduct/).
