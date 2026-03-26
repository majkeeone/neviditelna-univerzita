<script setup>
import { computed } from "vue";
import { formatDateTime } from "../../utils/formatters";
import UiCard from "../UiCard.vue";
import KeyValueRows from "../KeyValueRows.vue";

const props = defineProps({
  events: {
    type: Object,
    required: true,
  },
});

const rows = computed(() => {
  const mapping = [
    ["registered", "Create date"],
    ["updated", "Update date"],
    ["transferred", "Transfer date"],
    ["unregistered", "Delete date"],
  ];

  return mapping.map(([key, label]) => {
    const value = props.events?.[key];
    return {
      key,
      label,
      value: value ? formatDateTime(value.timestamp) : "-",
      registrar: value?.registrar_handle ?? "-",
    };
  });
});
</script>

<template>
  <UiCard title="Events:">
    <div class="grid">
      <KeyValueRows :rows="rows" class="left">
        <template #value="{ row }">
          <span>{{ row.value }}</span>
        </template>
      </KeyValueRows>

      <div class="right">
        <div class="regHeader">Registrar:</div>
        <div v-for="row in rows" :key="`${row.key}-registrar`" class="regValue">
          <a v-if="row.registrar !== '-'" href="#" @click.prevent>{{
            row.registrar
          }}</a>
          <span v-else>-</span>
        </div>
      </div>
    </div>
  </UiCard>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 180px;
  gap: 16px;
}

.regHeader {
  font-weight: 700;
  font-size: 12px;
  color: #333;
  margin-bottom: 10px;
}

.regValue {
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 10px;
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
