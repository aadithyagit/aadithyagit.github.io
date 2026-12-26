# Aadithya Sreekaant P — Engineering Case-Study Portfolio

[![CI](https://github.com/aadithyagit/aadithyagit.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/aadithyagit/aadithyagit.github.io/actions/workflows/ci.yml)
![Stack](https://img.shields.io/badge/stack-React%2019%20%2B%20TypeScript%20%2B%20Vite%208-38bdf8)

Live site: [https://aadithyagit.github.io/](https://aadithyagit.github.io/)

## Overview
A recruiter-focused engineering case-study portfolio highlighting verified public GitHub repositories (**ExecutionOps**, **RecoverAI**, **Private Space Booking System**), interactive architecture exploration, verified test/evaluation evidence, Technical Decision Records (ADRs), real bugs fixed, and public-safe internship/research certificates.

## Key Improvements (2026-12-26)
- **Single Source of Truth Alignment:** Removed duplicated hardcoded metrics in `Projects.tsx`, consolidated the duplicate `Razorpay Payment Recovery` card into `RecoverAI`, reframed `EnterpriseIQ` honestly as a planned roadmap evolution of `ExecutionOps` (removing unmeasured `90%+` / `sub-2s` / `production-ready` claims), and tiered skills strictly by repository evidence.
- **Engineering Insights Hub (`EngineeringInsights.tsx`):** Interactive Architecture Explorer, Verified Evidence table, Architecture Decision Records (ADRs), Real Challenges & Fixes, and Demo Hub linking directly to repo docs, evaluation reports, and OpenAPI specs.
- **Accessibility & UX:** Wrapped Framer Motion in `<MotionConfig reducedMotion="user">`, added skip-to-content link, `<main>` landmark, visible `:focus-visible` outlines, reduced-motion CSS fallback, honest `mailto:` handoff notice + one-click Copy Email button, and corrected JSON-LD LinkedIn URL.
- **Privacy & Security:** Static site with zero analytics trackers and zero backend data storage.
- **Data Integrity Tests:** Enforces claim alignment (fails if unmeasured overclaims or duplicate cards reappear).

## Local Development & Verification
```bash
git clone https://github.com/aadithyagit/aadithyagit.github.io.git
cd aadithyagit.github.io
npm install
npm test
npm run lint
npm run build
```

## Notes
- Resume PDF (`public/resume.pdf`) should be replaced with your latest approved PDF matching the updated GitHub v2 metrics before placement drives.
- Run Lighthouse in Chrome DevTools after pushing to capture live performance, accessibility, and SEO scores (no scores are fabricated here).
