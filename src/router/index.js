import { createRouter, createWebHistory } from "vue-router";
import DashboardView from "../views/DashboardView.vue";
import EventsView from "../views/EventsView.vue";
import UploadCenterView from "../views/UploadCenterView.vue";
import ClientGalleryView from "../views/ClientGalleryView.vue";
import BillingView from "../views/BillingView.vue";
import SettingsView from "../views/SettingsView.vue";

const routes = [
  { path: "/", name: "dashboard", component: DashboardView },
  { path: "/events", name: "events", component: EventsView },
  { path: "/uploads", name: "uploads", component: UploadCenterView },
  { path: "/client-gallery", name: "client-gallery", component: ClientGalleryView },
  { path: "/billing", name: "billing", component: BillingView },
  { path: "/settings", name: "settings", component: SettingsView }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
