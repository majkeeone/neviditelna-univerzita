<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    required: true
  },
  user: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        value &&
        typeof value === 'object' &&
        typeof value.name === 'string' &&
        typeof value.role === 'string'
      )
    }
  }
})

const emit = defineEmits(['close'])

const roleLabel = computed(() => props.user.role)

function onDocumentClick() {
  if (props.open) emit('close')
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <div
    v-if="props.open"
    class="menu"
    role="menu"
    aria-label="User menu"
    @click.stop
    data-testid="user-menu"
  >
    <div class="menuHeader">
      <div class="avatar" aria-hidden="true">👤</div>
      <div class="meta">
        <div class="name">{{ props.user.name }}</div>
        <div class="role">{{ roleLabel }}</div>
      </div>
    </div>

    <div class="menuItems">
      <button class="menuItem" type="button" role="menuitem">Logout</button>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: absolute;
  right: 0;
  top: 44px;
  width: 260px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  color: var(--text);
}

.menuHeader {
  display: flex;
  gap: 12px;
  padding: 12px 12px;
  border-bottom: 1px solid var(--border);
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.meta {
  min-width: 0;
}

.name {
  font-weight: 700;
  font-size: 13px;
  line-height: 1.2;
}

.role {
  margin-top: 2px;
  font-size: 12px;
  color: var(--muted);
}

.menuItems {
  display: flex;
  flex-direction: column;
}

.menuItem {
  border: 0;
  background: transparent;
  text-align: left;
  padding: 10px 12px;
  cursor: pointer;
  font-size: 13px;
}

.menuItem:hover {
  background: #f5f7fb;
}
</style>

