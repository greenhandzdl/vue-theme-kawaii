<template>
  <div class="home">
    <Carousel :items="carouselItems" />

    <main class="main-content">
      <section class="articles-section">
        <div class="section-header">
          <h2 class="section-title">最新文章</h2>
          <p class="section-subtitle">发现更多精彩内容</p>
        </div>

        <div class="articles-grid">
          <ArticleCard
            v-for="article in articles"
            :key="article.id"
            :article="article"
          />
        </div>
      </section>
    </main>

    <div class="particles">
      <span v-for="n in 20" :key="n" class="particle" :style="getParticleStyle(n)"></span>
    </div>
  </div>
</template>

<script setup>
import { articles, carouselItems } from '../data/articles.js'
import Carousel from '../components/Carousel.vue'
import ArticleCard from '../components/ArticleCard.vue'

const getParticleStyle = (n) => {
  const random = (min, max) => Math.random() * (max - min) + min
  return {
    left: `${random(0, 100)}%`,
    animationDelay: `${random(0, 10)}s`,
    animationDuration: `${random(15, 30)}s`,
    opacity: random(0.1, 0.3)
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px;
}

.articles-section {
  position: relative;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
  position: relative;
  display: inline-block;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  margin-top: 16px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: -1;
}

.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--color-primary);
  border-radius: 50%;
  animation: float-particle linear infinite;
}

.dark .particle {
  background: var(--color-primary);
}

@keyframes float-particle {
  0% {
    transform: translateY(100vh) rotate(0deg);
  }
  100% {
    transform: translateY(-100px) rotate(360deg);
  }
}

@media (max-width: 1024px) {
  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .main-content {
    padding: 32px 16px;
  }

  .section-title {
    font-size: 2rem;
  }

  .articles-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>