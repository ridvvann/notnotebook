# NOTNotebook — Free Block Workspace

Your pages, docs and databases in one notebook.

A free, local-first workspace for notes, docs, tasks, and databases — inspired by modern block-based workspaces, with original branding and code.

**Built by [Ridvvann Abdi](https://portfolio.geessitech.xyz/)** — Full-Stack Web Developer & Certified AI Engineer.

## Features

- **Sidebar workspace** — page tree with nested subpages, Favorites, Trash with restore, Templates, Inbox, and a persisted dark/light mode
- **Quick search** — `Ctrl/Cmd + K` searches page titles, tags, block text, and database rows
- **Block editor** — text, H1–H3, bulleted/numbered lists, to-dos, quotes, callouts, toggles, code, and dividers
  - Type `/` for the slash command menu (keyboard navigable)
  - Markdown shortcuts: `#`, `##`, `###`, `-`, `[]`, `>`, `1.`
  - Hover any block to add, drag-reorder, duplicate, delete, move, or turn it into another type
  - Enter splits blocks, Backspace on an empty block merges back
- **Pages** — inline title editing, emoji icon picker, gradient covers, status + tags properties, duplicate, subpages, favorites
- **Database** — Table and Board views (Not started / In progress / Done), inline title editing, status & priority selects, add/delete rows, drag cards between board columns
- **Templates** — Meeting Notes, Project Plan, Weekly Review, Study Notes, Task Database, Daily Journal — each creates a real pre-filled page
- **Seeded workspace** — Getting Started guide, Project Plan with a nested Ideas page, Tasks database, Meeting Notes, and a Weekly Journal on first load
- **Local-first** — everything persists in `localStorage`; export any page as Markdown; word count and last-edited time included
- **Responsive** — sidebar becomes an overlay with a hamburger menu on mobile

## Tech

Plain HTML, CSS, and JavaScript. No build step, no dependencies, no accounts. All data stays in the visitor's browser.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project → GitHub** and pick the repo.
3. Build command: *(leave empty)* · Publish directory: `.` (already set in `netlify.toml`).
4. Deploy — done.

Or drag the folder onto Netlify Drop for a manual deploy.

## Limitations

- Single-user and local-only: no accounts, sync, or real-time collaboration (by design for a free static deploy). Clearing browser storage clears the workspace — export important pages as Markdown.
- Sharing is via Markdown export / page link reference, not live permissions.
- Database supports one board grouping (by status) with status + priority properties.
