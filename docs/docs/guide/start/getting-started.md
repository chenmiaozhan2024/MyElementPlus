# 快速开始

本节将介绍如何在项目中使用 My Element。

## 环境支持

My Element 是一个基于 React 的组件库，请确保你的项目满足以下条件：

- React ^18.0.0 或 ^19.0.0
- 现代浏览器（Chrome、Edge、Firefox、Safari 等）

## 使用包管理器安装

我们建议使用包管理器来安装 My Element：

```bash
npm install @my-element/components
# 或
pnpm add @my-element/components
# 或
yarn add @my-element/components
```

## 完整引入

如果你对打包后的体积大小不太敏感，可以直接完整引入：

```tsx
import { MyButton, MyInput, MySelect } from '@my-element/components'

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

## 按需引入

你也可以按需引入单个组件，以减小打包体积：

```tsx
import MyButton from '@my-element/components/component/MyButton/MyButton'

function App() {
  return <MyButton type="primary">主要按钮</MyButton>
}

export default App
```

## 开始使用

至此，你已经完成了安装与引入。现在可以前往 [组件](/components/component/MyButton) 页面，查看所有组件的用法与示例。
