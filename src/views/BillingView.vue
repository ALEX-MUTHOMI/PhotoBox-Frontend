<script setup>
import AppShell from "../components/AppShell.vue";

const plans = [
  { name: "Starter", price: "$0", note: "1 GB storage" },
  { name: "Pro", price: "$29", note: "Expanded storage and premium delivery" },
  { name: "Studio", price: "$99", note: "High-volume operations and brand controls" }
];
</script>

<template>
  <AppShell
    title="Billing and Plans"
    subtitle="Pricing, entitlement visibility, and checkout-driven upgrades."
  >
    <section class="card-grid">
      <article v-for="plan in plans" :key="plan.name" class="panel-card">
        <p class="eyebrow">Plan</p>
        <h3>{{ plan.name }}</h3>
        <p class="price">{{ plan.price }}</p>
        <p>{{ plan.note }}</p>
        <button class="primary-button">Select Plan</button>
      </article>
    </section>
  </AppShell>
</template>
