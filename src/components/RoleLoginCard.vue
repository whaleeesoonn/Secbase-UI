<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AuthField from '@/components/AuthField.vue'
import AuthShell from '@/components/AuthShell.vue'
import { roleMeta } from '@/constants/roles'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  role: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  identifierLabel: { type: String, required: true },
  identifierIcon: { type: String, required: true },
  identifierPlaceholder: { type: String, default: '' },
  identifierAutocomplete: { type: String, default: 'username' },
  identifierType: { type: String, default: 'text' },
  identifierMaxlength: { type: [Number, String], default: undefined },
})

const auth = useAuthStore()
const router = useRouter()
const meta = computed(() => roleMeta(props.role))

const identifier = ref('')
const password = ref('')
const errors = ref({})
const formError = ref('')
const submitting = ref(false)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  const next = {}

  if (!identifier.value.trim()) {
    next.identifier = `${props.identifierLabel} is required.`
  } else if (
    props.identifierType === 'email' &&
    !emailPattern.test(identifier.value.trim())
  ) {
    next.identifier = 'Enter a valid email address.'
  }

  if (!password.value) {
    next.password = 'Password is required.'
  }

  errors.value = next
  return Object.keys(next).length === 0
}

async function submit() {
  if (submitting.value) return

  formError.value = ''
  if (!validate()) return

  submitting.value = true
  try {
    await auth.login({
      identifier: identifier.value.trim(),
      password: password.value,
      selected_role: props.role,
    })
    await router.replace(meta.value.dashboardRoute)
  } catch (error) {
    formError.value = error.message || 'Unable to sign in. Please try again.'
  } finally {
    submitting.value = false
  }
}

watch([identifier, password], () => {
  formError.value = ''
})
</script>

<template>
  <AuthShell>
    <RouterLink to="/select-role" class="lk back-link">
      <AppIcon name="back" :size="16" />
      Back
    </RouterLink>

    <h1 class="auth-title">{{ title }}</h1>
    <p class="sub">{{ subtitle }}</p>

    <div v-if="formError" class="form-banner error" role="alert">
      <AppIcon name="shield" :size="18" />
      <span>{{ formError }}</span>
    </div>

    <form novalidate @submit.prevent="submit">
      <AuthField
        id="identifier"
        v-model="identifier"
        :label="identifierLabel"
        :icon="identifierIcon"
        :placeholder="identifierPlaceholder"
        :autocomplete="identifierAutocomplete"
        :type="identifierType"
        :maxlength="identifierMaxlength"
        :error="errors.identifier"
      />

      <AuthField
        id="password"
        v-model="password"
        label="Password"
        icon="lock"
        placeholder="Enter your password"
        autocomplete="current-password"
        type="password"
        :error="errors.password"
      />

      <button
        class="btn w100"
        type="submit"
        :class="{ 'is-loading': submitting }"
        :disabled="submitting"
      >
        <AppIcon v-if="submitting" name="spin" :size="18" class="sp" />
        {{ submitting ? 'Signing in...' : 'Sign in' }}
      </button>
    </form>
  </AuthShell>
</template>
