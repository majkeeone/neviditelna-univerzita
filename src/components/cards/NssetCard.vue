<script setup>
import { computed } from 'vue'
import UiCard from '../UiCard.vue'
import KeyValueRows from '../KeyValueRows.vue'

const props = defineProps({
  nsset: {
    type: Object,
    required: true
  }
})

const rows = computed(() => {
  return [
    { key: 'handle', label: 'Handle', value: props.nsset.handle },
    { key: 'registrar', label: 'Registrar', value: props.nsset.registrar }
  ]
})
</script>

<template>
  <UiCard title="NSSet:">
    <KeyValueRows :rows="rows">
      <template #value="{ row }">
        <a v-if="row.key === 'handle' || row.key === 'registrar'" href="#" @click.prevent>
          {{ row.value }}
        </a>
        <span v-else>{{ row.value }}</span>
      </template>
    </KeyValueRows>

    <div class="subTitle">DNS:</div>
    <ul class="dnsList">
      <li v-for="dns in props.nsset.dns" :key="dns.name" class="dnsItem">
        <div class="dnsName">{{ dns.name }}</div>
        <div class="dnsIp">{{ dns.ip_address }}</div>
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

.dnsList {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.dnsItem {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 8px;
}

.dnsName,
.dnsIp {
  word-break: break-word;
}
</style>

