<script setup>
import { computed } from 'vue'
import UiCard from '../UiCard.vue'
import KeyValueRows from '../KeyValueRows.vue'

const props = defineProps({
  keyset: {
    type: Object,
    required: true
  }
})

const rows = computed(() => {
  return [
    { key: 'handle', label: 'Handle', value: props.keyset.handle },
    { key: 'registrar', label: 'Registrar', value: props.keyset.registrar }
  ]
})
</script>

<template>
  <UiCard title="KeySet:">
    <KeyValueRows :rows="rows">
      <template #value="{ row }">
        <a v-if="row.key === 'handle' || row.key === 'registrar'" href="#" @click.prevent>
          {{ row.value }}
        </a>
        <span v-else>{{ row.value }}</span>
      </template>
    </KeyValueRows>

    <div class="subTitle">DNS keys:</div>
    <ul class="keyList">
      <li v-for="(key, idx) in props.keyset.dns_keys" :key="`${idx}-${key}`" class="keyItem">
        {{ key }}
      </li>
    </ul>
  </UiCard>
</template>

<style scoped>
.subTitle {
  margin-top: 12px;
  font-weight: 700;
  font-size: 12px;
  color: #333;
}

.keyList {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.keyItem {
  font-size: 12px;
  color: var(--muted);
  word-break: break-word;
  margin-bottom: 8px;
}
</style>

