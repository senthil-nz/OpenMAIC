# Fork changes

This fork (`senthil-nz/OpenMAIC`) tracks the releases of [`THU-MAIC/OpenMAIC`](https://github.com/THU-MAIC/OpenMAIC). Since #8 it syncs to release tags, not to upstream `main`.
This file lists every change that exists only in the fork, so a resync with upstream knows what to keep and where conflicts are likely.

**Last synced with upstream:** release `v1.7.1` (`5452b1b`, 2026-12-22), in #8. Before that: `7d324aa` on `main` (2026-10-10).

All changes here are fork-only and are not sent upstream. Add a row to the table and a section below each time a fork PR is merged. If upstream later ships an equivalent change, keep upstream's version during the resync and drop the entry.

## Summary

| # | Change | Merged | Status |
|---|--------|--------|--------|
| [#1](https://github.com/senthil-nz/OpenMAIC/pull/1) | Tamil (`ta-IN`) interface locale | 2026-10-11 | Merged |
| [#2](https://github.com/senthil-nz/OpenMAIC/pull/2) | README fork notice and this change log | 2026-10-11 | Merged |
| [#3](https://github.com/senthil-nz/OpenMAIC/pull/3) | Outline prompt no longer adds a second language to English courses | 2026-10-11 | Merged |
| [#3](https://github.com/senthil-nz/OpenMAIC/pull/3) | Page translators no longer crash the interface | 2026-10-11 | Merged |
| [#3](https://github.com/senthil-nz/OpenMAIC/pull/3) | Accounts and roles, stage 2: login | 2026-10-11 | Merged |
| [#3](https://github.com/senthil-nz/OpenMAIC/pull/3) | Accounts and roles, stages 3 to 6: enforcement, catalogue, user management, viewer mode | 2026-10-11 | Merged |
| [#4](https://github.com/senthil-nz/OpenMAIC/pull/4) | Token usage is shown to admins only | 2026-10-11 | Merged |
| [#5](https://github.com/senthil-nz/OpenMAIC/pull/5) | Viewer deployment on an embedded database, with content snapshots | 2026-10-11 | Merged |
| [#6](https://github.com/senthil-nz/OpenMAIC/pull/6) | Viewer: Linux deployment without Docker, narration voices, reverse-proxy fix | 2026-10-28 | Merged |
| [#7](https://github.com/senthil-nz/OpenMAIC/pull/7) | Classroom layout for phones | 2026-10-28 | Dropped in #8: upstream ships its own |
| [#8](https://github.com/senthil-nz/OpenMAIC/pull/8) | Sync with upstream release v1.7.1 | 2026-12-23 | Merged |
| [#9](https://github.com/senthil-nz/OpenMAIC/pull/9) | Notice when the device has no voice for the narrated language | 2026-12-24 | Merged |

## Merged changes

### #1 Tamil (`ta-IN`) locale

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/1 (merge commit `f47294b`, change commit `02332a8`)
- **What:** Tamil as the 13th interface locale; Tamil narration is tagged `ta-IN` and binds an installed Tamil browser voice; voice input maps `ta` to `ta-IN`.
- **Files added:** `lib/i18n/locales/ta-IN.json`, `lib/i18n/workbench-locales/ta-IN.json`
- **Files changed:** `lib/i18n/locales.ts`, `lib/i18n/workbench.ts`, `lib/video-export-app/cover-config.ts`, `lib/audio/browser-speech-text.ts` (since #8; Tamil detection and voice binding used to sit in `browser-tts-preview.ts` and `lib/playback/engine.ts`, which upstream folded into this one module), `lib/audio/asr-providers.ts`, `lib/server/agent-runtime/material-model-copy.ts` (since #8: its per-locale loader table), `README.md`, `README-zh.md`, `tests/audio/detect-speech-lang.test.ts`, `tests/video-export/cover-config.test.ts`, `tests/workbench/workbench-i18n.test.ts`
- **Likely conflicts on resync:**
  - `lib/i18n/locales.ts`, `workbench.ts`, `cover-config.ts`: upstream adding its own locale touches the same lists. Keep both entries.
  - `tests/workbench/workbench-i18n.test.ts`: hard-coded locale counts (13 locales, 11 overlays). Add 1 for each new upstream locale.
  - `lib/i18n/locales/ta-IN.json`, `workbench-locales/ta-IN.json`: no git conflict, but new keys upstream adds to `en-US.json` or `workbenchEn` will be missing in Tamil. Run the i18n tests after every sync and translate any new keys.
  - `lib/audio/browser-speech-text.ts`: two marked blocks beside upstream's Vietnamese ones (detection, voice binding).
  - Any new upstream table of strings keyed by locale (`Record<Locale, …>`) needs a `ta-IN` entry; `tsc` names each one.
- **Translation state (since #8):** the v1.7.1 sync added 1,455 texts (1,325 interface, 130 workbench) and changed the English of 15 already translated. Those are in English in the Tamil files until a translation PR; 2,222 Tamil translations are unchanged.
  - README locale lists.

### README fork notice and this file

- **What:** a short notice near the top of `README.md` that says this is a fork and links here, plus this file.
- **Files:** `README.md` (one block between `<!-- fork-notice:start -->` and `<!-- fork-notice:end -->`), `FORK_CHANGES.md`
- **Likely conflicts:** upstream edits to the README header. Keep the marked block as it is.

### #3 Outline prompt: no second language for English courses

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/3 (merge commit `62e081b`, change commit `d15d030`)
- **What:** the "show emerging tech terms bilingually" rule now applies only when the teaching language is not English, and the language directive may not add a language the user did not ask for.
- **Files:** `lib/prompts/templates/interactive-outlines/system.md`, `packages/@openmaic/generation/templates/requirements-to-outlines/system.md`, `packages/@openmaic/generation/test/__snapshots__/outline-prompt.test.ts.snap`
- **Likely conflicts:** upstream edits to either prompt template; regenerate the snapshot after merging.

### #3 Page translators no longer crash the interface

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/3 (merge commit `62e081b`)
- **What:** the page is marked `translate="no"` / `notranslate` so a browser's page translator leaves the React interface alone, and the Test TTS button label is wrapped in a `<span>`. Before, translating the page caused "NotFoundError: Failed to execute 'insertBefore' on 'Node'" in settings.
- **Files:** `app/layout.tsx`, `components/settings/tts-settings.tsx`
- **Likely conflicts:** upstream edits to the `<html>` tag or `metadata` in `app/layout.tsx`. Keep the `translate`/`notranslate` attributes and the `google: 'notranslate'` entry.

### #3 Accounts and roles, stage 2: login

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/3 (merge commit `62e081b`, change commit `e90ef7a`). Plan: https://claude.ai/code/artifact/6d3bec58-fb37-4409-b635-915635400797
- **What:** username and password accounts with three roles (student, teacher, admin), stored in PostgreSQL, plugged in through upstream's documented owner auth hook. Login page, logout, user menu, first admin from the environment. Off unless `OPENMAIC_ACCOUNTS_ENABLED=true`, so default behaviour matches upstream. Nothing is restricted yet; enforcement is stage 3.
- **New environment variables:** `OPENMAIC_ACCOUNTS_ENABLED`, `OPENMAIC_SESSION_SECRET` (32+ characters, required when enabled), `OPENMAIC_ADMIN_USERNAME`, `OPENMAIC_ADMIN_PASSWORD`.
- **New database tables:** `account_users`, `account_sessions` (migration store `fork-accounts`). No upstream table is changed.
- **Files added (fork-owned, no upstream counterpart):** `lib/accounts/policy.ts` (the permission table), `lib/accounts/strings.ts`, `lib/accounts/use-account.ts`, `lib/server/accounts/*.ts`, `app/api/auth/{login,logout,me}/route.ts`, `app/login/page.tsx`, `components/accounts/account-menu.tsx`, `tests/accounts/accounts.test.ts`
- **Upstream files changed:** `lib/server/instrumentation-node.ts` (two marked blocks: registration before owner identity validation in `validateBootConfiguration`, where upstream asks hosts to register owner auth methods, and the first-admin seed in `registerNode`; in `instrumentation.ts` before #8), `app/classic-home.tsx` (one import and one `<AccountMenu />` in the top-right pill; `app/page.tsx` before #8), `.env.example` (one block).
- **Likely conflicts:** upstream edits near the owner identity validation in `instrumentation-node.ts`, or to the top-right pill in `app/classic-home.tsx`. Keep the blocks marked "Fork-only".
- **Not covered:** with upstream's workbench home on (`NEXT_PUBLIC_WORKBENCH_ENABLED=true`), the home page is the workbench, which has no account menu; the fork runs with it off.
- **Depends on upstream contracts:** `configureOwnerAuthentication` and `OwnerAuthMethod` in `lib/server/identity/`, `applySchemaMigrations` in `@openmaic/storage/pg-migrations`, `POST /api/identity/claim`. If upstream changes these, `lib/server/accounts/auth-method.ts` and `store.ts` need the matching change.

### #3 Accounts and roles, stages 3 to 6: enforcement, catalogue, user management, viewer mode

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/3 (merge commit `62e081b`)
- **What:**
  - *Enforcement (stage 3).* Every request passes an access gate in `proxy.ts` (`middleware.ts` before #8) that reads the role from the signed session cookie and applies one rule table, `lib/accounts/route-policy.ts`. An API route missing from the table is admin-only. Guests cannot create, generate, chat or configure; students view and take part; teachers create and publish; admins also configure models and manage users. Model settings are one site-wide record (`site:settings`) instead of one per owner.
  - *Public courses and catalogue (stage 4).* A course that is not public can be opened only by a logged-in account. `GET /api/courses` and a catalogue on the home page list the courses the visitor may open; owners and admins get a public/private switch.
  - *User management (stage 5).* `/admin/users` and `/api/admin/users*`: add accounts, change roles, reset passwords, disable accounts. `/api/admin/courses/[id]` lets an admin change any course's visibility.
  - *Viewer mode (stage 6).* `OPENMAIC_VIEWER_MODE=true` refuses creation, publishing, settings and user management for every role and starts no background workers.
- **Session tokens:** the cookie's signed token lives 10 minutes and the gate renews it against the database, so a disabled user, a logout or a role change reaches every route within 10 minutes, and at once on routes that resolve the owner. Changing a role or password, or disabling an account, deletes its sessions.
- **New environment variables:** `OPENMAIC_VIEWER_MODE`, `OPENMAIC_INTERNAL_URL` (optional).
- **Files added (fork-owned):** `lib/accounts/route-policy.ts`, `lib/server/accounts/{gate,guard,courses,admin}.ts`, `app/api/auth/{session,course}/route.ts`, `app/api/courses/route.ts`, `app/api/admin/users/route.ts`, `app/api/admin/users/[id]/route.ts`, `app/api/admin/courses/[id]/route.ts`, `app/admin/users/page.tsx`, `components/accounts/course-catalogue.tsx`, `tests/accounts/route-policy.test.ts`
- **Upstream files changed (each change marked "Fork-only"):**
  - `proxy.ts`: `next()` takes an optional account pass, plus `applyAccountGate()` called first, before upstream's deprecated-header check and the access-code check; upstream's `forward()` passes the account on.
  - `lib/server/instrumentation-node.ts`: in viewer mode no background work starts: legacy import, asset and checkpoint collectors, PBL lifecycle and watchdog, generation, render-queue, extraction and agent workers.
  - `lib/persistence/workspace-model-config.ts`: read and save map the owner to the site-wide key when accounts are on.
  - `app/api/model-config/route.ts` (PUT) and `app/api/model-config/import/route.ts`: a second admin check inside the handler.
  - `app/classic-home.tsx`: the composer is shown only to roles that may create; the catalogue is added. `app/page.tsx` passes `accountsOn` from the server, so with accounts off the composer shows at once, exactly as upstream.
  - `components/settings/index.tsx`: non-admins see only the General section.
- **Likely conflicts:** `proxy.ts` around `forward()`, the top of `ClassicHomePage` and the composer block in `app/classic-home.tsx`, the `listed` function in `components/settings/index.tsx`, the list of workers in `instrumentation-node.ts` (a new upstream worker must also be skipped in viewer mode).
- **After every upstream resync:** new upstream API routes are admin-only until a row is added for them in `lib/accounts/route-policy.ts`. Run `pnpm vitest run tests/accounts`, then check the new routes against the table.
- **Known limits:** an admin can change any course's visibility but cannot edit or delete a course owned by someone else (upstream's document store is owner-only). Courses made anonymously before accounts were turned on stay with their anonymous owner unless that browser logs in as a teacher or admin, which claims them.

### #4 Token usage is shown to admins only

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/4 (change commit `1624917`)
- **What:** with accounts on, the token usage dashboard in Settings > General is rendered only for an admin. Its data route was already admin-only, so students and teachers saw a panel that could not load.
- **Files:** `components/settings/general-settings.tsx`
- **Likely conflicts:** upstream edits around `<UsageDashboard />` in that file.

### #5 Viewer deployment on an embedded database, with content snapshots

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/5 (merge commit `11a5ba4`, change commit `fae7237`)
- **What:** a public viewer server that needs no database service, fed from a local authoring server. Operator guide: [VIEWER_DEPLOYMENT.md](VIEWER_DEPLOYMENT.md).
  - *Embedded database.* `DATABASE_URL=pglite:<directory>` runs PostgreSQL inside the server process (PGlite) with its data in a directory. No SQL is translated: every store issues the PostgreSQL it already issues, and upstream's own test suite runs those stores on PGlite. PGlite is one session, so `EmbeddedPool` gives it the surface of a node-postgres pool and takes turns on it: a checked-out client holds the session until released, and a statement that waits longer than `OPENMAIC_EMBEDDED_DB_LOCK_WAIT_MS` fails instead of hanging. Refused at boot unless `OPENMAIC_VIEWER_MODE=true` and `OPENMAIC_ACCOUNTS_ENABLED=true`.
  - *Content snapshots.* `pnpm viewer:export` writes the course content of the authoring PostgreSQL database to `viewer-snapshot.ndjson.gz`, read in one REPEATABLE READ transaction. A viewer imports the file as it starts, before it serves, in one transaction. The import replaces content tables and never writes the viewer's own tables, so learner progress, chat history and login sessions survive every update. A snapshot is imported once, and is refused (the viewer keeps what it had) when it is incomplete or from a different schema version.
  - *Distribution.* `pnpm viewer:build` writes `dist/viewer/`: the Docker image as a tar file, a compose file, the snapshot and an env example. `--target folder` builds a `node server.js` folder instead, into its own build directory so it does not replace `.next`.
- **Which tables a snapshot carries** is one list, `SNAPSHOT_TABLES` in `lib/server/viewer/snapshot-format.ts`, with how each meets the viewer's rows (`replace`, `merge`, `insert-missing`). `VIEWER_OWNED_TABLES` in the same file lists what an import refuses to write. `workspace_model_config` is deliberately not carried: it holds keys sealed with the authoring deployment's instance secret.
- **New environment variables:** `OPENMAIC_VIEWER_SNAPSHOT` (default `data/viewer-snapshot.ndjson.gz`), `OPENMAIC_EMBEDDED_DB_LOCK_WAIT_MS` (default 60000), `OPENMAIC_DIST_DIR` (build only, set by `viewer:build`).
- **New database table (viewer only):** `fork_viewer_snapshots`, the log of imported snapshots. No upstream table is changed.
- **Files added (fork-owned):** `lib/persistence/embedded-database.ts`, `lib/server/viewer/{embedded-boot,snapshot-format,snapshot-export,snapshot-import}.ts`, `scripts/viewer-export.ts`, `scripts/viewer-build.mjs`, `docker-compose.viewer.yml`, `viewer.env.example`, `VIEWER_DEPLOYMENT.md`, `tests/viewer/{embedded-database,snapshot}.test.ts`
- **Upstream files changed (each change marked "Fork-only"):**
  - `lib/persistence/server-provider.ts`: the default pool factory sends `pglite:` to `createDatabasePool` and anything else to upstream's `defaultPersistencePool`.
  - `lib/persistence/schema-boot-check.ts`: the default pool factory is `createDatabasePool`, which opens a node-postgres pool for anything but `pglite:`.
  - `lib/server/agent-runtime/event-notify-bus.ts`: `ensureConnected` returns at once on the embedded database (no second connection to LISTEN on; streams keep their fallback polls).
  - `lib/server/instrumentation-node.ts` (`instrumentation.ts` before #8): three blocks. The embedded database is opened and a new snapshot imported before the admin seed, and `registerNode` waits for it; the configuration check beside the accounts check; the embedded database is closed at shutdown.
  - `next.config.ts`: `@electric-sql/pglite` in `serverExternalPackages` and its runtime files in `outputFileTracingIncludes`; `distDir` from `OPENMAIC_DIST_DIR` when set.
  - `.env.example`: one block at the end.
  - `package.json`, `pnpm-lock.yaml`: `@electric-sql/pglite` moved from `devDependencies` to `dependencies` (same version); scripts `viewer:export` and `viewer:build`.
- **Likely conflicts on resync:**
  - `lib/server/instrumentation-node.ts`: upstream edits around the accounts check or the shutdown hook. Keep the three marked blocks.
  - `lib/persistence/server-provider.ts`, `schema-boot-check.ts`: upstream edits to the default `poolFactory` parameter or the `pg` import.
  - `next.config.ts`: upstream additions to the same two lists. Keep both.
  - `package.json` / `pnpm-lock.yaml`: if upstream bumps `@electric-sql/pglite`, take its version and keep the package under `dependencies`.
- **After every upstream resync:**
  - Run `pnpm vitest run tests/viewer`.
  - A new upstream table that holds course content must be added to `SNAPSHOT_TABLES`, or viewers will not receive it. Compare the tables of a migrated database with the list.
  - A new place that opens a database connection from `DATABASE_URL` (`new Pool(` or `new Client(` under `lib/` or `app/`) must go through `createDatabasePool`, or be skipped on a viewer.
  - Rebuild the viewer distribution and export a fresh snapshot from the same release: a snapshot from a different schema version is refused.
- **Depends on upstream contracts:** the schema migration records in `openmaic_schema_migrations` (`@openmaic/storage/pg-migrations`), `getServerPersistenceProvider`'s `poolFactory` parameter, the `isPool` test in `pg-migrations.ts` (it reads `totalCount`, `idleCount` and `waitingCount`), and upstream continuing to run its stores on PGlite in tests.
- **Known limits:** the embedded database serves one statement or transaction at a time; learner data on the viewer does not flow back to the authoring server; private courses and password hashes are in the snapshot; media kept in S3 and courses still stored as files in `data/classrooms` are not.

### #6 Viewer: Linux deployment without Docker, narration voices, reverse-proxy fix

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/6 (branch `feat/viewer-linux-deploy`)
- **What:** what the first real viewer deployment (https://learn.studylk.org, a 1 GB GCP VM that also hosts two other sites behind nginx) needed:
  - *Without Docker.* `pnpm viewer:build --target folder` built on Linux now also writes a systemd service (`deploy/viewer/openmaic-viewer.service`), a Caddy configuration and an nginx site for a server whose nginx already serves other sites. The snapshot goes to `dist/viewer/snapshot/` for both targets. VIEWER_DEPLOYMENT.md has the Ubuntu steps (swap, Node.js, service user, layout under `/opt/openmaic-viewer`) and how to build on Linux from Windows (WSL).
  - *Narration.* A viewer with no `openmaic.yml` has narration unassigned, so lessons played silently. `deploy/viewer/openmaic.yml` narrates with browser voices (free, no key), declares no chat model and sets `allowUserKeys: false`. The build ships it, `docker-compose.viewer.yml` mounts it, and the folder layout reads it through `OPENMAIC_CONFIG`.
  - *Reverse proxy.* Behind nginx the account gate called the app's public address with the wrong port for its course-visibility and session checks, so every course page redirected to the home page. The service file and the compose file now set `OPENMAIC_INTERNAL_URL` to the app's own port.
- **Files added (fork-owned):** `deploy/viewer/{openmaic-viewer.service,Caddyfile,nginx-site.conf,openmaic.yml}`
- **Files changed (fork-owned, from #5):** `scripts/viewer-build.mjs` (its folder target repeats the steps of `pnpm build`: keep them in step with `package.json`), `docker-compose.viewer.yml`, `viewer.env.example`, `VIEWER_DEPLOYMENT.md`
- **Dropped in #8:** the `.dockerignore` line `**/node_modules`; upstream now has it.
- **Upstream files changed:** none.
- **Likely conflicts on resync:** none; every file is fork-owned.
- **Known limits:** browser voices depend on the visitor's device (a Tamil course needs a Tamil voice installed). The folder build must be made on Linux with a glibc no newer than the server's.

### #7 Classroom layout for phones (dropped in #8)

- **Dropped in #8:** upstream v1.7.1 ships its own phone classroom (a mobile mode with bottom navigation, rotation to landscape and a foldable dock), so following this file's rule the fork's version was removed and upstream's kept: `lib/hooks/use-phone-layout.ts`, its test, the two tip texts and every marked block in `PlaybackChromeRoot.tsx`, `roundtable/index.tsx` and `canvas-area.tsx` are gone. The record below is kept for history.

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/7 (branch `feat/viewer-phone-layout`). Plan: https://claude.ai/artifact/UPj32aC3GXeAqyi6rypdkb
- **What:** on a phone the classroom no longer shows the desktop layout scaled down. Laptops and tablets are unchanged.
  - *Held upright* (narrower than 640 px): the slide area is exactly one 16:9 slide of the screen's width, with no empty band, and the slide fills its box (`canvasPercentage` 100, as the workbench uses). The discussion bar takes the rest of the height; its teacher and classmate columns become one row of avatars above a full-width speech area. At 375 × 812 the slide grew from about 283 to 345 px wide and the speech text from about 80 to 307 px.
  - *Held sideways* (shorter than 500 px): the presentation layout without full screen. The slide fills the height, narration shows as subtitles over it, and the toolbar stays shown.
  - *Tip:* a one-time "Turn your phone sideways for a bigger slide" above the discussion bar when upright, dismissed with a tap and remembered in the browser (`localStorage` key `openmaic.rotateTipDismissed`). Translated in all 13 locales.
  - *Slide box fix (all screens):* the classroom's slide box used `aspect-[16/9] h-full max-h-full max-w-full`, which keeps the full height when the width runs out first: a tall white card with the slide letterboxed inside. It is now the largest 16:9 box both ways, in CSS (the slide area is a size container, width `min(100cqw, 100cqh * 16/9)`). Where the height runs out first, as on every laptop, the box is identical to before.
- **The rule:** `lib/hooks/use-phone-layout.ts` (fork-owned) decides portrait, landscape or neither, from two numbers (`PHONE_MAX_WIDTH_PX`, `PHONE_MAX_HEIGHT_PX`). Tests: `tests/hooks/phone-layout.test.ts`.
- **Upstream files changed (each change marked "Fork-only"):**
  - `components/edit/PlaybackChromeRoot.tsx`: `usePhoneLayout`; `presentingLayout` (presentation layout, also for a phone held sideways) used for the header, the scene height, the discussion bar wrapper and its `isPresenting` prop, while full screen, controls and keys still follow `isPresenting`; the slide area's height upright; `canvasPercentage` 100 on phones; the tip. New props passed to `Roundtable`: `phonePortrait`, `fullscreenActive`.
  - `components/roundtable/index.tsx`: props `phonePortrait` and `fullscreenActive`; with `phonePortrait` the root fills its parent, the three columns are a two-row grid, decorations are hidden, the speech bubble is full width and capped to its card (a size container). The toolbar's full-screen button reads `fullscreenActive`.
  - `components/canvas/canvas-area.tsx`: the slide area is a size container; the classroom's `StageViewport` sizes itself with `cqw`/`cqh`.
  - `lib/i18n/locales/*.json`: `stage.rotateTip`, `stage.rotateTipDismiss` in all 13 locales.
- **Likely conflicts on resync:** `PlaybackChromeRoot.tsx` and `roundtable/index.tsx` are large and change often upstream; keep every block marked "Fork-only". If upstream reworks the discussion bar's three columns, redo the phone grid on the new markup. New upstream locale keys near `stage.courseComplete` may touch the same lines.
- **Known limits:** the course header keeps its desktop height on phones. On a phone the slide card settles into its size over 0.7 s after the page loads (the card's existing `transition-all`). Checked at 375 × 812, 360 × 740 and 812 × 375 in a browser and on a laptop size; not yet on a real phone.

### #8 Sync with upstream release v1.7.1

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/8 (branch `sync/upstream-v1.7.1`). Plan: https://claude.ai/artifact/JGtmvYcpw6igvyowhWZnfr
- **What:** upstream release v1.7.1 (393 commits since `7d324aa`) merged into the fork. Not upstream `main`, which adds the unreleased Runtime process and Node.js 24.
- **Moved, not changed:** the account gate from `middleware.ts` to `proxy.ts`; start-up blocks from `instrumentation.ts` to `lib/server/instrumentation-node.ts`; the home page additions from `app/page.tsx` to `app/classic-home.tsx`; Tamil voice handling into `lib/audio/browser-speech-text.ts`. Each section above names its files as they are now.
- **Dropped:** #7 (upstream's phone classroom replaces it) and the `.dockerignore` line from #6 (upstream has it).
- **Upgrade conditions (upstream's):** the database upgrade is one-way from 1.4.0 (back up first; servers exit when a newer release migrates the database); legacy provider variables, `server-providers.yml` and deprecated provider headers are retired in favour of `openmaic.yml` (1.6.0, 1.7.0).
- **New upstream API routes (43):** reviewed against `lib/accounts/route-policy.ts`. `GET /api/stages/[id]/roster` reads a course like `/scenes` and joined that row. The rest stay admin-only on purpose: sandbox and PBL v3 workspace routes (off until a sandbox provider is configured), ChatGPT-plan sign-in (model setup), `/api/github-stars` (workbench home only). Routes under existing prefixes (`/api/pbl`, `/api/materials`, `/api/model-config`) follow their rows.
- **New upstream tables:** `asset_root_refs`, `asset_blob_stages` and `asset_prefixed_bytes` stay out of viewer snapshots: roots only keep media alive for the collector and never make it readable, stages are uploads in progress, prefixed bytes are sandbox data. PBL v3 and sandbox tables are learner and authoring state.
- **Checked:** the authoring server ran v1.7.1 against a copy of the local database (migrations applied once, courses open, student login, role limits and logout); a viewer imported a snapshot from that copy; upstream's phone classroom at 375 × 812.
- **Tests:** 38 of 20,612 failed in a full run on this machine; all but one also fail on clean v1.7.1 or with the local `openmaic.yml` in place, and the one (`tests/pbl/v3/beta-clarity.test.ts`, which wants every language to translate the PBL step names) is fixed by translating those names into Tamil. 4 tests in `tests/workbench/material-seed-cold.test.ts` fail on clean v1.7.1 as well, and date tests need `TZ=UTC` (the machine is UTC+13).

### #9 Notice when the device has no voice for the narrated language

- **PR:** https://github.com/senthil-nz/OpenMAIC/pull/9 (branch `feat/missing-voice-notice`)
- **What:** browser narration picks an installed voice by the text's language. On a device with none for that language (no Tamil voice on many Linux installs, or in browsers that expose only the system's local voices) the browser read the text with another language's voice and it came out wrong, with no hint why. The player now shows a warning once per language and page: "No Tamil voice is installed on this device…", naming the language in the interface language and saying how to add a voice or which browser to use. It stays quiet while the voice list is still loading, matches voices by language rather than region (`ta-LK` serves `ta-IN`), and says nothing when a voice was chosen explicitly.
- **Files added (fork-owned):** `lib/audio/missing-voice-notice.ts`, `tests/audio/missing-voice-notice.test.ts`
- **Upstream files changed:** `lib/audio/browser-speech-player.ts` (one marked import and one line in `speakCurrent()`), the 13 interface locale files (`voice.missingForLanguage`; Tamil translated, the others English until the translation follow-up).
- **Likely conflicts on resync:** upstream edits to how `speakCurrent()` applies the resolved voice. Keep the `else noticeMissingVoice(...)` line after `if (voice) utterance.voice = voice;`.

## Unmerged work

None.

### Local-only configuration (not committed)

These live only on the local machine (`openmaic.yml`, `.env.local`) and are not in git. Back them up before a resync and re-check them after.

- Ollama Cloud as an LLM provider.
- Browser voice (Web Speech) as the TTS provider.
- Accounts switched on, with a locally generated `OPENMAIC_SESSION_SECRET` and the admin username.

## Resync procedure

```bash
# one-time
git remote add upstream https://github.com/THU-MAIC/OpenMAIC.git

# each resync
git fetch upstream tag vX.Y.Z    # a release tag: upstream cuts releases from release branches
git checkout main
git checkout -b sync/upstream-vX.Y.Z
git merge vX.Y.Z                 # merge, not rebase: keeps fork PR history intact
# resolve conflicts using the "Likely conflicts" notes above
pnpm install
NODE_OPTIONS=--max-old-space-size=8192 npx tsc --noEmit
TZ=UTC pnpm vitest run tests/i18n tests/workbench tests/audio tests/video-export tests/accounts tests/viewer
git push -u origin sync/upstream-vX.Y.Z   # open a PR into the fork's main
```

In the sync PR itself, update **Last synced with upstream** above, mark any entry that upstream now covers as dropped, and give Tamil every new interface key (English until translated) so the i18n key check passes.
