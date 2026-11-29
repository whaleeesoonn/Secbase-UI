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
const { profile, counts, loading, error, errorStatus, reload } =
  useRoleDashboard('/admin/dashboard')

const user = computed(() => profile.value || auth.user)
const firstName = computed(
  () => user.value?.full_name?.trim().split(/\s+/)[0] || 'Administrator',
)
const loginRoute = computed(
  () => roleMeta(user.value?.role)?.loginRoute || '/login/admin',
)

const stats = computed(() => [
  {
    label: 'Administrators',
    value: counts.value?.administrators,
    icon: 'shield',
  },
  { label: 'Students', value: counts.value?.students, icon: 'cap' },
  { label: 'Faculty', value: counts.value?.faculty, icon: 'book' },
  { label: 'Total accounts', value: counts.value?.total, icon: 'user' },
])
</script>

<template>
  <AppShell title="Dashboard">
    <div class="page-head">
      <div>
        <h1>Hi, {{ firstName }}</h1>
        <p class="sub">Manage SecBase accounts and system-wide access.</p>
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

    <div class="stat-grid">
      <div v-for="stat in stats" :key="stat.label" class="card">
        <div class="k">
          <AppIcon :name="stat.icon" :size="16" />
          {{ stat.label }}
        </div>
        <div class="v">{{ loading ? '—' : (stat.value ?? '—') }}</div>
      </div>
    </div>

    <AccountCard v-if="user" :user="user" />
  </AppShell>
</template>
