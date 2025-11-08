# 🚀 快速开始指南

## 第一步：安装 pnpm

如果你还没有安装 pnpm，请先安装：

```bash
npm install -g pnpm
```

验证安装：

```bash
pnpm --version
```

## 第二步：安装项目依赖

在项目根目录下运行：

```bash
pnpm install
```

这将安装所有必需的依赖包，包括：
- Electron
- React
- Vite
- Three.js
- TailwindCSS
- TypeScript
- 其他开发工具

## 第三步：启动开发环境

运行以下命令启动开发模式：

```bash
pnpm run electron:dev
```

这将：
1. 启动 Vite 开发服务器（端口 5173）
2. 自动打开 Electron 桌面窗口
3. 启用热模块替换（修改代码后自动刷新）
4. 打开开发者工具

## 🎯 你将看到什么

启动成功后，你会看到：

- ✨ 一个现代化的桌面应用窗口
- 🎨 紫色渐变背景的美观界面
- 🎮 左侧的控制面板
- 🌐 右侧的 3D 场景（包含旋转的立方体、圆环和球体）

## 🎮 如何交互

在 3D 场景中：
- **鼠标左键 + 拖拽** = 旋转视角
- **鼠标滚轮** = 缩放
- **鼠标右键 + 拖拽** = 平移视角

在控制面板中：
- 点击 "Count" 按钮查看状态更新

## 📝 开始编辑代码

现在你可以开始修改代码了！

### 修改 UI 样式

编辑 `src/App.tsx`，使用 TailwindCSS 类名：

```tsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Hello World
</div>
```

### 修改 3D 场景

编辑 `src/components/ThreeScene.tsx`：

```typescript
// 添加新的 3D 对象
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshStandardMaterial({ color: 0xff0000 })
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)
```

### 自定义颜色

编辑 `tailwind.config.js`：

```javascript
theme: {
  extend: {
    colors: {
      brand: '#your-color'
    }
  }
}
```

## 🏗️ 构建生产版本

准备好发布应用了？运行：

```bash
# Windows
pnpm run build:win

# macOS
pnpm run build:mac

# Linux
pnpm run build:linux
```

构建完成后，在 `release/` 目录下找到可安装的应用程序。

## ⚡ 常用命令

```bash
# 仅启动 Web 开发服务器（不启动 Electron）
pnpm run dev

# 预览构建结果
pnpm run preview

# 完整构建（所有平台）
pnpm run build
```

## 🆘 遇到问题？

### Electron 窗口不显示

1. 确保 Vite 服务器已启动（查看终端输出）
2. 等待几秒钟，让服务器完全启动
3. 检查防火墙是否阻止了连接

### 3D 场景是黑屏

1. 打开开发者工具（F12）查看错误
2. 确保浏览器支持 WebGL
3. 检查显卡驱动是否最新

### TailwindCSS 样式不生效

1. 确保运行了 `pnpm install`
2. 重启开发服务器
3. 清除浏览器缓存

### pnpm 命令未找到

1. 确保已全局安装：`npm install -g pnpm`
2. 或使用 `npx pnpm` 代替 `pnpm`

## 📚 下一步

- 阅读完整的 [README.md](./README.md)
- 查看 [TailwindCSS 文档](https://tailwindcss.com/docs)
- 学习 [Three.js 教程](https://threejs.org/manual/)
- 探索 [Electron API](https://www.electronjs.org/docs)

## 💡 开发技巧

1. **使用 TypeScript**: 享受类型安全和智能提示
2. **使用 Tailwind 插件**: 安装 VS Code 的 Tailwind CSS IntelliSense
3. **调试工具**: 使用 React DevTools 和 Chrome DevTools
4. **热重载**: 修改代码后自动刷新，无需重启

祝你开发愉快！🎉

