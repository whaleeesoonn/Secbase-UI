<script setup>
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <div class="auth-wrap">
    <div class="au">
      <div class="gp">
        <div class="seal" role="img" aria-label="CPSU seal">
          <AppIcon name="shield" :size="44" />
        </div>
        <div class="brand">SECBASE</div>
        <div class="brand-sub">
          CPSU Security Baseline Compliance Checker
        </div>
      </div>

      <div class="au-form">
        <slot />
        <p class="hint auth-hint">
          Maintained and Managed by Management Information System Office
          (MISO).
        </p>
      </div>
    </div>
  </div>
</template>
