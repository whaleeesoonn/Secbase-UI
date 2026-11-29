<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
</script>

<template>
  <div v-if="auth.booting" class="boot-screen" role="status" aria-live="polite">
    <AppIcon name="spin" :size="28" class="sp" />
    <span>Checking system status...</span>
  </div>

  <RouterView v-else v-slot="{ Component }">
    <template v-if="route.meta.publicShell">
      <header class="header">
        <div class="container header-inner">
          <RouterLink to="/home" class="brand">
            <span class="brand-mark"><AppIcon name="shield" :size="20" /></span>
            SecBase
          </RouterLink>
          <nav class="nav">
            <RouterLink to="/home">Home</RouterLink>
            <RouterLink to="/about">About</RouterLink>
            <RouterLink to="/select-role">Sign in</RouterLink>
          </nav>
        </div>
      </header>
      <main class="container">
        <component :is="Component" />
      </main>
    </template>
    <component :is="Component" v-else />
  </RouterView>
</template>

<style scoped>
.header {
  border-bottom: 1px solid var(--border);
  background: var(--card);
}

.container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 18px;
  color: var(--green-900);
  text-decoration: none;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--green-600);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nav {
  display: flex;
  gap: 6px;
}

.nav a {
  color: var(--muted);
  text-decoration: none;
  padding: 8px 12px;
  border-radius: var(--r-input);
  font-size: 14px;
}

.nav a:hover {
  background: var(--green-100);
  color: var(--green-900);
}

.nav a.router-link-active {
  color: var(--green-900);
  background: var(--green-100);
  font-weight: 500;
}

main.container {
  padding-top: 28px;
  padding-bottom: 40px;
}
</style>
