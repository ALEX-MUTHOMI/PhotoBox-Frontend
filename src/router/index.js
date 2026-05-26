import { createRouter, createWebHistory } from "vue-router";
import DashboardView from "../views/DashboardView.vue";
import EventsView from "../views/EventsView.vue";
import UploadCenterView from "../views/UploadCenterView.vue";
import ClientGalleryView from "../views/ClientGalleryView.vue";
import BillingView from "../views/BillingView.vue";
import SettingsView from "../views/SettingsView.vue";
import { securityConfig } from "../config/security";
import { useSessionStore } from "../services/sessionStore";

const routes = [
  { path: "/", name: "dashboard", component: DashboardView, meta: { title: "Dashboard", surface: "photographer" } },
  { path: "/events", name: "events", component: EventsView, meta: { title: "Events", surface: "photographer" } },
  { path: "/uploads", name: "uploads", component: UploadCenterView, meta: { title: "Uploads", surface: "photographer" } },
  { path: "/client-gallery", name: "client-gallery", component: ClientGalleryView, meta: { title: "Client Gallery", surface: "client" } },
  { path: "/billing", name: "billing", component: BillingView, meta: { title: "Billing", surface: "photographer" } },
  { path: "/settings", name: "settings", component: SettingsView, meta: { title: "Settings", surface: "photographer" } }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    return { top: 0 };
  }
});

// Surface separation: The router enforces strict separation between the photographer
// and client gallery surfaces. Tokens are cleared when switching surfaces to prevent
// cross-surface access.
router.beforeEach((to) => {
  const { state, clearGalleryToken, clearPhotographerToken } = useSessionStore();
  document.title = `PhotoBox | ${to.meta?.title || "Frontend"}`;

  if (to.meta?.surface === "client") {
    clearPhotographerToken();
  }

  if (to.meta?.surface === "photographer") {
    clearGalleryToken();
  }

  if (
    to.meta?.surface === "client" &&
    !securityConfig.clientSurfacePaths.has(to.path)
  ) {
    return { path: "/" };
  }

  if (
    to.meta?.surface === "photographer" &&
    !securityConfig.photographerSurfacePaths.has(to.path)
  ) {
    return { path: "/" };
  }

  if (state.activeSurface === "client" && to.meta?.surface === "photographer") {
    return { path: "/client-gallery" };
  }
});

export default router;
