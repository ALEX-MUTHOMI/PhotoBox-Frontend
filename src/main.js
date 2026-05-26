import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./styles/main.css";

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", () => {
    sessionStorage.removeItem("photobox-temporary-state");
  });
}

createApp(App).use(router).mount("#app");
