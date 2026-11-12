# Graph Report - Portfolio  (2026-11-12)

## Corpus Check
- 57 files · ~17,925 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 272 nodes · 506 edges · 36 communities (12 shown, 24 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `232e0351`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Core Package Dependencies
- SkillsMatrix.tsx
- Project Detail & Contact Routing
- Project Showcase & Cards
- TypeScript Configuration
- motion.ts
- types.ts
- Error Handling & OpenGraph Metadata
- Mission Log & Project Previews
- Hydration Safety & SSR Hooks
- Next.js Build Configuration
- Animation Principles & HUD CSS Utilities
- Cyberpunk Theme & Color Palette
- PostCSS Build Setup
- AI Agent Workflow Guidelines
- Game Typography System
- Accessibility Evaluation Checklist
- Code Quality Evaluation Criteria
- Performance Evaluation Criteria
- Responsive Evaluation Criteria
- Product Tech Stack Specification
- File Icon Asset
- Globe Icon Asset
- Next.js Brand Asset
- Vercel Brand Asset
- Window Icon Asset
- Project Overview & Getting Started
- SoundManager
- SectionHeader.tsx
- GameDestination.tsx
- Game menu visual direction
- Destinations inside the hideout
- AI Agent Ground Rules

## God Nodes (most connected - your core abstractions)
1. `lucide-react` - 19 edges
2. `soundFx` - 17 edges
3. `compilerOptions` - 17 edges
4. `GithubIcon()` - 16 edges
5. `react` - 16 edges
6. `Project` - 15 edges
7. `next` - 13 edges
8. `GameMenu()` - 11 edges
9. `cn()` - 11 edges
10. `GameDestination()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Implementation boundaries` --references--> `GameScreens()`  [INFERRED]
  design-system/game-world.md → components/game/GameScreens.tsx
- `Beacon SOS Preview` --conceptually_related_to--> `Mission Log (Projects)`  [INFERRED]
  public/images/projects/beacon-sos.png → Context/PRD.md
- `JDM ERP Preview` --conceptually_related_to--> `Mission Log (Projects)`  [INFERRED]
  public/images/projects/jdm-erp.png → Context/PRD.md
- `Log Analyzer Preview` --conceptually_related_to--> `Mission Log (Projects)`  [INFERRED]
  public/images/projects/log-analyzer.png → Context/PRD.md
- `The Job Game Preview` --conceptually_related_to--> `Mission Log (Projects)`  [INFERRED]
  public/images/projects/the-job-game.png → Context/PRD.md

## Import Cycles
- None detected.

## Communities (36 total, 24 thin omitted)

### Community 0 - "Core Package Dependencies"
Cohesion: 0.06
Nodes (44): dependencies, clsx@^2.1.1, framer-motion@^12.40.0, lucide-react@^1.23.0, react@19.2.4, react-dom@19.2.4, @react-three/drei@^10.7.7, @react-three/fiber@^9.6.1 (+36 more)

### Community 1 - "SkillsMatrix.tsx"
Cohesion: 0.33
Nodes (5): BAY_METADATA, ICON_MAP, SkillsMatrixProps, Character Stats (Skills), SkillCategory

### Community 2 - "Project Detail & Contact Routing"
Cohesion: 0.13
Nodes (24): ContactSection(), CopyEmailButton(), ContactRadio(), FieldJournal(), GameScreens(), Option(), Props, SkillWorkbench() (+16 more)

### Community 3 - "Project Showcase & Cards"
Cohesion: 0.13
Nodes (18): MenuLayout(), ProjectPage(), ProjectPageProps, FOLDERS, EmptyState(), EmptyStateProps, FilterBar(), ProjectCard() (+10 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, ignoreDeprecations, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "motion.ts"
Cohesion: 0.40
Nodes (3): fadeUpVariants, staggerContainer, viewportConfig

### Community 6 - "types.ts"
Cohesion: 0.17
Nodes (14): FilterBarProps, ExperienceTimeline(), ExperienceTimelineProps, getStatusBadge(), getTypeIcon(), TimelineNode(), TimelineNodeProps, Badge() (+6 more)

### Community 7 - "Error Handling & OpenGraph Metadata"
Cohesion: 0.13
Nodes (10): metadata, RootLayout(), alt, contentType, runtime, size, GameUiProvider(), MotionProvider() (+2 more)

### Community 8 - "Mission Log & Project Previews"
Cohesion: 0.25
Nodes (8): Functional Evaluation Criteria, Mission Log (Projects), Beacon SOS Preview, JDM ERP Preview, Log Analyzer Preview, The Job Game Preview, TypeSlayer Preview, YOLO ANPR Preview

### Community 31 - "GameDestination.tsx"
Cohesion: 0.17
Nodes (18): Destination(), dynamicParams, Props, GameDestination(), ExperienceContext, GameMenu(), useExperience(), ProjectDesktop() (+10 more)

### Community 33 - "Destinations inside the hideout"
Cohesion: 0.50
Nodes (3): Canva reference, Destinations inside the hideout, Motion and navigation

### Community 34 - "AI Agent Ground Rules"
Cohesion: 0.67
Nodes (3): AI Agent Ground Rules, Product Overview, Application Architecture

## Knowledge Gaps
- **31 isolated node(s):** `Character Stats (Skills)`, `Animation Principles`, `HUD CSS Utilities`, `Cyberpunk Neon Color Palette`, `Cyberpunk Game Theme` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 117 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Project Detail & Contact Routing` to `Core Package Dependencies`, `Project Showcase & Cards`, `types.ts`, `Hydration Safety & SSR Hooks`, `GameDestination.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **What connects `Character Stats (Skills)`, `Animation Principles`, `HUD CSS Utilities` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.057971014492753624 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Error Handling & OpenGraph Metadata` to `Core Package Dependencies`, `Project Detail & Contact Routing`, `Project Showcase & Cards`, `GameDestination.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `Project Detail & Contact Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.12564102564102564 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Project Detail & Contact Routing` to `Core Package Dependencies`, `SkillsMatrix.tsx`, `Project Showcase & Cards`, `types.ts`, `Error Handling & OpenGraph Metadata`, `GameDestination.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `Project Showcase & Cards` be split into smaller, more focused modules?**
  _Cohesion score 0.1310344827586207 - nodes in this community are weakly interconnected._