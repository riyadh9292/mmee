# HookHub MVP Specification

This specification defines the initial product spec for **HookHub**, a web discovery platform for open source Claude Code hooks.

## Context: Why Build HookHub

**The Problem:** Claude Code plugins can extend functionality through "hooks"—event-driven automation scripts that modify Claude's behavior. Currently, discovering quality open source hooks is difficult; they're scattered across GitHub with no centralized discovery platform.

**The Solution:** HookHub is a standalone web application that catalogs and displays open source Claude Code hooks in a beautiful grid view, enabling developers to browse, discover, and install community-built extensions.

**User Value:** Developers can find the right hook for their workflow (validation, automation, integration, analysis, or productivity enhancement) without manually searching GitHub.

**Scope:** MVP v1.0 focuses on **display only**—showcasing 10+ hooks from GitHub in a responsive grid with core metadata. Future versions will add search, ratings, and advanced filtering.

---

## What Are Claude Code Hooks?

Claude hooks are **event-driven automation scripts** that execute in response to Claude Code lifecycle events. Research identified **9 hook event types**:

1. **PreToolUse** – Approve/deny/modify tool calls before execution
2. **PostToolUse** – React to tool results, provide feedback
3. **Stop** – Validate agent completion before stopping
4. **SubagentStop** – Validate subagent task completion
5. **UserPromptSubmit** – Enrich or validate user prompts
6. **SessionStart** – Load context, set environment variables
7. **SessionEnd** – Cleanup, logging, telemetry
8. **PreCompact** – Preserve critical info before context compaction
9. **Notification** – React to Claude's notifications

Hooks are packaged as part of Claude Code **plugins** stored in GitHub repos with a `hooks/hooks.json` configuration file. They use two implementation types:
- **Prompt-based**: LLM-driven decision making (flexible, context-aware)
- **Command-based**: Bash/shell scripts (fast, deterministic)

---

## MVP Feature Specification

### What's Included in v1.0
- ✅ Auto-discovery of hooks from GitHub using topic tags (`claude-code-hook`, similar)
- ✅ Responsive grid display: 4-col (desktop) / 3-col (tablet) / 2-col (mobile)
- ✅ Minimum 10-15 hooks displayed on launch
- ✅ Each hook card shows: name, category, short description, maintainer, GitHub stars, link to repo
- ✅ Category filter buttons: "All", "Automation", "Integration", "Workflow", "Analysis", "Productivity"
- ✅ Dark mode support (system preference detection)
- ✅ Responsive design, mobile-first approach
- ✅ Fast load time (< 2 seconds Core Web Vitals)

### What's Explicitly NOT in v1.0
- ❌ User authentication or accounts
- ❌ Rating/review system
- ❌ Advanced search (keyword, tag-based)
- ❌ One-click installation integration
- ❌ Hook submission UI
- ❌ Comments or discussions
- ❌ Usage statistics or analytics dashboard

**Rationale:** MVP validates the core value proposition: "Finding great Claude Code hooks is easy and discoverable."

---

## Hook Data & Discovery Strategy

### Hook Metadata Structure

Each hook is stored with the following fields:

```typescript
interface Hook {
  id: string;                  // Unique ID (GitHub owner/repo name)
  name: string;                // Display name (e.g., "Code Security Hook")
  category: string;            // One of: Automation, Integration, Workflow, Analysis, Productivity
  shortDescription: string;    // 60-80 chars for card display
  longDescription?: string;    // 200-300 chars for expanded view (v1.1+)
  maintainer: string;          // GitHub username or organization
  maintainerAvatar?: string;   // GitHub avatar URL
  repositoryUrl: string;       // Full GitHub repo URL
  repositoryName: string;      // Repo name (e.g., "awesome-claude-hooks")
  stars: number;               // GitHub stars count
  language?: string;           // Implementation language (TypeScript, Python, etc.)
  createdAt: Date;             // First indexed date
  updatedAt: Date;             // Last metadata refresh
}
```

### GitHub Auto-Discovery Pipeline

1. **Discovery Method**: Query GitHub API using topic tag `claude-code-hook`
   - Query: `q=topic:claude-code-hook is:public archived:false sort:stars`
   - Falls back to manual curated list (seed with 20-30 known hooks)

2. **Data Refresh**: 
   - **MVP v1.0**: Manual (edit `public/hooks.json`, commit, deploy)
   - **v1.1+**: Automated weekly crawler via GitHub Actions

3. **Curation**:
   - Start with manual curated list to ensure quality
   - Validate metadata accuracy (name, description match GitHub)
   - Remove duplicates, broken links, archived repos
   - Optional: flag hooks by status (beta, production, deprecated)

