
import Cookies from "js-cookie";

const ACCESS_COOKIE = "access";
const REFRESH_COOKIE = "refresh";

let refreshPromise = null;

function notifyToast(type, message) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("app:toast", {
      detail: { type, message },
    })
  );
}

function handleGetResponse(response, method) {
  if (method === "GET" && !response.ok) {
    notifyToast("error", "Não foi possível carregar as informações.");
  }

  return response;
}

async function refreshAccessToken() {
  const refreshToken = Cookies.get(REFRESH_COOKIE);

  if (!refreshToken) {
    return null;
  }

  // Evita várias renovações simultâneas.
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const refreshResponse = await fetch("/api/refresh/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            refresh: refreshToken,
          }),
          cache: "no-store",
        });

        if (!refreshResponse.ok) {
          throw new Error("Não foi possível renovar a sessão.");
        }

        const data = await refreshResponse.json();

        if (!data.access) {
          throw new Error("O servidor não retornou um novo access token.");
        }

        Cookies.set(ACCESS_COOKIE, data.access, {
          expires: 7,
          sameSite: "Lax",
          secure: window.location.protocol === "https:",
        });

        if (data.refresh) {
          Cookies.set(REFRESH_COOKIE, data.refresh, {
            expires: 7,
            sameSite: "Lax",
            secure: window.location.protocol === "https:",
          });
        }

        return data.access;
      } catch (error) {
        console.error("Erro ao renovar o token:", error);

        Cookies.remove(ACCESS_COOKIE);
        Cookies.remove(REFRESH_COOKIE);

        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

export async function apiFetch(url, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const makeRequest = (token) => {
    const headers = new Headers(options.headers || {});

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(url, {
      ...options,
      method,
      headers,
    });
  };

  // Primeira tentativa.
  const accessToken = Cookies.get(ACCESS_COOKIE);

  let response = await makeRequest(accessToken);

  // Se não for erro de autenticação, retorna normalmente.
  if (response.status !== 401) {
    return handleGetResponse(response, method);
  }

  // Tenta renovar o access token.
  const newAccessToken = await refreshAccessToken();

  if (!newAccessToken) {
    return handleGetResponse(response, method);
  }

  // Repete a requisição com o novo token.
  try {
    response = await makeRequest(newAccessToken);

    return handleGetResponse(response, method);
  } catch (error) {
    console.error("Erro ao repetir a requisição:", error);
    throw error;
  }
}
