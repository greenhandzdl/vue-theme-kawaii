import { ref, watch, onMounted } from 'vue'
import { cssVariables, theme } from '../theme'

const isDark = ref(false)

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }

  const setTheme = (dark) => {
    isDark.value = dark
  }

  const getTheme = () => {
    return isDark.value ? theme.dark : theme.light
  }

  const getColors = () => {
    return getTheme().colors
  }

  const initTheme = () => {
    // 1. 优先从 localStorage 读取
    const savedTheme = localStorage.getItem('acg-cosmos-theme')
    if (savedTheme) {
      isDark.value = savedTheme === 'dark'
    } else {
      // 2. 其次跟随系统偏好
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyTheme()
  }

  const applyTheme = () => {
    const root = document.documentElement
    const cssVar = isDark.value ? cssVariables.dark : cssVariables.light

    // 注入 CSS 变量
    root.style.cssText = cssVar

    // 添加/移除 dark class
    if (isDark.value) {
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    } else {
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
    }

    // 保存到 localStorage
    localStorage.setItem('acg-cosmos-theme', isDark.value ? 'dark' : 'light')
  }

  // 监听主题变化
  watch(isDark, () => {
    applyTheme()
  })

  // 组件挂载时初始化
  onMounted(() => {
    initTheme()

    // 监听系统主题变化
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', (e) => {
      // 只有在没有手动设置偏好时才跟随系统
      if (!localStorage.getItem('acg-cosmos-theme')) {
        isDark.value = e.matches
      }
    })
  })

  return {
    isDark,
    toggleTheme,
    setTheme,
    getTheme,
    getColors,
    initTheme,
  }
}

// 导出主题配置供直接使用
export { theme, cssVariables, gradients, fonts, spacing, borderRadius, animations, shadows, breakpoints, mediaQueries } from '../theme'