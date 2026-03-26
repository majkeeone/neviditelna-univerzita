<script setup>
import { computed } from 'vue'
import UiCard from '../UiCard.vue'

const props = defineProps({
  flags: {
    type: Array,
    required: true
  },
  verbose: {
    type: Boolean,
    required: true
  }
})

const visibleFlags = computed(() => {
  if (props.verbose) return props.flags
  return props.flags.filter((f) => f.active)
})
</script>

<template>
  <UiCard title="State flags:">
    <ul class="flagList" :data-testid="props.verbose ? 'flags-detailed' : 'flags-brief'">
      <li
        v-for="flag in visibleFlags"
        :key="flag.name"
        class="flagItem"
        :class="{ active: flag.active, inactive: !flag.active }"
      >
        <span class="dot" aria-hidden="true" />
        <span class="desc">{{ flag.description }}</span>
      </li>
    </ul>
  </UiCard>
</template>

<style scoped>
.flagList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.flagItem {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid currentColor;
  margin-top: 2px;
  flex: 0 0 auto;
}

.active {
  color: #2e7d32;
}

.inactive {
  color: #c62828;
}

.desc {
  color: currentColor;
}
</style>

