import { reactive, readonly } from "vue";

const state = reactive({
  photographerAccessToken: "",
  galleryAccessToken: "",
  activeSurface: "photographer"
});

export function useSessionStore() {
  function setPhotographerToken(token) {
    state.photographerAccessToken = token || "";
    state.activeSurface = "photographer";
  }

  function setGalleryToken(token) {
    state.galleryAccessToken = token || "";
    state.activeSurface = "client";
  }

  function clearPhotographerToken() {
    state.photographerAccessToken = "";
  }

  function clearGalleryToken() {
    state.galleryAccessToken = "";
  }

  function clearAllTokens() {
    state.photographerAccessToken = "";
    state.galleryAccessToken = "";
  }

  function isAuthenticated() {
    return state.photographerAccessToken !== '' || state.galleryAccessToken !== '';
  }

  function getActiveSurface() {
    return state.activeSurface;
  }

  return {
    state: readonly(state),
    setPhotographerToken,
    setGalleryToken,
    clearPhotographerToken,
    clearGalleryToken,
    clearAllTokens,
    isAuthenticated,
    getActiveSurface
  };
}
