<script setup>
import { computed, ref } from 'vue'

import AppIcon from '@/components/AppIcon.vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  type: { type: String, default: 'text' },
  icon: { type: String, default: 'user' },
  placeholder: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  maxlength: { type: [Number, String], default: undefined },
  inputmode: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
})

defineEmits(['update:modelValue', 'blur'])

const showPassword = ref(false)
const isPassword = computed(() => props.type === 'password')
const inputType = computed(() =>
  isPassword.value && showPassword.value ? 'text' : props.type,
)
const describedBy = computed(() => {
  if (props.error) return `${props.id}-error`
  if (props.hint) return `${props.id}-hint`
  return undefined
})
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <div class="fi">
      <AppIcon :name="icon" :size="18" />
      <input
        :id="id"
        :name="id"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :maxlength="maxlength"
        :inputmode="inputmode"
        :disabled="disabled"
        :required="true"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        :class="{ 'has-action': isPassword }"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur')"
      />
      <button
        v-if="isPassword"
        type="button"
        class="pw-toggle"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        :aria-pressed="showPassword"
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? 'Hide' : 'Show' }}
      </button>
    </div>
    <p v-if="error" :id="`${id}-error`" class="err" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="field-hint">{{ hint }}</p>
  </div>
</template>
