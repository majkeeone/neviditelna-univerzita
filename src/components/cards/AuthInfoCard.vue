<script setup>
import { ref } from 'vue'
import UiCard from '../UiCard.vue'
import KeyValueRows from '../KeyValueRows.vue'

const props = defineProps({
  expiresAtLabel: {
    type: String,
    required: true
  }
})

const passwordVisible = ref(false)
const demoPassword = 'correct-horse-battery-staple'

const rows = [
  { key: 'authinfo', label: 'AuthInfo', value: '' },
  { key: 'expires', label: 'Expires at', value: props.expiresAtLabel }
]

function reveal() {
  passwordVisible.value = true
}
</script>

<template>
  <UiCard title="">
    <div class="authRow">
      <div class="label">AuthInfo:</div>
      <button
        class="showButton"
        type="button"
        @click="reveal"
        data-testid="authinfo-show"
      >
        SHOW
      </button>
    </div>

    <div class="authValue" data-testid="authinfo-secret">
      <span v-if="passwordVisible">{{ demoPassword }}</span>
      <span v-else class="masked">••••••••••••••••</span>
    </div>

    <div class="spacer" />

    <KeyValueRows :rows="rows">
      <template #value="{ row }">
        <span v-if="row.key !== 'authinfo'">{{ row.value }}</span>
      </template>
    </KeyValueRows>
  </UiCard>
</template>

<style scoped>
.authRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.label {
  font-weight: 700;
  font-size: 12px;
}

.showButton {
  border: 0;
  background: var(--primary);
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.4px;
  font-size: 12px;
  padding: 6px 16px;
  border-radius: 2px;
  cursor: pointer;
}

.showButton:hover {
  filter: brightness(0.97);
}

.authValue {
  font-size: 12px;
  color: var(--muted);
  word-break: break-word;
}

.masked {
  letter-spacing: 1px;
}

.spacer {
  height: 10px;
}
</style>

