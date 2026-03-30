const APP_URL =
  window.location.protocol === "file:"
    ? "http://localhost:8080"
    : window.location.origin;

const API_URL = APP_URL;

function buildApiUrl(endpoint) {
  return `${API_URL}${endpoint}`;
}

function buildPageUrl(path) {
  if (!path || path === "/") {
    return `${APP_URL}/`;
  }

  return `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function redirectToPage(path) {
  window.location.href = buildPageUrl(path);
}

function normalizeRole(role) {
  if (role === "ADMIN") {
    return "ROLE_ADMIN";
  }

  if (role === "CLIENTE") {
    return "ROLE_CLIENTE";
  }

  return role;
}

function isAdminRole(role) {
  return normalizeRole(role) === "ROLE_ADMIN";
}

function getTokenPayload() {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const payloadBase64 = token.split(".")[1];
    const normalizedBase64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const payloadJson = decodeURIComponent(
      atob(normalizedBase64)
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join(""),
    );

    return JSON.parse(payloadJson);
  } catch (error) {
    console.error("Nao foi possivel ler o token:", error);
    return null;
  }
}

function getRoleFromToken() {
  const payload = getTokenPayload();
  const roles = payload?.roles;

  if (Array.isArray(roles) && roles.length > 0) {
    const firstRole = roles[0];

    if (typeof firstRole === "string") {
      return normalizeRole(firstRole);
    }

    if (typeof firstRole === "object" && firstRole?.authority) {
      return normalizeRole(firstRole.authority);
    }
  }

  return null;
}

function getCurrentRole() {
  const storedRole = normalizeRole(localStorage.getItem("role"));
  const roleFromToken = getRoleFromToken();

  if (roleFromToken) {
    localStorage.setItem("role", roleFromToken);
    return roleFromToken;
  }

  return storedRole;
}

async function fetchWithAuth(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };

  const response = await fetch(buildApiUrl(endpoint), {
    ...options,
    headers,
  });

  if (response.status === 403 || response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    redirectToPage("/");
    return;
  }

  return response;
}
