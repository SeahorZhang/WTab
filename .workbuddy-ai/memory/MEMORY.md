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

## 视觉风格

- **对话框与右键菜单保留玻璃质感**（`.glass-strong` / `.glass-menu`），这是用户认可的。
- **顶部设置按钮必须保持纯图标**：`Icon` 直接放在 `nav` 里，`text-white opacity-50`，
  hover 旋转 + 提高不透明度。不要包 `<button>`、不要加任何背景圆盘/毛玻璃底盘——
  2026-12-05 试过 6 种底盘方案（深玻璃、白玻璃、带高光描边等），用户全部否决。
- 图标卡片（`WidgetsContainer`）与时钟（`DateView`）保持白底卡片 / 无边框白字，不要加玻璃。

