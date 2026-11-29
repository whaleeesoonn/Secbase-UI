<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AuthShell from '@/components/AuthShell.vue'
import { ROLE_META, ROLE_ORDER } from '@/constants/roles'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const retrying = ref(false)

const roles = ROLE_ORDER.map((role) => ({ role, ...ROLE_META[role] }))

async function retrySetupCheck() {
  if (retrying.value) return

  retrying.value = true
  const required = await auth.checkSetupStatus({ force: true })
  retrying.value = false

  if (required === true) {
    await router.replace('/setup/admin')
  }
}
</script>

<template>
  <AuthShell>
    <div class="auth-head">
      <h1>Hi, Cenphilian</h1>
      <p class="sub">Select your role</p>
    </div>

    <div v-if="auth.setupError" class="form-banner error" role="alert">
      <AppIcon name="shield" :size="18" />
      <div class="form-banner-body">
        <p class="banner-text">{{ auth.setupError }}</p>
        <button
          type="button"
          class="btn s sm"
          :class="{ 'is-loading': retrying }"
          :disabled="retrying"
          @click="retrySetupCheck"
        >
          <AppIcon v-if="retrying" name="spin" :size="16" class="sp" />
          {{ retrying ? 'Checking...' : 'Try again' }}
        </button>
      </div>
    </div>

    <div
      v-else-if="auth.setupRequired === null"
      class="role-loading"
      role="status"
    >
      <AppIcon name="spin" :size="24" class="sp" />
      <span>Preparing sign in...</span>
    </div>

    <div v-else class="role-list">
      <RouterLink
        v-for="role in roles"
        :key="role.role"
        :to="role.loginRoute"
        class="role-card"
      >
        <div class="role-card-head">
          <span class="role-icon" :class="role.iconClass">
            <AppIcon :name="role.icon" :size="22" />
          </span>
          <div>
            <h2>{{ role.label }}</h2>
            <p>{{ role.description }}</p>
          </div>
        </div>
        <span class="btn w100" :class="{ l: role.buttonVariant === 'l' }">
          Continue as {{ role.label }}
          <AppIcon name="arr" :size="18" />
        </span>
      </RouterLink>
    </div>
  </AuthShell>
</template>
