<script setup>
import UiCard from "../UiCard.vue";

const props = defineProps({
  owner: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <UiCard title="Owner:">
    <dl class="kv">
      <dt class="k">Handle:</dt>
      <dd class="v">
        <a href="#" @click.prevent>{{ props.owner.handle }}</a>
      </dd>
      <dt class="k">
        <span
          class="publishDot"
          :class="{
            active: props.owner.publish?.organization,
            inactive: !props.owner.publish?.organization,
          }"
          data-testid="owner-publish-org"
          aria-hidden="true"
        />
        Organization:
      </dt>
      <dd class="v">{{ props.owner.organization ?? "-" }}</dd>
      <dt class="k">
        <span
          class="publishDot"
          :class="{
            active: props.owner.publish?.name,
            inactive: !props.owner.publish?.name,
          }"
          data-testid="owner-publish-name"
          aria-hidden="true"
        />
        Name:
      </dt>
      <dd class="v">{{ props.owner.name ?? "-" }}</dd>
    </dl>
  </UiCard>
</template>

<style scoped>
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
