<script setup>
import { onMounted } from 'vue'

import { useHealthStore } from '@/stores/health'

const health = useHealthStore()

onMounted(health.check)
</script>

<template>
  <section class="card">
    <h1>Frontend is running</h1>
    <p class="text-muted">
      Vue 3 + Vite + Vue Router + Pinia + Axios, wired to a FastAPI backend.
    </p>
  </section>

  <section class="card">
    <h2>Backend health</h2>
    <p>
      Status:
      <strong v-if="health.status === 'online'" class="status-online">online</strong>
      <strong v-else-if="health.status === 'loading'">checking...</strong>
      <strong v-else-if="health.status === 'offline'" class="error">offline</strong>
      <strong v-else>idle</strong>
    </p>
    <p v-if="health.environment" class="text-muted">
      Environment: <code>{{ health.environment }}</code>
    </p>
    <p v-if="health.message" class="error">{{ health.message }}</p>
    <button :disabled="health.status === 'loading'" @click="health.check()">
      Check again
    </button>
  </section>

  <section class="card">
    <h2>Getting started</h2>
    <p class="text-muted">
      API base URL is configured via <code>VITE_API_BASE_URL</code> in
      <code>.env</code>. Backend docs are available at
      <a href="http://localhost:8000/docs" target="_blank" rel="noreferrer">
        http://localhost:8000/docs
      </a>
      when the backend is running.
    </p>
  </section>
</template>

<style scoped>
.status-online {
  color: var(--primary);
}
</style>
