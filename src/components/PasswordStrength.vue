<script setup>
import { computed } from 'vue'

const props = defineProps({
  password: { type: String, default: '' },
})

const checks = computed(() => [
  { label: 'At least 8 characters', met: props.password.length >= 8 },
  { label: 'Contains a letter', met: /[A-Za-z]/.test(props.password) },
  { label: 'Contains a number', met: /\d/.test(props.password) },
])

const metCount = computed(
  () => checks.value.filter((check) => check.met).length,
)

const label = computed(() => {
  if (!props.password) return 'Use 8+ characters with a letter and a number.'
  if (metCount.value === 3) return 'Strong password'
  if (metCount.value === 2) return 'Fair password'
  return 'Weak password'
})

const width = computed(() => `${(metCount.value / checks.value.length) * 100}%`)
</script>

<template>
  <div class="pw-guidance" aria-live="polite">
    <div class="pw-guidance-head">
      <span>Password strength</span>
      <b>{{ label }}</b>
    </div>
    <div class="pb"><i :style="{ width }"></i></div>
    <ul class="pw-checks">
      <li
        v-for="check in checks"
        :key="check.label"
        class="pw-check"
        :class="{ met: check.met }"
      >
        <span class="pw-dot" aria-hidden="true"></span>
        {{ check.label }}
      </li>
    </ul>
  </div>
</template>
