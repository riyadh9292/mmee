---
name: git-pushing
description: Stage, commit, and push git changes with conventional commit messages. Use when user wants to commit and push changes, mentions pushing to remote, or asks to save and push their work. Also activates when user says "push changes", "commit and push", "push this", "push to github", or similar git workflow requests.
---

# Git Push Workflow

Stage all changes, create a conventional commit, and push to the remote branch.

## When to Use

Automatically activate when the user:
- Explicitly asks to push changes ("push this", "commit and push")
- Mentions saving work to remote ("save to github", "push to remote")
- Completes a feature and wants to share it
- Says phrases like "let's push this up" or "commit these changes"

## Workflow

**ALWAYS use the script** - do NOT use manual git commands. Run it from the repo root.

Prefer passing a message: review `git status` and the diff first, then write a conventional commit message that describes the actual change:
```bash
bash .claude/skills/git-pushing/scripts/smart_commit.sh "feat: add feature"
```

Without a message, the script asks `claude -p` (Haiku, no tools, hooks disabled) to write one from the staged diff. If `claude` is missing or fails, it falls back to a generic one (e.g. `feat(app): update 3 file(s)`):
```bash
bash .claude/skills/git-pushing/scripts/smart_commit.sh
```

Script handles: staging (including new untracked files), conventional commit message (provided, Claude-generated, or generic fallback), Claude footer, push with -u flag.
