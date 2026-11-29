<script setup>
import RoleLoginCard from '@/components/RoleLoginCard.vue'
import { ROLES } from '@/constants/roles'
</script>

<template>
  <RoleLoginCard
    :role="ROLES.ADMINISTRATOR"
    title="Administrator Login"
    subtitle="Sign in with your administrator username or email."
    identifier-label="Username or Email"
    identifier-icon="user"
    identifier-placeholder="Enter username or email"
    identifier-autocomplete="username"
  />
</template>
