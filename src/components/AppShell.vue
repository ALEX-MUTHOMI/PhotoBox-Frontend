<script setup>
const navItems = [
  { label: "Dashboard", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Uploads", to: "/uploads" },
  { label: "Client Gallery", to: "/client-gallery" },
  { label: "Billing", to: "/billing" },
  { label: "Settings", to: "/settings" }
];

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ""
  }
});
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand-block">
        <div class="brand-mark">PB</div>
        <div>
          <p class="eyebrow">PhotoBox</p>
          <h1>Frontend</h1>
        </div>
      </div>

      <nav class="nav-list">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="sidebar-panel">
        <p class="eyebrow">Workspace</p>
        <h3>Alex Muthomi Studio</h3>
        <p>Premium green/black control plane scaffold aligned to the backend architecture.</p>
      </div>
    </aside>

    <main class="main-panel">
      <header class="topbar">
        <div>
          <p class="eyebrow">Photo Operations Platform</p>
          <h2>{{ title }}</h2>
          <p class="subtitle">{{ subtitle }}</p>
        </div>
        <div class="topbar-actions">
          <button class="ghost-button">Search</button>
          <button class="primary-button">New Action</button>
        </div>
      </header>

      <section class="page-body">
        <slot />
      </section>
    </main>
  </div>
</template>
