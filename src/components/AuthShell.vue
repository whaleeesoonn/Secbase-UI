<script setup>
import cpsuLogo from '@/assets/cpsu.png'
</script>

<template>
  <div class="auth-wrap">
    <div class="au">
      <div class="gp">
        <div class="seal" role="img" aria-label="CPSU seal">
          <img :src="cpsuLogo" alt="" />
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