4. **Storage**:
   - **v1.0**: Static JSON file (`public/hooks.json`)
   - **v1.1+**: PostgreSQL database with admin dashboard

---

## UI/UX Design

### Main Page Layout (Top to Bottom)

1. **Hero Section** (120px)
   - Heading: "Discover Claude Code Hooks"
   - Subheading: "Community-built extensions to enhance your workflow"

2. **Category Filter Bar** (Sticky)
   - Horizontal pill buttons: "All", "Automation", "Integration", "Workflow", "Analysis", "Productivity"
   - Click filters grid inline (no page reload)
   - Active state highlighted

3. **Hooks Grid**
   - Desktop: 4 columns
   - Tablet: 3 columns
   - Mobile: 2 columns
   - Gap: 24px, Padding: 40px horizontal
   - Card height: 320px (fixed, prevents layout shift)

4. **Hook Card Anatomy** (320px × 280px)
   ```
   ┌──────────────────────────┐
   │ [Category Pill]          │  ← Badge, right-aligned
   ├──────────────────────────┤
   │ Hook Name (bold, 18px)   │
   │ Short description text   │  ← 2-3 lines, gray
   │ (60-80 characters)       │
   │                          │
   │ [Avatar] Maintainer Name │  ← 24px avatar + text
   │ 120 ⭐                    │  ← Stars right-aligned
   │                          │
   │ [View on GitHub] →       │  ← CTA button, opens in new tab
   └──────────────────────────┘
   ```

5. **Footer**
   - "HookHub © 2026" + Links: "Contribute", "Report Issue", "About"

### Styling & Interaction
- **Hover state**: Card lifts with shadow, slight scale (1.02x)
- **Dark mode**: Auto-detect system preference, Tailwind CSS handles
- **Responsive**: Mobile-first CSS, touch targets 48px minimum
- **Accessibility**: WCAG 2.1 AA compliant

---

## Technical Stack

### Frontend
- **Framework**: Next.js 16 (App Router) + React 19.3
- **Styling**: Tailwind CSS 4 + Dark mode support
- **Language**: TypeScript (strict mode)
- **Icons**: Heroicons or Lucide React
- **State Management**: React Context (minimal, for category filter)

### Deployment & Hosting
- **Hosting**: Vercel (optimal for Next.js)
- **CI/CD**: GitHub Actions for linting, build checks
- **Analytics**: Vercel Analytics (built-in)
- **Domain**: `hookhub.dev` or similar

### Data & Backend (v1.0)
- **No backend server required**
- Static JSON file (`public/hooks.json`) loaded on client-side
- Manual data updates via Git commit/deploy
- v1.1+: PostgreSQL backend with automated GitHub API crawler

---

## Project Structure

```
app/
├── page.tsx              # Main HookHub home page
├── layout.tsx            # Root layout + metadata
├── globals.css           # Tailwind + global styles
├── components/
│   ├── HookGrid.tsx      # Grid wrapper, filtering logic
│   ├── HookCard.tsx      # Individual hook card component
│   ├── CategoryFilter.tsx # Category pill buttons
│   ├── Header.tsx        # Hero section
│   └── Footer.tsx        # Footer
└── lib/
    ├── hooks-data.ts     # Fetch + transform hooks.json
    └── types.ts          # TypeScript interfaces

public/
└── hooks.json            # Static hook data (v1.0)
    
spec/
└── CLAUDE.md             # This file
```

---

## Hook Categories (5-Category Model)

| Category | Description | Example Hook Events |
|----------|-------------|-------------------|
| **Automation** | Automate repetitive workflows, file generation | PreToolUse (validate file writes), SessionStart (env setup) |
| **Integration** | Connect Claude to external platforms/APIs | Notification (log to Slack), PostToolUse (webhook) |
| **Workflow** | Enhance dev processes, add shortcuts, refactoring | PreToolUse (approve operations), Stop (check tests) |
| **Analysis** | Code insights, security, performance metrics | PostToolUse (lint results), Notification (summary) |
| **Productivity** | General efficiency boosters, templates, shortcuts | SessionStart (load context), UserPromptSubmit (enrich) |

---

## Success Criteria (MVP Definition of Done)

### Technical Checklist
- [ ] Grid displays 10-15 hooks responsively (4/3/2 columns at breakpoints)
- [ ] Each card displays: name, category badge, description, maintainer + avatar, stars, GitHub link
- [ ] Dark mode works correctly (system preference auto-detected)
- [ ] Category filter buttons filter hooks instantly (no page reload)
- [ ] All GitHub links are correct and open in new tabs
- [ ] Page initial load < 2 seconds (Core Web Vitals green)
- [ ] Mobile layout passes Lighthouse 90+ score
- [ ] 0 console errors or warnings

