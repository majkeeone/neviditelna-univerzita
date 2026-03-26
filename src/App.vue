<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import DomainDetailPage from './components/DomainDetailPage.vue'

const domainData = ref(null)
const loading = ref(true)

const demoUser = {
  name: 'Jan Musílek',
  role: 'admin'
}

onMounted(async () => {
  try {
    const { data } = await axios.get('/domain-detail.json', { timeout: 5000 })
    domainData.value = data
  } catch (_e) {
    domainData.value = null
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="appShell">
    <AppHeader :user="demoUser" />
    <div class="appBody">
      <AppSidebar />
      <main class="appMain">
        <div v-if="loading" class="stateBox">Loading…</div>
        <DomainDetailPage v-else-if="domainData" :domain-data="domainData" />
      </main>
    </div>
  </div>
</template>

<style scoped>
.appShell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.appBody {
  flex: 1;
  display: flex;
  min-height: 0;
}

.appMain {
  flex: 1;
  padding: 16px;
  min-width: 0;
}

.stateBox {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 16px;
}
</style>

