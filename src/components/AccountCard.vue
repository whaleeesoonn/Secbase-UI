<script setup>
import { computed } from 'vue'

import AppIcon from '@/components/AppIcon.vue'
import { roleMeta } from '@/constants/roles'

const props = defineProps({
  user: { type: Object, required: true },
  title: { type: String, default: 'Your account' },
})

const roleLabel = computed(
  () => roleMeta(props.user.role)?.label || props.user.role,
)

const statusLabel = computed(() =>
  props.user.status === 'ACTIVE' ? 'Active' : 'Disabled',
)

const createdLabel = computed(() => {
  if (!props.user.created_at) return '—'
  return new Date(props.user.created_at).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
})
</script>

<template>
  <div class="card">
    <h3><AppIcon name="user" :size="18" /> {{ title }}</h3>
    <div class="tw">
      <table class="detail-table">
        <tbody>
          <tr>
            <td>Full name</td>
            <td>{{ user.full_name }}</td>
          </tr>
          <tr>
            <td>Username</td>
            <td>{{ user.username }}</td>
          </tr>
          <tr>
            <td>Email</td>
            <td>{{ user.email }}</td>
          </tr>
          <tr v-if="user.student_id">
            <td>Student ID</td>
            <td>{{ user.student_id }}</td>
          </tr>
          <tr>
            <td>Role</td>
            <td>{{ roleLabel }}</td>
          </tr>
          <tr>
            <td>Status</td>
            <td>
              <span class="chip" :class="user.status === 'ACTIVE' ? 'p' : 'f'">
                {{ statusLabel }}
              </span>
            </td>
          </tr>
          <tr>
            <td>Member since</td>
            <td>{{ createdLabel }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
