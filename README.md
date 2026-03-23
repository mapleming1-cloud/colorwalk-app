# ColorWalk & ColorTalk

一个基于颜色的社交应用，包含两个品牌：ColorTalk（颜色论坛）和 ColorWalk（色彩漫步）。

## 功能特性

### ColorTalk - 颜色论坛
- **推荐**：浏览所有用户分享的笔记，类似 Instagram/小红书的内容流
- **音乐**：发现并分享你喜欢的音乐，包含音乐推荐分类
- **颜色**：
  - 选择颜色：通过颜色选择器筛选相关笔记
  - 色卡：收集和管理你的颜色卡片

### ColorWalk - 色彩漫步
- **AI相机识别**：使用相机拍摄物体，AI自动识别颜色并归类
- **颜色漫步**：根据识别的颜色开始你的漫步之旅

## 技术栈

- **框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式**：Tailwind CSS + shadcn/ui
- **图标**：Lucide React

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173/` 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
colorwalk-app/
├── src/
│   ├── components/       # React 组件
│   ├── data/            # 数据文件（颜色定义）
│   ├── hooks/           # 自定义 hooks
│   ├── lib/             # 工具函数
│   ├── types.ts         # TypeScript 类型定义
│   ├── App.tsx          # 主应用组件
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── public/              # 静态资源
├── index.html           # HTML 入口
├── package.json         # 项目配置
├── vite.config.ts       # Vite 配置
├── tailwind.config.js   # Tailwind 配置
└── tsconfig.json        # TypeScript 配置
```

## 主要组件

### Navigation
顶部导航栏，包含：
- Logo（点击切换 ColorTalk/ColorWalk）
- 搜索栏
- 导航按钮（推荐、音乐、颜色）
- 用户菜单

### ColorTalkMain
ColorTalk 主界面，管理三个子视图：
- Feed（推荐）：显示所有笔记
- Music（音乐）：音乐分享页面
- Palette（选择颜色）：颜色筛选页面
- Collection（色卡）：色卡收藏页面

### ColorWalkHome
ColorWalk 主界面，包含：
- 相机颜色识别功能
- 手动颜色选择

### CameraColorRecognition
相机颜色识别组件：
- 调用设备相机
- 拍照并识别颜色
- AI 颜色分类和归类

## 颜色系统

应用包含 12 大色系，每个色系有多个细分颜色：

- 红色系
- 橙色系
- 黄色系
- 绿色系
- 蓝色系
- 紫色系
- 粉色系
- 黑色系
- 白色系
- 灰色系
- 棕色系
- 金色系

## 开发说明

### 添加新组件

1. 在 `src/components/` 目录下创建新组件
2. 使用 TypeScript 定义 Props 接口
3. 遵循 shadcn/ui 组件规范

### 样式规范

- 使用 Tailwind CSS 进行样式开发
- 遵循 shadcn/ui 设计系统
- 保持一致的间距和颜色使用

### Git 提交规范

```
feat: 添加新功能
fix: 修复 bug
docs: 更新文档
style: 代码格式调整
refactor: 代码重构
test: 添加测试
chore: 构建/工具变动
```

## 部署

### 部署到 Vercel

```bash
npm run build
vercel --prod
```

### 部署到 Netlify

```bash
npm run build
netlify deploy --prod
```

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 许可证

本项目采用 MIT 许可证。

## 联系方式

如有问题或建议，请提交 Issue 或 Pull Request。

---

**用颜色记录生活，分享美好。** 🎨
