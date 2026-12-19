# Abhishek Mishra — Portfolio

Static portfolio site for **Abhishek Mishra**, Finance Analyst (G8) in Data & AI Enablement at **Cisco Systems** (Odisha, India · Global Remote).

- **Canonical Live Site (Cloudflare Pages):** [https://abhishm23.pages.dev](https://abhishm23.pages.dev)
- **GitHub Pages Mirror (also powers the Google Sites embed):** [https://abhishm23.github.io/portfolio/](https://abhishm23.github.io/portfolio/)
- **LinkedIn:** [linkedin.com/in/abhishek-mishra23](https://www.linkedin.com/in/abhishek-mishra23)
- **GitHub:** [github.com/abhishm23](https://github.com/abhishm23)

## Overview

I am an AI-native systems builder with 6+ years across enterprise finance analytics and data engineering. I direct AI coding agents (**Claude Code** and **Claude Connectors**) using spec-driven contracts, compliance guardrails, and deterministic verification to ship production enterprise tooling and privacy-first open-source software.

### Selected Enterprise Impact (Cisco Systems & Accenture)
- **FP&A CoE AI Enablement (Cisco):** Delivered **7 of 9** CoE AI priorities end-to-end, including the interactive HTML CoE AI Playbook + feedback portal, the AI Idea Tracker Power App, the Central AI Tools Repository, and Claude Code & Connectors workshops.
- **Splunk Executive Dashboard (Cisco):** Built from scratch via Claude Code, cutting weekly refresh time from **3 hrs to 15 min** (~92% faster, ~140 hrs/yr saved).
- **Global Pricing & Discount Platform (Cisco):** Weekly primary owner of the **20M+ row** multi-level RLS platform with fully automated rolling-quarter refreshes and AI narrative insights — recognized with the **Cisco CFO Business Impact Award** (**+1pp** discount improvement).
- **Controller Matrix AI Engine (Cisco):** End-to-end Claude AI automation drafting reviews, parsing Webex/email replies, and updating Box/SharePoint; registered in the Cisco Bot Portal for compliance.
- **EMEA Commercial Finance Pack & Analyst Utilities (Cisco):** Saved **~192 hrs/yr** on EMEA CF Pack (Quality of Deals views praised by VP Chris Prosser), **16 hrs/wk** via two zero-dependency standalone DuckDB/Parquet Windows apps, **16 hrs/wk** via the SAP HANA CTO Weekly Business Review pipeline, and **90+ hrs/qtr** via automated Python forecasting.
- **Enterprise Lakehouse & BI Performance (Accenture):** Built PySpark ETL pipelines into partitioned Databricks Delta Lake tables (GB-to-TB scale for 100+ users) and cut SQL/BI refresh latency by **40–50%**.

### Verified Complete Open-Source Systems

| System | Category | Live App | Repository |
| :--- | :--- | :--- | :--- |
| **ColumnFolio** | Browser-local columnar dataset profiler, Schema Atlas & offline dashboard studio (MIT) | [columnfolio.pages.dev](https://columnfolio.pages.dev) | [abhishm23/ColumnFolio](https://github.com/abhishm23/ColumnFolio) |
| **RuleFolio** | 11 deterministic browser-local accounting, GST & spreadsheet diagnostic utilities (MIT) | [rulefolio.pages.dev](https://rulefolio.pages.dev) | [abhishm23/RuleFolio](https://github.com/abhishm23/RuleFolio) |
| **ScrubHar** | 100% browser-local HAR 1.2 network trace sanitizer, secret scrubber & waterfall diff tool (MIT) | [scrubhar.pages.dev](https://scrubhar.pages.dev) | [abhishm23/ScrubHar](https://github.com/abhishm23/ScrubHar) |
| **TactilQR** | Forever-active offline static QR & 1D/2D barcode print studio with scan checks (MIT) | [tactilqr.pages.dev](https://tactilqr.pages.dev) | [abhishm23/TactilQR](https://github.com/abhishm23/TactilQR) |
| **Shift (Project Sift)** | Air-gapped local financial audit & 15M-row reconciliation desktop engine with `$0.0000` invariants | — | [abhishm23/Shift](https://github.com/abhishm23/Shift) |
| **ML-Arena** | 100% offline local CPU commercial analytics & finance forecasting workbench (9 workflows, 131 checks) | — | [abhishm23/ML-Arena](https://github.com/abhishm23/ML-Arena) |

## Repository Structure & Deployment

Zero build step required. Static assets use relative paths (`./styles.css`, `./app.js`, `./favicon.svg`) so the exact same site works identically at both the root domain (`https://abhishm23.pages.dev/`) and the GitHub Pages subpath (`https://abhishm23.github.io/portfolio/`).

| Branch | Purpose |
| :--- | :--- |
| `main` | Canonical static source (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `robots.txt`, `_headers`, `.nojekyll`, `README.md`) |
| `gh-pages` | Published GitHub Pages root served at `https://abhishm23.github.io/portfolio/` and embedded by `sites.google.com/view/abhishek23` |
