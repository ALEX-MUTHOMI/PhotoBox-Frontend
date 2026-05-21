<script setup>
import AppShell from "../components/AppShell.vue";
</script>

<template>
  <AppShell
    title="Client Gallery Experience"
    subtitle="A separate, softer editorial surface for magic-link clients and guest viewers."
  >
    <section class="hero-panel gallery-panel">
      <div>
        <p class="eyebrow">Published Gallery</p>
        <h3>The Kamau Wedding</h3>
        <p>
          Design this route independently from the dashboard. It should support scene
          navigation, favorites, archive requests, and role-aware access behavior.
        </p>
      </div>
      <div class="status-cluster">
        <span class="status-chip status-ready">Client Access</span>
        <span class="status-chip status-processing">Favorites Enabled</span>
      </div>
    </section>

    <section class="media-grid">
      <article class="media-card" v-for="item in 6" :key="item">
        <div class="media-preview"></div>
        <div class="media-meta">
          <strong>Editorial Frame {{ item }}</strong>
          <p>Aspect-ratio aware delivery card</p>
        </div>
      </article>
    </section>
  </AppShell>
</template>
