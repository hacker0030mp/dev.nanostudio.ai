# Nano AI Advanced v2.0

## Run locally
- Install Node.js 20+
- Run `npm start`
- Open http://127.0.0.1:4173

## Included
- Responsive UI with hamburger-only navigation and Home dashboard.
- Coding Studio with explicit local command routing and website templates.
- Learning Center: comments/lessons plus multiple file attachments in one submission; stores originals and indexes common text/source formats for retrieval.
- Workspace: real local disk file create/read/edit/save/delete.
- Cybersecurity Lab: defensive static code checks for hard-coded secrets, eval, shell execution, SQL concatenation, unsafe innerHTML, weak hashes, disabled TLS verification, and wildcard CORS.
- Website generator writes real HTML/CSS/JS.
- Android source generator writes Kotlin, Gradle and GitHub Actions workflow.
- Original uploaded model source included under `model/reference/`.

## Critical truth about the AI
The supplied `our_model.zip` contains a tiny character-level Markov-chain implementation and sample text. It is not a trained general-purpose LLM and cannot become a strong autonomous coding AI by adding a UI. This version uses local rules, templates and searchable lesson storage. It does not call third-party model APIs. Learning uploads are stored and indexed; they do not update neural-network weights.

## Security boundary
Cybersecurity Lab is a local defensive static analyzer for code the operator owns or is authorized to assess. It does not scan arbitrary public targets, exploit systems, steal credentials, evade detection, persist on devices, or run uploaded scripts. Do not expose this development server publicly: production deployment needs authentication, authorization, tenant isolation, encrypted storage, audit logs, quotas, upload scanning, backups, and security review.

## Not yet production SaaS
No real user accounts, billing, immutable credit ledger, admin control plane, multi-tenant hosting, background job queue, model training pipeline, release signing, Windows installer, or APK binary build is included. Android output is source code; build it using GitHub Actions or Android SDK.


## API keys and plans (development implementation)
- Plans: Pro, Premium, Unreal.
- API keys are generated using cryptographic randomness; only SHA-256 hashes are stored. The full key is shown once.
- Keys can be listed by prefix/metadata and revoked.
- API routes: `GET /api/v1/health` and `POST /api/v1/generate`; send `x-api-key` header or Bearer token.
- Development daily quotas: Pro 1,000; Premium 10,000; Unreal 50,000 requests. These are sample limits, not priced entitlements.
- Checkout currently creates a pending invoice record only. No money is charged and no paid entitlement is granted.
- Before public launch, protect dashboard/key-management routes with real authentication, bind keys to verified subscriptions, add tenant/user ownership, transactional billing webhooks, audit logs, rate limiting at gateway level, key rotation, and secrets management. The current local dashboard is not a multi-user production control plane.


## v2.4 — New Website / NanoStudio filename

- Added a dedicated **New Website** page in the mobile navigation.
- Website projects can be named with English uppercase/lowercase letters, digits, and `/ - _ \\ .`.
- A custom project descriptor is generated using the display format `name.nanostudio.extension`.
- The original display name and extension are preserved in `nanostudio.project.json`. For filesystem safety, slash and backslash are percent-encoded in the physical descriptor filename; the actual deployable website entry remains `index.html` with `style.css` and `app.js`.
- Website generation and preview run on the Nano server; no Notebook is required for this workflow.
- APK generation remains source-project generation only. A real APK build still requires an Android build environment or cloud CI.
