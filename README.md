# H5 Base Framework

基于 Vue 3 + Vite 的移动端 H5 多页应用（MPA）基础框架。

## 技术栈

- Vue 3.5 + Composition API
- Vite 5
- Vue Router 4
- Pinia
- Vue I18n
- Tailwind CSS 3 + mobile-first 规范
- BetterScroll 2.0
- Vant 4

## 目录结构

```
.
├── public/                     # 全局静态资源
├── src/
│   ├── components/             # 全局共享组件（按文件名自动注册）
│   ├── composables/            # Vue 组合式函数
│   ├── constants/              # 全局常量/枚举
│   ├── hooks/                  # 业务复用 hooks
│   ├── locales/                # 国际化资源
│   ├── utils/                  # 通用工具函数
│   └── packages/               # MPA 应用目录
│       ├── has-doc/            # 默认应用：组件库文档
│       └── <app>/              # 新增应用
│           ├── index.html      # 应用入口 HTML
│           ├── main.js         # 应用入口
│           ├── App.vue
│           ├── router/
│           ├── views/
│           ├── styles/
│           └── public/         # 应用级静态资源
├── dist/
│   └── <app>/                  # 各应用独立构建产物
├── .env.example
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 路径别名

| 别名 | 指向 |
|------|------|
| `@`  | 仓库根目录 `src/`（共享代码） |
| `@p` | 当前激活的 `src/packages/<app>/`（应用级代码） |

## 开发命令

```bash
# 启动默认应用（has-doc），端口默认 5173，被占用自动递增
npm run dev

# 启动指定应用
VITE_APP=has-doc npm run dev
PORT=5174 VITE_APP=has-doc npm run dev

# 构建指定应用，产物输出到 dist/<app>/
VITE_APP=has-doc npm run build
```

同时启动多个应用时，建议分别为其指定不同 `PORT`：

```bash
PORT=5173 VITE_APP=has-doc npm run dev
PORT=5174 VITE_APP=other-app npm run dev
```

## 新增应用

1. 在 `src/packages/` 下创建 `<app>/` 目录。
2. 添加 `index.html`、`main.js`、`App.vue` 等入口文件。
3. 应用级 `index.html` 中 favicon、入口脚本请使用相对路径，例如 `./vite.svg`、`./main.js`。
4. 运行 `VITE_APP=<app> npm run dev` 即可独立开发。

## 共享组件

所有 `.vue` 文件放在 `src/components/` 下，框架启动时会通过 `import.meta.glob` 自动 eager 加载，并按文件名注册为全局组件。组件名即文件名，例如 `BaseButton.vue` 注册为 `<BaseButton />`。

## 环境变量

复制 `.env.example` 为 `.env` 后按需修改：

| 变量 | 说明 |
|------|------|
| `VITE_APP` | 当前要启动/构建的 MPA 应用目录名 |
| `PORT` | 开发服务器端口，不设置时默认 5173 |
| `VITE_API_BASE_URL` | API 基础地址 |

## 构建产物

```bash
VITE_APP=has-doc npm run build
```

产物位于 `dist/has-doc/`，`index.html` 使用相对路径引用静态资源，可直接部署到任意路径。
