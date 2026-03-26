<script setup>
import { computed } from 'vue'
import UiCard from '../UiCard.vue'

const props = defineProps({
  contacts: {
    type: Array,
    required: true
  },
  verbose: {
    type: Boolean,
    required: true
  }
})

const items = computed(() => {
  return props.contacts.map((c) => {
    return {
      key: c.handle,
      handle: c.handle,
      organization: c.organization ?? '-',
      name: c.name ?? '-',
      publishOrganization: Boolean(c.publish?.organization),
      publishName: Boolean(c.publish?.name)
    }
  })
})
</script>

<template>
  <div v-if="props.verbose" class="verboseCards" data-testid="admin-contacts-detailed">
    <UiCard
      v-for="item in items"
      :key="item.key"
      title="Administrative contact:"
    >
      <dl class="kv">
        <dt class="k">Handle:</dt>
        <dd class="v">
          <a href="#" @click.prevent>{{ item.handle }}</a>
        </dd>
        <dt class="k">
          <span class="publishDot" :class="{ active: item.publishOrganization, inactive: !item.publishOrganization }" :data-testid="`publish-org-${item.key}`" aria-hidden="true" />
          Organization:
        </dt>
        <dd class="v">{{ item.organization }}</dd>
        <dt class="k">
          <span class="publishDot" :class="{ active: item.publishName, inactive: !item.publishName }" :data-testid="`publish-name-${item.key}`" aria-hidden="true" />
          Name:
        </dt>
        <dd class="v">{{ item.name }}</dd>
      </dl>
    </UiCard>
  </div>

  <UiCard v-else title="Administrative contacts:" data-testid="admin-contacts-brief">
    <dl class="briefList">
      <template v-for="item in items" :key="item.key">
        <dt class="k">{{ item.name }}:</dt>
        <dd class="v">
          <a href="#" @click.prevent>{{ item.handle }}</a>
        </dd>
      </template>
    </dl>
  </UiCard>
</template>

<style scoped>
.verboseCards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kv {
  display: grid;
  grid-template-columns: 120px 1fr;
  row-gap: 10px;
  column-gap: 12px;
  margin: 0;
}

.k {
  margin: 0;
  font-weight: 700;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.v {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
  word-break: break-word;
}

.briefList {
  display: grid;
  grid-template-columns: 120px 1fr;
  row-gap: 10px;
  column-gap: 12px;
  margin: 0;
}

.publishDot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid currentColor;
}

.active {
  color: #2e7d32;
}

.inactive {
  color: #c62828;
}
</style>

