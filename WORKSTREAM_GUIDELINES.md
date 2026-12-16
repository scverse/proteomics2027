# Guidelines for scverse × Proteomics 2027 Workstream Proposals

_Adapted from the [EuBIC-MS Hackathon guidelines](https://github.com/EuBIC/EuBIC2027/blob/main/FullGuidelines.md) for the scverse proteomics community._

## 1. Principles, licensing & Code of Conduct

We adhere to the [FAIR Principles for Research Software and Data](https://doi.org/10.15497/RDA00068) (*Findable*, *Accessible*, *Interoperable*, *Reusable*).

- **Open source:** All code, converters, notebooks, and documentation produced during the event must be distributed under a permissive **open-source license** (e.g., BSD-3-Clause, MIT, or Apache-2.0) and contributed directly to active community repositories wherever possible rather than left in one-off throwaway forks.
- **Vendor-neutral benchmarks:** Any benchmarking or evaluation criteria must remain strictly vendor-neutral and reproducible.
- **Code of Conduct:** Every participant—in GitHub Discussions and in Berlin—adheres to the [**scverse Code of Conduct**](https://scverse.org/about/code_of_conduct/).

---

## 2. Scope, pillars & sizing

### Sizing to the 3-day rhythm
A workstream should be scoped for a mixed team of **~10–14 participants** working across **Monday 24 – Wednesday 26 May 2027** alongside morning/early-afternoon lectures and hands-on workshops:

- **Split the plan into daily chunks (Day 1, Day 2, Day 3)** with a clear **minimum viable deliverable** so that even if a team completes a focused slice of its ambition, that slice is tested, mergeable, and ready to demo on Wednesday afternoon.
- **Design explicitly for mixed experience levels:** Roughly half of our attendees are active `scverse` / Python contributors and half are proteomics domain specialists adopting Python. Every proposal must list concrete **domain-expert tasks**—work where biological, mass-spectrometry, or imaging expertise matters more than software-engineering fluency (e.g., curating metadata ontologies, defining biologically meaningful QC edge cases, reviewing converter mappings, validating biological interpretation, or testing tutorials).

### Pillars & topics in scope
Proposals are welcome across **mass-spectrometry / affinity proteomics**, **imaging-based spatial proteomics**, or **cross-pillar integration**:

1. **Standards & Converters (Flagship 2027 focus):**
   - Implementing, validating, and testing converters, schemas, example datasets, or structured public-comment reviews for the **HUPO-PSI AnnData/MuData proteomics quantification specification** (e.g., across `alphapepttools`, `proteopy`, `msmu`, `APB2`, `anndata`, `mudata`).
   - Harmonizing spatial proteomics ingestion and OME-Zarr / table schemas in `SpatialData` and `spatialdata-io`.
2. **Software Tool & Workflow Development:**
   - Extending existing scverse-compatible proteomics or spatial libraries (`Scanpy`, `Squidpy`, `napari`, `pertpy`, `decoupler`, `LaminDB`).
   - Prototyping missing downstream modules (QC, normalization, missing-value diagnostics, batch-effect evaluation, spatial neighborhood statistics, cell phenotyping, multi-omics linkage such as DVP).
3. **Benchmarking & Curated Reference Datasets:**
   - Assembling cleared, standardized ground-truth datasets in `AnnData` / `MuData` / `SpatialData` format with explicit metadata and reproducible evaluation metrics.
4. **Tutorials & Best-Practice Chapters:**
   - End-to-end, beginner-tested reproducible workflows bridging wet-lab outputs and scverse downstream analysis.

---

## 3. Pre-event readiness, datasets & AI-assisted coding

To make our 3 days in Berlin productive from Monday morning:

- **Locked environment & test data due by 26 April 2027:** Selected workstream leaders prepare a working repository (or branch/onboarding brief under `workstreams/<slug>/`) with a locked reproducible environment (**`pixi`** or **`uv`**) and a **small, fast-downloading test dataset** so nobody spends Day 1 debugging package installs or saturating venue Wi-Fi.
- **Cleared datasets only:** Every dataset used during the event must be **publicly available** (e.g., PRIDE, MassIVE, BioImage Archive, Zenodo, with accession/DOI listed) or explicitly **licensed for open redistribution and automated/AI-assisted processing**. Unpublished patient or proprietary data may not be used.
- **Human-reviewed contributions:** Teams are welcome to use modern coding workflows (including AI coding assistants on laptops or shared compute, though nothing requires participants to use them). In line with scverse contribution standards, **humans design, review, and test all code** before opening upstream pull requests, and AI tools must be disclosed where upstream repositories ask for it.

---

## 4. How to submit a proposal (5 January – 1 March 2027)

Submit your proposal by opening a structured discussion in [**GitHub Discussions → Workstream Proposals**](https://github.com/scverse/proteomics2027/discussions/new?category=workstream-proposals) by **1 March 2027**.

Your submission covers:
1. **Pillar / Theme:** LC-MS & affinity proteomics, Imaging-based spatial proteomics, or Cross-pillar / Data standards.
2. **Abstract (up to 200 words):** What problem you are tackling, the concrete goal, and why it benefits from an in-person community sprint.
3. **Day-by-day plan & follow-up:** Preparation before Berlin, realistic Day 1 / Day 2 / Day 3 chunks (naming your **minimum viable deliverable**), and how the work continues afterwards (e.g., upstream PRs, the scverse proteomics working group, or HUPO-PSI).
4. **Domain-expert tasks:** Specific non-trivial tasks where proteomics/spatial domain scientists without heavy Python packaging experience can make high-impact contributions.
5. **Technical stack & cleared datasets:** Languages, target packages/repositories, and public dataset accessions/DOIs.
6. **Leader commitment & contact details.**

### Leader commitment
Submitting a proposal means committing—if your workstream is selected on **8 March 2027**—to:
- Attend **all three days in person in Berlin (24–26 May 2027)** *(selected workstream leaders are guaranteed acceptance into the event and are eligible for need-ranked travel grants on the same basis as all applicants)*.
- Prepare the locked `pixi` or `uv` environment and cleared test dataset by **26 April 2027**.
- Pitch the workstream on Day 1 morning, onboard and mentor your team across all 3 days, and coordinate your workstream's section of the joint **BioHackrXiv** report (drafting begins Wednesday 26 May afternoon; submitted by end of July 2027 with all participants as authors).

---

## 5. Community voting & selection

- **Comment & upvote (5 January – 1 March 2027):** Everyone in the community is invited to ask questions, suggest dataset or scope refinements, and **upvote (`▲`)** proposals in [Workstream Proposals](https://github.com/scverse/proteomics2027/discussions/categories/workstream-proposals). Voting does not bind you to a team—participants pick their workstream freely on Day 1.
- **Selection (announced 8 March 2027):** The organizer and academic pillar leads select **4–5 workstreams** based on community upvotes, scientific/ecosystem impact, feasibility within 3 days, and inclusion of meaningful domain-expert tasks. Overlapping proposals may be invited to merge into one stronger co-led workstream.
