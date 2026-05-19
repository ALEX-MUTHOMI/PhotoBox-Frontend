<script setup>
import AppShell from "../components/AppShell.vue";
import SecurityBanner from "../components/SecurityBanner.vue";

const metrics = [
  { label: "Active Events", value: "18", meta: "+3 this month" },
  { label: "Queued Uploads", value: "42", meta: "Fast + Heavy lanes" },
  { label: "Storage Used", value: "612 GB", meta: "of 1 TB Pro quota" },
  { label: "Archive Jobs", value: "6", meta: "2 ready for download" }
];

const activity = [
  "Wedding editorial gallery published to client.",
  "Heavy Lane upload manifest accepted for reception RAW files.",
  "Three favorites-only archive jobs completed.",
  "Workspace watermark updated for delivery derivatives."
];
</script>

<template>
  <AppShell
    title="Dashboard Overview"
    subtitle="Operational visibility for events, uploads, archives, and plan usage."
  >
    <SecurityBanner />

    <section class="card-grid">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card">
        <p class="eyebrow">{{ metric.label }}</p>
        <h3>{{ metric.value }}</h3>
        <p>{{ metric.meta }}</p>
      </article>
    </section>

    <section class="hero-panel">
      <div>
        <p class="eyebrow">Studio Health</p>
        <h3>Fast Lane is stable. Heavy Lane is processing direct cloud uploads.</h3>
        <p>
          This frontend scaffold is built around the real backend model: async upload
          states, scene-based galleries, client access separation, and archive jobs.
        </p>
      </div>
      <div class="status-cluster">
        <span class="status-chip status-ready">Ready</span>
        <span class="status-chip status-processing">Processing</span>
        <span class="status-chip status-queued">Queued</span>
      </div>
    </section>

    <section class="split-grid">
      <article class="panel-card">
        <p class="eyebrow">Recent Activity</p>
        <ul class="simple-list">
          <li v-for="item in activity" :key="item">{{ item }}</li>
        </ul>
      </article>

      <article class="panel-card">
        <p class="eyebrow">Quick Actions</p>
        <div class="action-list">
          <button class="primary-button">Create Event</button>
          <button class="ghost-button">Add Scene</button>
          <button class="ghost-button">Open Upload Center</button>
          <button class="ghost-button">Publish Gallery</button>
        </div>
      </article>
    </section>
  </AppShell>
</template>
