# TruthLens — Product Requirements Document (PRD)

## 1. Document Control
- Product: TruthLens
- Platforms: iOS (primary), Android
- App Type: Mobile-first AI vs Real video detector
- Version: v1.0
- Date: 2026-04-29
- Owner: Product + Mobile + Applied AI + Security

## 2. Vision & Problem Statement
People and organizations struggle to verify whether videos are authentic or AI-generated (deepfake, face-swap, voice-clone, manipulated, fully synthetic). Existing tools are often slow, hard to interpret, web-only, or weak on multimodal analysis.

TruthLens delivers fast, explainable, and trustworthy mobile-first verification with layered detection (on-device pre-screen + cloud deep analysis), clear risk scoring, and forensic evidence visualization.

## 3. Goals and Non-Goals
### Goals
- Determine probability that a video is AI-generated vs authentic.
- Provide explainable forensic evidence (frame, audio, metadata, temporal).
- Deliver fast first verdict and deeper analysis with confidence calibration.
- Support upload, recording, cloud import, and social URL scanning.
- Offer consumer and enterprise monetization (freemium + pro + API).
- Meet privacy/security compliance requirements.

### Non-Goals (v1)
- Legal certification of authenticity.
- Universal support for all obscure codecs/containers at launch.
- Desktop-native app (web admin/API only for enterprise/admin).
- Fully offline deep analysis (only lightweight on-device prescreen in v1).

## 4. Target Users
- Journalists and fact-checkers.
- Content moderators and trust & safety teams.
- Legal/compliance investigators.
- General consumers validating viral content.
- Enterprise security teams using API/bulk workflows.

## 5. Value Proposition
- Fast: initial verdict in <15s target.
- Explainable: evidence-backed result, not just a binary label.
- Multimodal: video + audio + metadata + temporal consistency.
- Mobile-first: camera, gallery, link paste, cloud import.
- Scalable: cloud inference pipeline and enterprise API.

## 6. Product Scope
### In Scope (v1)
- Mobile app (React Native preferred) with shared iOS/Android codebase.
- User auth + anonymous scanning mode.
- Scan creation from upload/record/url/cloud import.
- On-device pre-screen + cloud deep analysis.
- Results dashboard with risk/confidence/indicators/explanations.
- History search + report export (PDF) + share.
- Subscriptions (free/pro/team) and usage limits.
- Backend APIs, queueing, storage, analytics, admin dashboard.

### Future Scope (v2+)
- On-device advanced models.
- Real-time live stream detection.
- Browser extension + desktop apps.
- Model customization per enterprise vertical.

## 7. User Stories
1. As a user, I can upload a video and get a quick authenticity verdict.
2. As a user, I can record live video and scan immediately.
3. As a user, I can paste a social URL and analyze fetched media.
4. As a user, I can inspect suspicious frames and timeline markers.
5. As a user, I can view audio anomalies and metadata tampering signals.
6. As a user, I can save history and search prior scans.
7. As a user, I can export/share a report with evidence and confidence.
8. As a pro user, I can run HD/unlimited scans.
9. As a team admin, I can manage members and usage.
10. As an enterprise client, I can call API endpoints for batch scans.

## 8. Functional Requirements

### 8.1 Onboarding & Identity
- FR-001: Email/OAuth sign-in.
- FR-002: Anonymous scan mode with reduced retention.
- FR-003: Consent screens for privacy and data processing.

### 8.2 Video Intake
- FR-010: Upload from gallery/files.
- FR-011: Record from in-app camera.
- FR-012: Paste URL from major social/video hosts (policy-constrained).
- FR-013: Import from cloud storage providers.
- FR-014: Validate format, size, and duration limits before upload.

### 8.3 Analysis Pipeline
- FR-020: On-device pre-screen classifier for quick triage.
- FR-021: Cloud deep analysis with multimodal models.
- FR-022: Feature extraction for frame, temporal, audio, metadata, compression artifacts.
- FR-023: Ensemble scoring + calibration.
- FR-024: Explainable indicator generation.
- FR-025: Partial progressive updates during analysis.

### 8.4 Results Experience
- FR-030: Display AI probability score (0-100).
- FR-031: Display manipulation confidence score (calibrated confidence).
- FR-032: Display risk level (Low/Medium/High/Critical).
- FR-033: Show deepfake indicators with confidence and evidence snippets.
- FR-034: Frame-by-frame timeline with suspicious markers.
- FR-035: Explainable verdict narrative + key evidence.

### 8.5 Detailed Forensics
- FR-040: Frame heatmaps and artifact overlays.
- FR-041: Audio waveform anomaly highlights.
- FR-042: Metadata consistency/tampering report.
- FR-043: Download/export forensic PDF report.

### 8.6 History & Sharing
- FR-050: Scan history with search and filters.
- FR-051: Re-open prior scans and compare results.
- FR-052: Share report link or redacted summary.

### 8.7 Premium & Billing
- FR-060: Free tier: 3 scans/month.
- FR-061: Pro monthly subscription.
- FR-062: Team plan with seats and shared workspace.
- FR-063: Enterprise API keys and usage metering.

### 8.8 Admin & Operations
- FR-070: Admin dashboard for usage, model health, abuse flags.
- FR-071: Rate limiting and anti-abuse controls.
- FR-072: Webhooks for scan status events.

