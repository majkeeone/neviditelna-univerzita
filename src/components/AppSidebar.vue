<template>
  <aside class="sidebar">
    <div class="sectionTitle">APPLICATIONS</div>
    <a class="navItem navItemActive" href="#" @click.prevent>
      <span class="navIcon" aria-hidden="true">↺</span>
      <span>Registry</span>
    </a>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: #fff;
  border-right: 1px solid var(--border);
  padding: 12px 0;
}

.sectionTitle {
  padding: 10px 16px;
  font-size: 11px;
  color: #8a8a8a;
  letter-spacing: 0.6px;
}

.navItem {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  color: #333;
}

.navItemActive {
  background: #ffcc33;
}

.navIcon {
  width: 20px;
  text-align: center;
}

@media (max-width: 860px) {
  .sidebar {
    display: none;
  }
}
</style>

