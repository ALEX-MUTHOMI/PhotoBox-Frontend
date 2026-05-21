<script setup>
import AppShell from "../components/AppShell.vue";

const events = [
  { title: "The Kamau Wedding", type: "Wedding", status: "Published", scenes: 6 },
  { title: "Nairobi Leadership Summit", type: "Corporate", status: "Draft", scenes: 4 },
  { title: "Studio Portrait Campaign", type: "Commercial", status: "Published", scenes: 3 }
];
</script>

<template>
  <AppShell
    title="Events and Scenes"
    subtitle="Project-level gallery management with publish state, scene segmentation, and client metadata."
  >
    <section class="toolbar-row">
      <button class="primary-button">Create Event</button>
      <button class="ghost-button">Filter Published</button>
      <button class="ghost-button">Search Events</button>
    </section>

    <section class="card-grid">
      <article v-for="event in events" :key="event.title" class="panel-card event-card">
        <p class="eyebrow">{{ event.type }}</p>
        <h3>{{ event.title }}</h3>
        <p>{{ event.scenes }} scenes configured</p>
        <div class="status-row">
          <span class="status-chip" :class="event.status === 'Published' ? 'status-ready' : 'status-queued'">
            {{ event.status }}
          </span>
          <button class="ghost-button compact-button">Open Event</button>
        </div>
      </article>
    </section>

    <section class="panel-card">
      <p class="eyebrow">Scene Design Direction</p>
      <h3>Scenes should become primary navigation tabs inside each event.</h3>
      <p>
        Match the backend hierarchy directly: each scene is a curated segment of the
        gallery and should expose visibility state, order, and asset counts.
      </p>
    </section>
  </AppShell>
</template>
