<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="footer-logo">🌸 ACG Cosmos</span>
          <p class="footer-desc">探索二次元的无限可能</p>
        </div>
        <div class="footer-links">
          <div class="link-group">
            <h4>快速链接</h4>
            <a href="#">首页</a>
            <a href="#">文章</a>
            <a href="#">关于</a>
          </div>
          <div class="link-group">
            <h4>关注我们</h4>
            <a href="#">Twitter</a>
            <a href="#">B站</a>
            <a href="#">微博</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 ACG Cosmos. All rights reserved. Made with 💖</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
  margin-top: 80px;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 24px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 48px;
  margin-bottom: 32px;
}

.footer-brand {
  max-width: 300px;
}

.footer-logo {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-desc {
  margin-top: 12px;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.footer-links {
  display: flex;
  gap: 64px;
}

.link-group h4 {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 16px;
}

.link-group a {
  display: block;
  color: var(--color-text-secondary);
  text-decoration: none;
  padding: 6px 0;
  transition: color 0.3s ease;
}

.link-group a:hover {
  color: var(--color-primary);
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
  text-align: center;
}

.footer-bottom p {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 32px;
  }

  .footer-links {
    flex-direction: column;
    gap: 24px;
  }
}
</style>