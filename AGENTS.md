# Repository Guidelines

## Project Structure & Module Organization
This repository is a `uni-app` WeChat Mini Program for family meal planning and ordering. Core entry files are `main.js`, `App.vue`, `pages.json`, `manifest.json`, and `uni.scss`. Business pages live under `pages/`, with current active modules in `pages/home/`, `pages/index/`, `pages/order/`, `pages/my/`, `pages/pay/`, `pages/addresses/`, and `pages/mart/`. Shared UI components are in `components/`, shared business helpers in `common/`, Pinia state in `store/`, and API adapters or local mock modules in `api/`. Cloud function source is kept in `cloudfunctions/`, and cloud seed data lives in `cloudbase/seed/`.

## Build, Test, and Development Commands
Use HBuilderX or the `uni-app` workflow already used by this project:

- `Run -> Run to Mini Program Simulator`: start local debugging in WeChat DevTools.
- `Build -> WeChat Mini Program`: generate output into `unpackage/dist/dev/mp-weixin/`.
- `scripts/sync-cloudfunctions.ps1`: sync local cloud function sources when needed.
- `scripts/watch-cloudfunctions.cmd`: watch and sync cloud functions during repeated edits.

Do not hand-edit `unpackage/`; it is generated output.

## Coding Style & Naming Conventions
Follow the existing codebase style: tabs for indentation, single quotes in JavaScript, and Vue SFCs split into `template`, `script`, and `style lang="scss"`. Keep route pages in feature folders such as `pages/order/detail.vue`. Use kebab-case for reusable component folders and file names. Prefer small Pinia actions and helpers in `common/` over duplicating logic across pages.

## Testing Guidelines
No automated test suite is configured. Validate changes manually in WeChat DevTools, focusing on member bootstrap, profile editing, menu management, dining-member selection, order creation, and cloud sync behavior. When changing cloud-backed flows, test both first-launch registration and returning-user refresh.

## Commit & Pull Request Guidelines
Keep commits short, imperative, and scoped, for example `Refine menu management flow`. Pull requests should include the affected pages or modules, manual test notes, screenshots for UI changes, and any cloud function or seed-data impact. Avoid mixing unrelated cleanup with feature work.

## Security & Configuration Tips
Do not commit `unpackage/`, `node_modules/`, private IDE config, or environment-specific secrets. Treat `cloudfunctions/getOpenid` as a development utility, not a user-facing business feature.
