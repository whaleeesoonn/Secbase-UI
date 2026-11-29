<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { roleMeta } from '@/constants/roles'
import { useAuthStore } from '@/stores/auth'

defineProps({
  title: { type: String, required: true },
})

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const signingOut = ref(false)

const user = computed(() => auth.user)
const roleLabel = computed(() => roleMeta(user.value?.role)?.label || '')
const initials = computed(() => {
  const name = user.value?.full_name || ''
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return 'SB'
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
})

async function signOut() {
  if (signingOut.value) return
  signingOut.value = true
  try {
    await auth.logout()
    await router.replace('/select-role')
  } finally {
    signingOut.value = false
  }
}
</script>

<template>
  <div class="app">
    <aside class="sb">
      <div class="lg">
        <span><AppIcon name="shield" :size="20" /></span>
        SecBase
      </div>

      <h6>Main</h6>
      <RouterLink :to="route.path" class="on">
        <AppIcon name="dash" :size="18" />
        Dashboard
      </RouterLink>

      <h6>Account</h6>
      <button
        type="button"
        class="sb-action"
        :disabled="signingOut"
        @click="signOut"
      >
        <AppIcon name="back" :size="18" />
        {{ signingOut ? 'Signing out...' : 'Sign out' }}
      </button>

      <div class="ft">Maintained by MISO</div>
    </aside>

    <main class="mn">
      <header class="tb dash-topbar">
        <b>{{ title }}</b>
        <span class="chip p">{{ roleLabel }}</span>
        <div class="pf">
          <div class="av">{{ initials }}</div>
          {{ user?.full_name }}
        </div>
      </header>

      <slot />
    </main>
  </div>
</template>
