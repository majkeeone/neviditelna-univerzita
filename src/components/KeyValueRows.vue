<script setup>
const props = defineProps({
  rows: {
    type: Array,
    required: true,
    validator: (value) => {
      return Array.isArray(value) && value.every((row) => row && typeof row.label === 'string')
    }
  }
})
</script>

<template>
  <dl class="kv">
    <template v-for="(row, idx) in props.rows" :key="row.key ?? `${row.label}-${idx}`">
      <dt class="k">{{ row.label }}:</dt>
      <dd class="v">
        <slot name="value" :row="row">
          <span>{{ row.value }}</span>
        </slot>
      </dd>
    </template>
  </dl>
</template>

<style scoped>
.kv {
  display: grid;
  grid-template-columns: 160px 1fr;
  row-gap: 10px;
  column-gap: 12px;
  margin: 0;
}

.k {
  margin: 0;
  font-weight: 700;
  font-size: 12px;
  color: #333;
}

.v {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
  min-width: 0;
  word-break: break-word;
}

@media (max-width: 520px) {
  .kv {
    grid-template-columns: 120px 1fr;
  }
}
</style>

