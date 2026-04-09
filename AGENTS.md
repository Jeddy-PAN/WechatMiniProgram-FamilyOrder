# Repository Guidelines

## Project Structure & Module Organization
This repository is a `uni-app` front end for a WeChat Mini Program. Application entry points live at `main.js`, `App.vue`, `pages.json`, and `manifest.json`. Screen-level code is organized under `pages/` by feature, for example `pages/index/index.vue` and `pages/my/my.vue`. Reusable UI lives in `components/`, shared logic in `common/`, mock or API adapter modules in `api/`, and Pinia state in `store/`. Static images and styles belong in `static/` and `uni.scss`. Treat `unpackage/dist/dev/mp-weixin/` as generated build output; do not hand-edit it.

## Build, Test, and Development Commands
There is no `package.json` or repo-local CLI script set checked in. Use HBuilderX for the standard workflow:

- `Run -> Run to Mini Program Simulator`: start local development against WeChat DevTools.
- `Build -> WeChat Mini Program`: generate distributable files in `unpackage/dist/dev/mp-weixin/`.
- `git status`: verify only intended source files changed before committing.

If you add a scriptable CLI workflow later, document it here and keep output directories unchanged.

## Coding Style & Naming Conventions
Follow the existing style: tabs for indentation, single quotes in JavaScript, and no semicolons unless required. Keep Vue SFCs split into `template`, `script`, and `style lang="scss"` blocks. Name page directories by route segment (`pages/order/detail.vue`), keep reusable component folders in kebab-case (`components/uni-popup/`), and preserve existing API module names such as `productList.js` and `martDetail.js`. Prefer small Pinia actions and utility helpers over duplicating page logic.

## Testing Guidelines
No automated test framework is configured in this repository today. Validate changes manually in the WeChat Mini Program simulator, especially navigation, cart state, family-member flows, and storage-backed behavior in `store/` and `common/family.js`. When fixing bugs, describe the reproduction steps in the PR and list the pages you smoke-tested.

## Commit & Pull Request Guidelines
The current Git history is minimal and uses short English summaries (`Firstly design the front end`). Keep future commits concise, imperative, and scoped, for example `Add member preference editor`. Pull requests should include a short description, affected pages or components, manual test notes, and screenshots for UI changes. Link related issues when available and call out any changes to mock data or configuration files.

项目结构

  FoodMenu/
  ├─ .git/                         Git 元数据
  ├─ api/                          数据接口层，当前更像本地 mock 数据源
  ├─ common/                       通用工具与本地数据处理
  ├─ components/                   可复用组件
  ├─ pages/                        页面目录，按业务模块拆分
  ├─ static/                       静态资源：图片、全局样式
  ├─ store/                        Pinia 全局状态
  ├─ unpackage/                    uni-app 编译产物
  ├─ AGENTS.md                     仓库协作说明
  ├─ App.vue                       应用根组件
  ├─ main.js                       应用入口，挂载 Pinia / API / util
  ├─ manifest.json                 uni-app / 平台构建配置
  ├─ pages.json                    页面路由、tabBar、全局样式配置
  ├─ project.config.json           微信开发者工具项目配置
  ├─ project.private.config.json   本地私有开发配置
  ├─ readme.md                     项目说明
  ├─ uni.scss                      全局 SCSS 变量与样式入口
  └─ LICENSE                       许可证

  核心目录说明

  - api
      - 每个文件对应一类数据，如 categories.js、productList.js、orders.js。
      - api/index.js 是统一入口，按名称返回数据，当前通过 setTimeout 模拟异步请求，所以这层主要是“假接口 / 本地数据适配层”。
  - common
      - common/util.js：通用工具函数。
      - common/family.js：家庭成员、本地存储资料相关逻辑。
      - common/uqrcode.js：二维码相关能力。
  - components
      - uni-*：通用 UI 组件，如导航栏、弹窗、图标、过渡动画。
      - modal、list-cell、nomore：业务中频繁复用的小组件。
      - jyf-parser：富文本解析。
      - J-skeleton：骨架屏。
  - pages
      - home、index、mart、order、my：主 tab 页面。
      - addresses：成员/地址选择与新增。
      - pay：下单、备注。
      - integrals：积分商城、积分明细。
      - gifts、task-center：礼品卡、任务中心等次级业务页。
      - 这里是 review 的主体，重点看页面是否直接耦合过多数据和状态。
  - store
      - store/index.js：Pinia 状态中心，管理成员、点餐方式、备注等全局状态。
  - static
      - images/：页面图片资源。
      - styles/：样式资源。
      - 主要看资源组织是否清晰、是否有重复图片。
  - unpackage
      - 编译输出目录，通常不作为手改代码 review 重点。
      - 一般重点 review 源码，不看这里，除非你要排查构建产物问题。

  几个关键入口文件

  - main.js
      - 应用启动入口，创建 app，注入 Pinia，并把 $api、$util 挂到全局。
  - App.vue
      - 根组件，适合看全局生命周期和全局样式入口。
  - pages.json
      - 页面注册、tabBar、全局样式定义，review 路由时先看这里。
  - manifest.json
      - 平台打包与应用级配置。

  建议你的 review 顺序

  1. 先看 main.js 和 pages.json，明确应用入口和页面结构。
  2. 再看 store/index.js 和 api/index.js，搞清楚状态流和数据来源。
  3. 最后按 pages/ 逐个 review 页面，再反查它依赖的 components/ 和 common/。

  如果你愿意，我下一步可以直接按这个结构继续给你做一版“review 导航图”，告诉你每个目录优先看哪些文件。