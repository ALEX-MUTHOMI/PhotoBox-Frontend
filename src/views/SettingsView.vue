<script setup>
import AppShell from "../components/AppShell.vue";
</script>

<template>
  <AppShell
    title="Workspace Settings"
    subtitle="Brand system, watermark, and business identity configuration."
  >
    <section class="split-grid">
      <article class="panel-card">
        <p class="eyebrow">Brand Studio</p>
        <h3>Visual Identity</h3>
        <p>Business name, logo, brand color, watermark asset, and opacity controls.</p>
        <div class="action-list">
          <button class="primary-button">Upload Logo</button>
          <button class="ghost-button">Upload Watermark</button>
        </div>
      </article>

      <article class="panel-card">
        <p class="eyebrow">Delivery Configuration</p>
        <h3>Publishing Context</h3>
        <p>Prepare space for expiry rules, gallery availability, and domain-level settings.</p>
        <button class="ghost-button">Configure Workspace</button>
      </article>
    </section>
  </AppShell>
</template>
