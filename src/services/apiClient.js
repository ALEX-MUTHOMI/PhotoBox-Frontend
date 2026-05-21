import { securityConfig, isAllowedApiOrigin } from "../config/security";

if (!isAllowedApiOrigin(securityConfig.apiOrigin)) {
  throw new Error("Unsafe VITE_API_ORIGIN configuration.");
}

async function request(path, options = {}) {
  const target = new URL(path, securityConfig.apiOrigin);
  const headers = new Headers(options.headers || {});

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  if (options.body && !headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(target, {
    ...options,
    headers,
    credentials: "include",
    redirect: "error",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export const apiClient = {
  get(path, options = {}) {
    return request(path, { ...options, method: "GET" });
  },
  post(path, body, options = {}) {
    const payload = body instanceof FormData ? body : JSON.stringify(body ?? {});
    return request(path, { ...options, method: "POST", body: payload });
  },
  patch(path, body, options = {}) {
    const payload = body instanceof FormData ? body : JSON.stringify(body ?? {});
    return request(path, { ...options, method: 'PATCH', body: payload });
  },
  delete(path, options = {}) {
    return request(path, { ...options, method: 'DELETE' });
  }
};
