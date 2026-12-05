# 项目长期约定（w-tab）

## 依赖版本

- **TypeScript 必须锁在 5.x（当前 `~5.9.3`），不要升到 6/7。**
  原因：`vue-tsc@3.4.0` 通过 `require.resolve('typescript/lib/tsc')` 加载编译器 API，
  而 TypeScript 7 的 `lib/tsc.js` 只是原生二进制的启动器（`execve` 到 Go 可执行文件），
  且 `package.json` 的 `exports` 未导出 `./lib/tsc`，会导致
  `ERR_PACKAGE_PATH_NOT_EXPORTED`，`pnpm build` 在 Vercel 上直接失败。
  vue-tsc 3.4.0 是当前最新版，尚不支持 TS 7。

## 资源约定

- 图标放在 `public/icons/`，地址用相对路径 `./icons/xxx.webp`。
  不要放回 `src/assets` 用 Vite 导入——构建 hash 变化会让 localStorage 里已存的地址失效。
- 背景图 `src/assets/imgs/bg.jpg` 走 Vite 导入，属于构建产物，可接受 hash 变化。
