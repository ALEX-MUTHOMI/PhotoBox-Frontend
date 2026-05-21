<script setup>
import AppShell from "../components/AppShell.vue";

const uploads = [
  { name: "ceremony-001.jpg", lane: "Fast Lane", state: "Ready", progress: "100%" },
  { name: "reception-raw-archive.cr2", lane: "Heavy Lane", state: "Processing", progress: "67%" },
  { name: "family-portraits.webp", lane: "Fast Lane", state: "Queued", progress: "12%" },
  { name: "behind-scenes.mov", lane: "Heavy Lane", state: "Quarantined", progress: "100%" }
];
</script>

<template>
  <AppShell
    title="Upload Center"
    subtitle="Dual-lane media ingestion with clear async state visibility for photographers."
  >
    <section class="split-grid">
      <article class="hero-panel">
        <div>
          <p class="eyebrow">Fast Lane</p>
          <h3>Small files under 5 MB</h3>
          <p>Multipart upload to the API, immediate validation, queued background processing.</p>
        </div>
        <button class="primary-button">Upload Small Files</button>
      </article>

      <article class="hero-panel">
        <div>
          <p class="eyebrow">Heavy Lane</p>
          <h3>Bulk and large media</h3>
          <p>Manifest-driven direct cloud upload with webhook completion and polling states.</p>
        </div>
        <button class="primary-button">Start Bulk Upload</button>
      </article>
    </section>

    <section class="panel-card">
      <p class="eyebrow">Queue</p>
      <div class="upload-list">
        <article v-for="item in uploads" :key="item.name" class="upload-row">
          <div>
            <h4>{{ item.name }}</h4>
            <p>{{ item.lane }}</p>
          </div>
          <div class="upload-meta">
            <span
              class="status-chip"
              :class="{
                'status-ready': item.state === 'Ready',
                'status-processing': item.state === 'Processing',
                'status-queued': item.state === 'Queued',
                'status-alert': item.state === 'Quarantined'
              }"
            >
              {{ item.state }}
            </span>
            <strong>{{ item.progress }}</strong>
          </div>
        </article>
      </div>
    </section>
  </AppShell>
</template>
