---
name: "spec-kit"
description: "Spec-Driven Development (SDD) toolkit from github/spec-kit. Use when defining feature specifications, technical plans, dependency-ordered task breakdowns, requirements checklists, or running structured constitution -> specify -> clarify -> plan -> tasks -> analyze -> implement -> converge workflows."
compatibility: "Requires spec-kit project structure with .specify/ directory"
metadata:
  author: "github-spec-kit"
  source: "https://github.com/github/spec-kit.git"
  version: "1.4.9.dev0"
---

# Spec Kit (Spec-Driven Development)

Toolkit from [github/spec-kit](https://github.com/github/spec-kit.git) installed locally with `.specify/` infrastructure and individual workflow skills under `.claude/skills/speckit-*/SKILL.md` (and `.agents/skills/speckit-*/SKILL.md`).

## Available Workflow Skills

Read and follow the matching `speckit-*` skill for the current SDD phase:

| Phase / Command | Skill Path | Purpose |
|---|---|---|
| `/speckit-constitution` | `.claude/skills/speckit-constitution/SKILL.md` | Create or update project principles and engineering governance in `.specify/memory/constitution.md` |
| `/speckit-specify` | `.claude/skills/speckit-specify/SKILL.md` | Turn a feature description into a structured `specs/<feature>/spec.md` |
| `/speckit-clarify` | `.claude/skills/speckit-clarify/SKILL.md` | Identify underspecified areas in `spec.md` and ask targeted clarification questions |
| `/speckit-plan` | `.claude/skills/speckit-plan/SKILL.md` | Generate `plan.md`, `research.md`, `data-model.md`, and `contracts/` from `spec.md` |
| `/speckit-tasks` | `.claude/skills/speckit-tasks/SKILL.md` | Generate an actionable, dependency-ordered `tasks.md` |
| `/speckit-checklist` | `.claude/skills/speckit-checklist/SKILL.md` | Generate a requirements-quality review checklist under `checklists/` |
| `/speckit-analyze` | `.claude/skills/speckit-analyze/SKILL.md` | Run read-only consistency and coverage analysis across `spec.md`, `plan.md`, and `tasks.md` |
| `/speckit-implement` | `.claude/skills/speckit-implement/SKILL.md` | Execute `tasks.md` step-by-step and verify completion |
| `/speckit-converge` | `.claude/skills/speckit-converge/SKILL.md` | Verify final convergence across spec, plan, tasks, checklists, and tests |

## Project Layout (`.specify/`)

- `.specify/memory/constitution.md`: Project principles & engineering standards.
- `.specify/templates/`: Spec, plan, tasks, checklist, and constitution templates.
- `.specify/scripts/bash/`: Helper scripts (`resolve-template.sh`, `create-new-feature.sh`, `setup-plan.sh`, `setup-tasks.sh`, `check-prerequisites.sh`, `common.sh`).
- `.specify/workflows/speckit/workflow.yml`: Default Full SDD Cycle definition.
- `.specify/init-options.json`: Recorded Spec Kit skill initialization config.
