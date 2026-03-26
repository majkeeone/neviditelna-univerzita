<script setup>
import { computed, ref } from 'vue'
import { formatDateTime } from '../utils/formatters'
import AuthInfoCard from './cards/AuthInfoCard.vue'
import EventsCard from './cards/EventsCard.vue'
import StateFlagsCard from './cards/StateFlagsCard.vue'
import OwnerCard from './cards/OwnerCard.vue'
import AdministrativeContactsCard from './cards/AdministrativeContactsCard.vue'
import NssetCard from './cards/NssetCard.vue'
import KeysetCard from './cards/KeysetCard.vue'

const props = defineProps({
  domainData: {
    type: Object,
    required: true
  }
})

const isVerbose = ref(false)

const expiresAtLabel = computed(() => formatDateTime(props.domainData?.expires_at))
</script>

<template>
  <div class="page">
    <div class="titleBlock">
      <h1 class="title" data-testid="fqdn">{{ props.domainData.fqdn }}</h1>
      <label class="verboseToggle">
        <input
          type="checkbox"
          v-model="isVerbose"
          aria-label="Verbose view"
          data-testid="verbose-toggle"
        />
        <span>Verbose view</span>
      </label>
    </div>

    <div class="columns">
      <div class="leftCol">
        <AuthInfoCard :expires-at-label="expiresAtLabel" />
        <EventsCard :events="props.domainData.events" />
        <StateFlagsCard
          :flags="props.domainData.state_flags.flags"
          :verbose="isVerbose"
        />
      </div>

      <div class="rightCol">
        <OwnerCard :owner="props.domainData.owner" />
        <AdministrativeContactsCard
          :contacts="props.domainData.administrative_contacts"
          :verbose="isVerbose"
        />
        <NssetCard :nsset="props.domainData.nsset" />
        <KeysetCard :keyset="props.domainData.keyset" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 1100px;
}

.titleBlock {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 12px;
}

.title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.verboseToggle {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font-size: 12px;
  user-select: none;
}

.columns {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--gap);
  align-items: start;
}

.leftCol,
.rightCol {
  display: flex;
  flex-direction: column;
  gap: var(--gap);
  min-width: 0;
}

@media (max-width: 920px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
</style>

