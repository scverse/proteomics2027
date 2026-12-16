# scverse × proteomics 2027

Monday 24 – Wednesday 26 May 2027 · Max Delbrück Center (MDC), Berlin, Germany

- Event website: [scverse.org/proteomics2027](https://scverse.org/proteomics2027/)
- Workstream proposals and voting: [GitHub Discussions, Workstream Proposals](https://github.com/scverse/proteomics2027/discussions/categories/workstream-proposals)

This repository is the home of scverse × proteomics 2027, a 3-day, in-person event for 60 researchers, bioinformaticians, tool developers and scverse maintainers. It combines lectures, hands-on Python workshops in 3 parallel rooms (Beginner, Advanced LC-MS, Advanced Imaging Spatial) and hacking on workstreams proposed by the community.

Both mass spectrometry proteomics and imaging-based spatial proteomics are in scope. The flagship deliverable supports the HUPO-PSI AnnData/MuData proteomics quantification specification, and the work ends in a joint BioHackrXiv preprint and continues in the scverse proteomics working group.

## Propose or vote on a workstream

1. Read [`WORKSTREAM_GUIDELINES.md`](./WORKSTREAM_GUIDELINES.md).
2. Submit a proposal between 5 January and 1 March 2027 using the form in [GitHub Discussions, Workstream Proposals](https://github.com/scverse/proteomics2027/discussions/new?category=workstream-proposals).
3. Browse the [proposals](https://github.com/scverse/proteomics2027/discussions/categories/workstream-proposals), leave feedback and upvote (`▲`) the ones you like.

Voting helps us select 4–5 workstreams and refine their scope. It does not lock you into a team: accepted participants choose their team on Day 1 (Monday 24 May).

## Key dates

| Date | Milestone |
| :--- | :--- |
| 5 January 2027 | Applications (Luma) and workstream call (GitHub Discussions) open |
| 1 March 2027 | Workstream proposals and voting close |
| 8 March 2027 | Selected workstreams announced |
| 14 March 2027 | Participant and travel-grant applications close (early decisions for non-EU visas on request from February) |
| 21 March 2027 | Acceptances and travel-grant decisions sent |
| 16 April 2027 | Full schedule, speakers and flash talks published |
| 26 April 2027 | Workstream repositories, public datasets and locked `pixi` / `uv` environments ready |
| ~12 May 2027 | Online preparation session (Python, AnnData, environment setup) |
| 24–26 May 2027 | scverse × proteomics 2027 at the MDC, Berlin |
| End of July 2027 | Joint BioHackrXiv report submitted, with all participants as co-authors |

## Repository layout

- `website/`: Hugo source for [scverse.org/proteomics2027](https://scverse.org/proteomics2027/)
- `WORKSTREAM_GUIDELINES.md`: scope, rules, dataset and environment requirements, and selection criteria for workstream proposals
- `.github/DISCUSSION_TEMPLATE/workstream-proposals.yml`: proposal form for GitHub Discussions
- `workstreams/`: onboarding notes, locked environments and small test datasets for the selected workstreams (filled after 8 March; code PRs go to the community repositories the workstreams target)
- `report/`: sections of the joint BioHackrXiv preprint (drafting starts on the afternoon of Wednesday 26 May)

All interactions in this repository, in GitHub Discussions and in Berlin follow the [scverse Code of Conduct](https://scverse.org/about/code_of_conduct/).
