<script setup>
import RoleLoginCard from '@/components/RoleLoginCard.vue'
import { ROLES } from '@/constants/roles'
</script>

<template>
  <RoleLoginCard
    :role="ROLES.STUDENT"
    title="Student Login"
    subtitle="Sign in with your Student ID."
    identifier-label="Student ID"
    identifier-icon="id"
    identifier-placeholder="e.g. 2X-XXXXX"
    identifier-autocomplete="username"
    :identifier-maxlength="32"
  />
</template>
