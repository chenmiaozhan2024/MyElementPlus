# My Element

一个基于 React 的组件库，致力于还原 [Element Plus](https://element-plus.org/) 的视觉样式与交互体验，让熟悉 Element Plus 的开发者也能在 React 项目中轻松使用。

## ✨ 特性

- **还原 Element Plus**：组件的样式、结构与交互高度还原 Element Plus，保持一致的视觉语言。
- **React 优先**：基于 React 与 TypeScript 编写，提供完整的类型定义。
- **丰富的组件**：覆盖按钮、输入框、选择器、折叠面板、下拉菜单、消息提示等常用场景。
- **开箱即用**：安装即可使用，无需复杂配置。
- **按需引入**：支持按需引入单个组件，有效减小打包体积。

## 📦 安装

```bash
npm install @my-element/components
# 或
pnpm add @my-element/components
# 或
yarn add @my-element/components
```

## 🚀 快速开始

```tsx
import { MyButton, MyInput } from '@my-element/components'

function App() {
  return (
    <>
      <MyButton type="primary">主要按钮</MyButton>
      <MyInput placeholder="请输入内容" />
    </>
  )
}

export default App
```

## 🧩 组件

| 组件 | 说明 |
| --- | --- |
| MyButton | 按钮 |
| MyIcon | 图标 |
| MyInput | 输入框 |
| MySelect | 选择器 |
| MyCollapse / MyCollapseItem | 折叠面板 |
| MyDropdown | 下拉菜单 |
| MyTooltip | 文字提示 |
| MySwitch | 开关 |
| MyTag | 标签 |
| MyLink | 链接 |
| MyMessage | 消息提示 |

## 📖 文档

完整的组件文档与示例，请访问项目文档站点（`docs` 目录）：

```bash
pnpm docs:dev
```

## 📁 项目结构

```
MyElement/
├── packages/
│   ├── components/    # 组件源码
│   ├── theme-chalk/   # 主题样式
│   └── utils/         # 工具函数与 hooks
├── docs/              # 文档站点（基于 Rspress）
└── play/              # 本地开发调试示例
```

## 📄 License

ISC
