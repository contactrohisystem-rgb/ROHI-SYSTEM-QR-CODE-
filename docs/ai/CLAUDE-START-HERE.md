# Claude / External AI — Start Here

Claude's web fetch may be blocked by GitHub's robots.txt. This does not prove that the repository is private or that its contents are missing.

## Preferred access method
1. Try raw Markdown endpoints instead of GitHub HTML:
   - Context pack: https://raw.githubusercontent.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/main/docs/ai/PROJECT-CONTEXT-PACK.md
   - AI instructions: https://raw.githubusercontent.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/main/AGENTS.md
   - Phase 0 closure package: https://raw.githubusercontent.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/main/docs/phase-0/PHASE-0-CLOSURE-PACKAGE.md
   - Phase 1 scope: https://raw.githubusercontent.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/main/docs/phase-1/PHASE-1-SCOPE-DRAFT-v0.1.md
2. If raw URLs are also blocked, download the Markdown files from GitHub and attach them directly to the Claude conversation. Start with PROJECT-CONTEXT-PACK.md and AGENTS.md, then attach only the relevant P1 specification(s).
3. Do not ask Claude to read private Notion pages. This context pack is intentionally self-contained for external AI use.
4. If a file cannot be retrieved, Claude must report the exact file/path that failed and must not guess its contents.

## Prompt to give Claude
You are assisting on ROHI SYSTEM. First read the attached or linked PROJECT-CONTEXT-PACK.md and AGENTS.md completely. Then inspect the relevant specification files supplied with this task. Treat repository documents as the available project source of truth; do not assume access to private Notion.

Before acting, summarize the current project phase and authorization gate, relevant approved planning decisions, exact task scope and exclusions, and any conflicts/missing documents/uncertainty.

Do not write code, install dependencies, scaffold, change CI, purchase services or alter repository settings unless both project owners have explicitly authorized implementation in writing and the complete Phase 1 scope and Phase 0 closure gate are satisfied. Approval of an individual planning document is not implementation authorization.

Never invent file contents, approvals, test results or repository state. If GitHub fetch fails, request the file attachment or raw URL instead of guessing.