<script setup>
import { onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import AuthField from '@/components/AuthField.vue'
import AuthShell from '@/components/AuthShell.vue'
import PasswordStrength from '@/components/PasswordStrength.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const form = reactive({
  full_name: '',
  username: '',
  email: '',
  password: '',
  confirm_password: '',
})

const errors = ref({})
const serverError = ref('')
const submitting = ref(false)
const success = ref(false)
let redirectTimer = null

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const usernamePattern = /^[A-Za-z0-9_.-]{3,32}$/

function validate() {
  const next = {}

  if (!form.full_name.trim()) {
    next.full_name = 'Full name is required.'
  } else if (form.full_name.trim().length < 2) {
    next.full_name = 'Full name must be at least 2 characters.'
  }

  if (!form.username.trim()) {
    next.username = 'Administrator username is required.'
  } else if (!usernamePattern.test(form.username.trim())) {
    next.username =
      'Use 3-32 letters, numbers, dots, underscores, or hyphens.'
  }

  if (!form.email.trim()) {
    next.email = 'Administrator email is required.'
  } else if (!emailPattern.test(form.email.trim())) {
    next.email = 'Enter a valid email address.'
  }

  if (!form.password) {
    next.password = 'Password is required.'
  } else {
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.'
    } else if (!/[A-Za-z]/.test(form.password)) {
      next.password = 'Password must contain at least one letter.'
    } else if (!/\d/.test(form.password)) {
      next.password = 'Password must contain at least one number.'
    }
  }

  if (!form.confirm_password) {
    next.confirm_password = 'Confirm your password.'
  } else if (form.password !== form.confirm_password) {
    next.confirm_password = 'Passwords do not match.'
  }

  errors.value = next
  return Object.keys(next).length === 0
}

function scheduleRedirect(path, delay = 1000) {
  if (redirectTimer) clearTimeout(redirectTimer)
  redirectTimer = window.setTimeout(() => {
    router.replace(path)
  }, delay)
}

async function submit() {
  if (submitting.value || success.value) return

  serverError.value = ''
  if (!validate()) return

  submitting.value = true
  try {
    await auth.createInitialAdmin({
      full_name: form.full_name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
      confirm_password: form.confirm_password,
    })
    success.value = true
    scheduleRedirect('/admin/dashboard', 1100)
  } catch (error) {
    if (error.status === 409) {
      auth.markSetupComplete()
      serverError.value =
        'Initial administrator setup has already been completed. Redirecting to role selection...'
      scheduleRedirect('/select-role', 1500)
    } else {
      serverError.value =
        error.message || 'Unable to create the administrator account.'
    }
  } finally {
    submitting.value = false
  }
}

watch(form, () => {
  serverError.value = ''
})

onBeforeUnmount(() => {
  if (redirectTimer) clearTimeout(redirectTimer)
})
</script>

<template>
  <AuthShell>
    <h1 class="auth-title">First-time administrator setup</h1>
    <p class="sub">
      Create the first Administrator account to secure SecBase. This setup is
      available only while no Administrator exists.
    </p>

    <div v-if="success" class="form-banner success" role="status">
      <AppIcon name="check" :size="18" />
      <span>
        Administrator account created. Taking you to the dashboard...
      </span>
    </div>

    <div v-if="serverError" class="form-banner error" role="alert">
      <AppIcon name="shield" :size="18" />
      <span>{{ serverError }}</span>
    </div>

    <template v-if="!success">
      <p class="note setup-note">
        The Administrator role is assigned automatically. Student and Faculty
        accounts cannot be created from this screen.
      </p>

      <form novalidate @submit.prevent="submit">
        <div class="form-grid">
          <AuthField
            id="full_name"
            v-model="form.full_name"
            label="Full Name"
            icon="user"
            placeholder="Enter full name"
            autocomplete="name"
            :maxlength="120"
            :error="errors.full_name"
          />

          <AuthField
            id="username"
            v-model="form.username"
            label="Administrator Username"
            icon="id"
            placeholder="e.g. admin.juan"
            autocomplete="username"
            :maxlength="32"
            :error="errors.username"
          />

          <AuthField
            id="email"
            v-model="form.email"
            class="span-2"
            label="Administrator Email"
            icon="mail"
            type="email"
            placeholder="name@cpsu.edu.ph"
            autocomplete="email"
            :maxlength="255"
            :error="errors.email"
          />

          <AuthField
            id="password"
            v-model="form.password"
            label="Password"
            icon="lock"
            type="password"
            placeholder="Create password"
            autocomplete="new-password"
            :maxlength="72"
            :error="errors.password"
          />

          <AuthField
            id="confirm_password"
            v-model="form.confirm_password"
            label="Confirm Password"
            icon="lock"
            type="password"
            placeholder="Re-enter"
            autocomplete="new-password"
            :maxlength="72"
            :error="errors.confirm_password"
          />

          <div class="span-2">
            <PasswordStrength :password="form.password" />
          </div>
        </div>

        <button
          class="btn w100"
          type="submit"
          :class="{ 'is-loading': submitting }"
          :disabled="submitting"
        >
          <AppIcon v-if="submitting" name="spin" :size="18" class="sp" />
          {{ submitting ? 'Creating account...' : 'Create administrator account' }}
        </button>
      </form>
    </template>
  </AuthShell>
</template>
