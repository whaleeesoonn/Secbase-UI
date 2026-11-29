<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import AccountCard from '@/components/AccountCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import AppShell from '@/components/AppShell.vue'
import { roleMeta } from '@/constants/roles'
import { useRoleDashboard } from '@/composables/useRoleDashboard'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const { profile, loading, error, errorStatus, reload } =
  useRoleDashboard('/faculty/dashboard')

const user = computed(() => profile.value || auth.user)
const firstName = computed(
  () => user.value?.full_name?.trim().split(/\s+/)[0] || 'Faculty',
)
const loginRoute = computed(
  () => roleMeta(user.value?.role)?.loginRoute || '/login/faculty',
)
</script>

<template>
  <AppShell title="Dashboard">
    <div class="page-head">
      <div>
        <h1>Hi, {{ firstName }}</h1>
        <p class="sub">Review your faculty account and access.</p>
      </div>
    </div>

    <div v-if="error" class="form-banner error" role="alert">
      <AppIcon name="shield" :size="18" />
      <div class="form-banner-body">
        <p class="banner-text">{{ error }}</p>
        <RouterLink v-if="errorStatus === 401" :to="loginRoute" class="lk">
          Sign in again
        </RouterLink>
        <button v-else type="button" class="btn s sm" @click="reload">
          Try again
        </button>
      </div>
    </div>

    <AccountCard v-if="user" :user="user" />
    <div v-else-if="loading" class="card inline-loading">
      <AppIcon name="spin" :size="18" class="sp" />
      Loading your account...
    </div>
  </AppShell>
</template>