### Data Checklist
- [ ] Minimum 10-15 hooks indexed and displaying accurately
- [ ] Hook metadata matches GitHub reality (names, descriptions, links correct)
- [ ] Manual curation process documented

### UX Checklist
- [ ] New user understands purpose within 3 seconds
- [ ] Category filtering is discoverable and responsive
- [ ] Design is cohesive and professional (matches Claude aesthetic)
- [ ] No broken links or placeholder text

### Performance & Reliability
- [ ] Initial page load: < 2 seconds
- [ ] Filter action (category click): < 300ms
- [ ] GitHub API failures don't crash app (fallback to cached JSON)
- [ ] 99.5% uptime target

---

## 3-Week Implementation Timeline

### Week 1: Setup & Component Design
- Finalize component architecture and style system
- Set up project structure (components, types, libs)
- Create `public/hooks.json` with 15-20 seed hooks
- Design and implement HookCard component
- Configure Tailwind dark mode

### Week 2: Build Core Features
- Implement HookGrid with responsive layout
- Build CategoryFilter with React Context state
- Create Header and Footer components
- Integrate dark mode toggle
- Implement client-side filtering logic

### Week 3: Polish & Deployment
- Add hover animations and transitions
- Run Lighthouse audit & performance optimization
- Accessibility audit (WCAG 2.1 AA compliance)
- Test on mobile devices (iOS, Android)
- Deploy to Vercel
- Monitor metrics and fix any bugs

---

## Verification & Testing

### Manual Testing Checklist
1. Verify grid displays correctly at 3 viewport sizes (desktop, tablet, mobile)
2. Verify category filter works: click category → hooks filter instantly
3. Verify all GitHub links are correct and open in new tabs
4. Verify dark mode responds to system preference
5. Verify no console errors on page load
6. Verify page load time < 2 seconds (Network tab)
7. Test on actual mobile devices (not just browser DevTools)

### Lighthouse Verification
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### Deployment Verification
- Vercel deployment successful
- Environment variables configured (if any)
- Vercel Analytics enabled
- DNS configured correctly
- Monitoring alerts set for performance

---

## Future Roadmap (v1.1+)

**v1.1 - Data Automation & Search:**
- [ ] GitHub API crawler service (auto-discover new hooks weekly)
- [ ] PostgreSQL backend + admin curation dashboard
- [ ] Keyword search functionality
- [ ] Hook versioning & release tracking

**v1.2 - User Features:**
- [ ] User accounts + authentication
- [ ] Favorites/bookmarks
- [ ] Personal hook collection

**v1.3 - Community & Ratings:**
- [ ] Rating & review system
- [ ] Hook submission form (with approval workflow)
- [ ] Community comments/discussion

**v1.4+ - Advanced Features:**
- [ ] Advanced filtering (language, license, last-updated, event type)
- [ ] Analytics dashboard (popular hooks, trends)
- [ ] Hook analytics (view counts, install metrics)
- [ ] One-click installation integration (if possible)

---

## Critical Implementation Notes

1. **Hook.json Seeding**: Start with 15-20 manually curated, high-quality hooks to set tone for the platform
2. **GitHub Topic Tag**: Ensure clear documentation that hooks should use `claude-code-hook` topic for discoverability
3. **Performance**: Use lazy-loading and React.memo for HookCard to optimize grid performance
4. **Accessibility**: Ensure keyboard navigation works (Tab through filter pills, Enter to activate)
5. **Mobile**: Test on real devices, not just browser DevTools (touch interactions, viewport meta tags)
6. **Dark Mode**: Test both light and dark modes thoroughly; ensure contrast ratios meet WCAG AA

---

## Assumptions & Constraints

- GitHub's public API access is available (no authentication required for MVP, but rate-limited to 60 req/hr)
- Team approval to use GitHub topic `claude-code-hook` as discovery mechanism
- Manually curated hooks ensure quality launch (prevents spam/low-quality hooks on day 1)
- Dark mode uses `prefers-color-scheme` CSS media query for auto-detection
- No backend server required for MVP (pure static + client-side filtering)
- Vercel hosting assumed; GitHub Pages as fallback option

---

## Notes for Implementation Team

- Start with a hand-picked list of 15-20 best Claude Code hooks to set quality bar
- Each hook should be verified: GitHub link works, metadata accurate, actively maintained
- Design hook.json as array of Hook objects for easy expansion
- Build CategoryFilter as controlled component with React Context
- Implement category filtering as client-side state (no backend calls)
- Use Tailwind's `@apply` utilities to keep CSS DRY
- Commit hooks.json updates to Git along with code changes for versioning

---

**Spec Version:** 1.0  
**Status:** Approved for MVP Implementation  
**Created:** October 2026
