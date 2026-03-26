<script setup>
import { ref } from 'vue'
import UserMenuDropdown from './UserMenuDropdown.vue'

const props = defineProps({
  user: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        value &&
        typeof value === 'object' &&
        typeof value.name === 'string' &&
        value.name.length > 0 &&
        typeof value.role === 'string'
      )
    }
  }
})

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="topBar">
    <div class="left">
      <button class="burger" type="button" aria-label="Menu">
        ☰
      </button>
      <div class="brand">Ferda</div>
    </div>

    <div class="right">
      <div class="userArea">
        <button
          class="userButton"
          type="button"
          @click.stop="toggleMenu"
          data-testid="user-button"
        >
          <span class="userIcon" aria-hidden="true">👤</span>
          <span class="userName">{{ props.user.name }}</span>
        </button>

        <UserMenuDropdown
          :open="menuOpen"
          :user="props.user"
          @close="closeMenu"
        />
      </div>
    </div>
  </header>
</template>

<style scoped>
.topBar {
  height: 56px;
  background: var(--primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.burger {
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 18px;
}

.burger:hover {
  background: rgba(255, 255, 255, 0.12);
}

.brand {
  font-weight: 600;
  letter-spacing: 0.2px;
}

.right {
  display: flex;
  align-items: center;
}

.userArea {
  position: relative;
}

.userButton {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 18px;
}

.userButton:hover {
  background: rgba(255, 255, 255, 0.12);
}

.userIcon {
  font-size: 18px;
  line-height: 1;
}

.userName {
  font-weight: 600;
  font-size: 13px;
}
</style>

