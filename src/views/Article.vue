<template>
  <div class="article-page" v-if="article">
    <div class="article-hero" :style="{ backgroundImage: `url(${article.cover})` }">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="article-tags">
          <span v-for="tag in article.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <h1 class="article-title">{{ article.title }}</h1>
        <div class="article-meta">
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            {{ article.date }}
          </span>
        </div>
      </div>
    </div>

    <article class="article-content">
      <div class="article-body" v-html="article.content"></div>
      <div class="article-footer">
        <router-link to="/" class="back-home">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          返回首页
        </router-link>
      </div>
    </article>
  </div>
  <div class="not-found" v-else>
    <h2>文章未找到</h2>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '../data/articles.js'

const route = useRoute()
const article = computed(() => {
  const id = parseInt(route.params.id)
  return articles.find(a => a.id === id)
})
</script>

<style scoped>
.article-page {
  min-height: 100vh;
  padding-bottom: 48px;
}

.article-hero {
  position: relative;
  height: 450px;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(26, 26, 46, 0.4) 0%,
    rgba(26, 26, 46, 0.8) 100%
  );
}

.hero-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 48px 24px;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.article-tags {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
}

.tag {
  padding: 6px 16px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.article-title {
  font-family: var(--font-heading);
  font-size: 2.8rem;
  font-weight: 700;
  color: white;
  line-height: 1.3;
  margin-bottom: 20px;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.8s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.article-meta {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
}

.article-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 48px 24px;
}

.article-body {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
}

.article-body :deep(h2) {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 40px 0 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--color-primary);
}

.article-body :deep(p) {
  margin-bottom: 20px;
}

.article-footer {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--color-border);
}

.back-home {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--color-primary);
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-home:hover {
  color: var(--color-secondary);
  transform: translateX(-4px);
}

.not-found {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.not-found h2 {
  color: var(--color-text);
}

.not-found a {
  color: var(--color-primary);
  text-decoration: none;
}

@media (max-width: 768px) {
  .article-hero {
    height: 350px;
  }

  .hero-content {
    padding: 32px 16px;
  }

  .article-title {
    font-size: 2rem;
  }

  .article-content {
    padding: 32px 16px;
  }

  .article-body {
    font-size: 1rem;
  }

  .article-body :deep(h2) {
    font-size: 1.5rem;
  }
}
</style>