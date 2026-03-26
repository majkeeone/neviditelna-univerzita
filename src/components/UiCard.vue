<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<template>
  <section class="card">
    <header class="cardHeader">{{ props.title }}</header>
    <div class="cardBody">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.cardHeader {
  padding: 10px 12px;
  background: #f3f3f3;
  font-weight: 700;
  font-size: 12px;
  color: #333;
}

.cardBody {
  padding: 12px;
}
</style>

