<script setup>
import RoleLoginCard from '@/components/RoleLoginCard.vue'
import { ROLES } from '@/constants/roles'
</script>

<template>
  <RoleLoginCard
    :role="ROLES.FACULTY"
    title="Faculty Login"
    subtitle="Sign in with your CPSU email."
    identifier-label="Email"
    identifier-icon="mail"
    identifier-placeholder="name@cpsu.edu.ph"
    identifier-autocomplete="username"
    identifier-type="email"
    :identifier-maxlength="255"
  />
</template>