## 9. Non-Functional Requirements
- NFR-001 Availability: 99.9% monthly uptime.
- NFR-002 Performance: upload start <5s perceived (good network), initial verdict <15s, full analysis <60s for standard duration profile.
- NFR-003 Scalability: support millions of users, burst traffic and queue smoothing.
- NFR-004 Security: encryption in transit/at rest, key management, signed URLs.
- NFR-005 Privacy: GDPR-aligned controls, retention deletion, user data export/delete.
- NFR-006 Reliability: idempotent jobs, retries, dead-letter queues.
- NFR-007 Observability: metrics, traces, logs, model drift monitoring.

## 10. Detection & Explainability Requirements
- DR-001 Facial inconsistency detection (landmarks, blending edges, skin-tone continuity).
- DR-002 Blink/gaze/physiology temporal anomaly checks.
- DR-003 Lip-sync and phoneme-viseme mismatch analysis.
- DR-004 Compression/GAN/diffusion fingerprint signals.
- DR-005 Audio clone/prosody/phase/coherence indicators.
- DR-006 Metadata provenance and tamper detection.
- DR-007 Ensemble model produces:
  - ai_probability
  - manipulation_confidence
  - uncertainty score
  - indicator list with per-indicator confidence
- DR-008 Explainability output includes top contributing indicators, affected timestamps, and confidence caveats.
- DR-009 False-positive minimization policy: conservative thresholding with “uncertain” band.

## 11. Trust, Safety, and Security Requirements
- SR-001 End-to-end encrypted transport and secure upload flow.
- SR-002 Optional anonymous scanning mode.
- SR-003 Auto-delete raw media after configurable TTL (default short retention).
- SR-004 Strict access controls and audit logging.
- SR-005 Abuse detection (bot uploads, toxic content misuse, evasion attempts).
- SR-006 Compliance support: GDPR, CCPA-ready controls.
- SR-007 Safe messaging: no definitive legal claims; confidence-based verdict language.

## 12. UX/UI Requirements
- Dark mode-first premium visual language.
- Glassmorphism accents with trust-centered design system.
- Motion principles: meaningful progress feedback during analysis.
- Accessibility: WCAG AA color contrast, dynamic text support.
- Required screens:
  - Onboarding
  - Home
  - Scanner
  - Upload
  - Live Camera
  - Analysis Progress
  - Results
  - History
  - Subscription
  - Settings

## 13. Analytics & Telemetry
- Funnel: install → onboarding → first scan → result view → retention.
- Quality: time-to-first-verdict, time-to-full-analysis, queue latency.
- Model: precision/recall/FPR/FNR by segment; drift and calibration error.
- Business: conversion, churn, ARPU, team expansion, API utilization.

## 14. Success Metrics (KPIs)
- Detection quality target: >95% benchmark accuracy (defined on curated test sets), with explicit per-class precision/recall reporting.
- False positive rate target: minimized with threshold policy, monitored weekly.
- P95 initial verdict latency: <15s.
- P95 full analysis latency: <60s.
- Crash-free sessions: >99.5%.
- D30 retention target (consumer): to be set after beta baselines.
- Free-to-Pro conversion: target defined post-launch cohort data.

## 15. Assumptions and Constraints
- Social URL scanning constrained by platform ToS and legal access rights.
- Model performance depends on input quality and adversarial sophistication.
- “Ground truth” in production can be uncertain; continuous recalibration required.
- GPU cloud costs require queue, tiering, and inference optimization.

## 16. Risks and Mitigations
- Risk: Adversarial evasion techniques evolve quickly.
  - Mitigation: model ensemble updates, drift detection, red-team loops.
- Risk: High false positives damage trust.
  - Mitigation: uncertainty band + explainability + conservative alerts.
- Risk: Latency under peak load.
  - Mitigation: autoscaling GPU workers, queue prioritization, caching.
- Risk: Regulatory/privacy violations.
  - Mitigation: DPIA, retention controls, compliance review gates.
- Risk: Store policy rejection for sensitive claims.
  - Mitigation: careful wording, disclaimers, moderation policy.

## 17. Release Strategy
- Phase 0: Internal alpha with curated datasets.
- Phase 1: Closed beta (journalists/moderators).
- Phase 2: Public launch (freemium + Pro).
- Phase 3: Team + enterprise API expansion.

## 18. Acceptance Criteria (v1)
- AC-001 User completes scan from upload and receives initial verdict <15s (P95 target in test env profile).
- AC-002 Full report includes AI probability, confidence, risk level, indicators, and timestamped evidence.
- AC-003 History stores scans with searchable metadata and exportable PDF.
- AC-004 Free users are limited to 3 scans/month; Pro removes cap.
- AC-005 Anonymous mode works with shortened retention and no account linkage.
- AC-006 Security baseline passes pen test checklist and encryption requirements.
- AC-007 Observability dashboards show latency, error, and model quality KPIs.

## 19. Open Questions
- What exact social platforms are supported at launch given ToS/API limits?
- What default raw media retention TTL balances support needs and privacy?
- What legal language/disclaimer is required per region?
- What enterprise SLA tiers and API pricing model will be adopted?
- Which benchmark datasets define the launch quality bar by scenario?

## 20. v1 Feature Checklist
- Mobile app core scan flow.
- On-device pre-screen + cloud deep analysis.
- Explainable results dashboard.
- Forensic details view.
- History + PDF export + sharing.
- Auth + anonymous mode.
- Freemium + subscription billing.
- Admin + analytics + anti-abuse.

