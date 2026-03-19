# ACG Cosmos - 二次元主题网站模板

![Vue 3](https://img.shields.io/badge/Vue-3.4+-42b883?style=flat&logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/License-MIT-FB7185)

一个采用粉蓝配色的二次元风格 Vue 3 网站模板，支持日/夜主题切换。

## 特性

- 🌸 **粉蓝主题** - 樱花粉 + 天空蓝的清新配色
- 🌙 **日/夜模式** - 支持手动切换，跟随系统偏好
- 📱 **响应式设计** - 完美适配移动端/平板/桌面
- ✨ **流畅动画** - 卡片悬停、页面切换、浮动粒子效果
- 📝 **4篇示例文章** - 原创二次元内容

## 快速开始

```bash
# 克隆项目
git clone https://github.com/your-repo/acg-cosmos.git
cd acg-cosmos

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

访问 http://localhost:5173/

## 主题系统

### 配色方案

本项目提供完整的主题配置，位于 `src/theme/index.js`:

```javascript
import { theme, gradients, shadows } from '@/theme'

// 获取当前主题色
const colors = theme.light.colors   // 亮色主题
const colors = theme.dark.colors    // 暗色主题

// 使用渐变
const gradient = gradients.primary  // 'linear-gradient(135deg, #FFB7C5, #89CFF0)'
```

#### 亮色主题 (Light)

| 变量 | 颜色值 | 用途 |
|------|--------|------|
| `--color-primary` | `#FFB7C5` | 樱花粉 - 主色调 |
| `--color-secondary` | `#89CFF0` | 天空蓝 - 辅助色 |
| `--color-bg` | `#FFF5F7` | 背景色 |
| `--color-card` | `#FFFFFF` | 卡片背景 |
| `--color-text` | `#4A4A4A` | 主文字 |
| `--color-border` | `#FFE4E8` | 边框色 |

#### 暗色主题 (Dark)

| 变量 | 颜色值 | 用途 |
|------|--------|------|
| `--color-primary` | `#FFB7C5` | 樱花粉 - 主色调 |
| `--color-secondary` | `#7EC8E3` | 深海蓝 - 辅助色 |
| `--color-bg` | `#1A1A2E` | 深紫蓝背景 |
| `--color-card` | `#252542` | 卡片背景 |
| `--color-text` | `#E8E8E8` | 主文字 |
| `--color-border` | `#3D3D5C` | 边框色 |

### 使用方式

#### 1. 在组件中使用 CSS 变量

```vue
<template>
  <div class="card">
    <h2>标题</h2>
  </div>
</template>

<style scoped>
.card {
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
}
</style>
```

#### 2. 使用 JS 获取主题颜色

```javascript
import { useTheme } from '@/composables/useTheme'

export default {
  setup() {
    const { isDark, getColors } = useTheme()

    // 响应式获取当前颜色
    const colors = computed(() => getColors())

    return { colors }
  }
}
```

#### 3. 使用预定义渐变

```javascript
import { gradients } from '@/theme'

// 可用渐变
gradients.primary   // 粉→蓝
gradients.secondary // 蓝→粉
gradients.warm      // 粉色系
gradients.cool      // 蓝色系
gradients.sunset    // 粉→金
gradients.aurora    // 三色渐变
```

### 主题切换

```javascript
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()

// 切换主题
toggleTheme()

// 判断当前模式
if (isDark.value) {
  console.log('当前是暗色模式')
}
```

## 项目结构

```
acg-cosmos/
├── src/
│   ├── theme/           # 主题配置
│   │   └── index.js     # 配色、字体、间距等
│   ├── composables/     # Vue 组合式 API
│   │   └── useTheme.js  # 主题管理
│   ├── components/      # 组件
│   │   ├── NavBar.vue
│   │   ├── Footer.vue
│   │   ├── Carousel.vue
│   │   ├── ArticleCard.vue
│   │   ├── ThemeToggle.vue
│   │   └── BackToTop.vue
│   ├── views/           # 页面视图
│   │   ├── Home.vue
│   │   └── Article.vue
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── data/            # 数据
│   │   └── articles.js
│   ├── style.css        # 全局样式
│   ├── App.vue
│   └── main.js
├── index.html
└── package.json
```

## 定制化

### 修改主题色

编辑 `src/theme/index.js`:

```javascript
export const theme = {
  light: {
    colors: {
      primary: '#YOUR_COLOR',    // 修改主色
      secondary: '#YOUR_COLOR',  // 修改辅色
      // ...
    }
  }
}
```

### 添加新主题

```javascript
export const theme = {
  light: { ... },
  dark: { ... },
  pink: {  // 新主题
    name: 'Pink',
    colors: {
      primary: '#FF69B4',
      secondary: '#FF1493',
      // ...
    }
  }
}
```

### 添加新组件示例

```vue
<template>
  <button class="custom-btn">
    <slot>按钮</slot>
  </button>
</template>

<style scoped>
.custom-btn {
  background: var(--color-primary);
  color: var(--color-text);
  border: none;
  border-radius: var(--radius-lg, 16px);
  padding: 12px 24px;
  font-family: var(--font-body);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.custom-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}
</style>
```

## 技术栈

- **Vue 3** - 渐进式前端框架
- **Vite** - 下一代前端构建工具
- **Vue Router** - 官方路由管理器

## 浏览器支持

- Chrome >= 90
- Firefox >= 88
- Safari >= 14
- Edge >= 90

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License - 自由使用于个人和商业项目。

---

Made with 💖 by ACG Cosmos