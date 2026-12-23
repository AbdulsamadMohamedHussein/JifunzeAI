const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api";
const TIMEOUT_MS = 8000;

export class ApiError extends Error {
  constructor(message, { status = 0, code = "NETWORK_ERROR" } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

async function request(path, { method = "GET", body, token } = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { "x-parent-token": token } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new ApiError(payload?.error?.message || "The learning server could not complete that request.", {
        status: response.status,
        code: payload?.error?.code
      });
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === "AbortError") {
      throw new ApiError("The learning server is taking too long to answer. Please try again.", { code: "TIMEOUT" });
    }
    throw new ApiError("JifunzeAI cannot reach its learning server. Please restart the application.", { code: "OFFLINE" });
  } finally {
    clearTimeout(timeout);
  }
}

export const api = {
  health: () => request("/health"),
  categories: () => request("/categories"),
  lessons: (categorySlug) => request(`/lessons${categorySlug ? `?category=${encodeURIComponent(categorySlug)}` : ""}`),
  lesson: (id) => request(`/lessons/${id}`),
  lessonContent: (id, language = "en") => request(`/lessons/${id}/content?lang=${encodeURIComponent(language)}`),
  createStudent: (student) => request("/students", { method: "POST", body: student }),
  student: (id) => request(`/students/${id}`),
  studentSummary: (id) => request(`/students/${id}/summary`),
  studentHome: (id) => request(`/students/${id}/home`),
  studentAchievements: (id) => request(`/students/${id}/achievements`),
  recordAttempt: (attempt) => request("/attempts", { method: "POST", body: attempt }),
  ai: {
    suggest: (payload) => request("/ai/suggest", { method: "POST", body: payload })
  },
  parents: {
    status: () => request("/parents/status"),
    setPin: (pin) => request("/parents/pin", { method: "POST", body: { pin } }),
    changePin: (currentPin, pin) => request("/parents/pin", { method: "PUT", body: { currentPin, pin } }),
    unlock: (pin) => request("/parents/unlock", { method: "POST", body: { pin } }),
    lock: (token) => request("/parents/lock", { method: "POST", token }),
    overview: (token) => request("/parents/overview", { token }),
    updateSettings: (token, studentId, patch) =>
      request(`/parents/settings/${studentId}`, { method: "PUT", body: patch, token })
  },
  recordProgress: (entry) => request("/progress", { method: "POST", body: entry }),
  progress: (studentId) => request(`/progress/${studentId}`)
};
