import Cookies from "js-cookie";

const ACCESS_COOKIE = "access";
const REFRESH_COOKIE = "refresh";

let refreshPromise = null;

function isBrowser() {
  return typeof window !== "undefined";
}

function notifyToast(type, message) {
  if (!isBrowser()) return;

  window.dispatchEvent(
    new CustomEvent("app:toast", {
      detail: { type, message },
    })
  );
}

function removeSession() {
  if (!isBrowser()) return;

  Cookies.remove(ACCESS_COOKIE, { path: "/" });
  Cookies.remove(REFRESH_COOKIE, { path: "/" });
}

function saveToken(name, value) {
  if (!isBrowser()) return;

  Cookies.set(name, value, {
    expires: 7,
    path: "/",
    sameSite: "Lax",
    secure: window.location.protocol === "https:",
  });
}

function handleGetResponse(response, method) {
  if (method === "GET" && !response.ok) {
    notifyToast(
      "error",
      "Não foi possível carregar as informações."
    );
  }

  return response;
}

async function refreshAccessToken() {
  if (!isBrowser()) return null;

  const refreshToken = Cookies.get(REFRESH_COOKIE);

  if (!refreshToken) {
    removeSession();
    return null;
  }

  // Evita múltiplas renovações simultâneas.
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
          throw new Error(
            "Não foi possível renovar a sessão."
          );
        }

        const data = await refreshResponse.json();

        if (!data.access) {
          throw new Error(
            "O servidor não retornou um novo access token."
          );
        }

        saveToken(ACCESS_COOKIE, data.access);

        // O SimpleJWT pode devolver um novo refresh token
        // quando a rotação de refresh está habilitada.
        if (data.refresh) {
          saveToken(REFRESH_COOKIE, data.refresh);
        }

        return data.access;
      } catch (error) {
        console.error("Erro ao renovar o token:", error);

        removeSession();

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
    } else {
      headers.delete("Authorization");
    }

    return fetch(url, {
      ...options,
      method,
      headers,
    });
  };

  // Primeira tentativa.
  const accessToken = isBrowser()
    ? Cookies.get(ACCESS_COOKIE)
    : null;

  let response;

  try {
    response = await makeRequest(accessToken);
  } catch (error) {
    console.error("Erro na requisição:", error);

    notifyToast(
      "error",
      "Não foi possível conectar ao servidor."
    );

    throw error;
  }

  // Se não for erro de autenticação, retorna normalmente.
  if (response.status !== 401) {
    return handleGetResponse(response, method);
  }

  // Tenta renovar o access token.
  const newAccessToken = await refreshAccessToken();

  if (!newAccessToken) {
    notifyToast(
      "error",
      "Sua sessão expirou. Entre novamente."
    );

    return handleGetResponse(response, method);
  }

  // Repete a requisição original com o novo token.
  try {
    response = await makeRequest(newAccessToken);

    if (response.status === 401) {
      removeSession();

      notifyToast(
        "error",
        "Sua sessão expirou. Entre novamente."
      );
    }

    return handleGetResponse(response, method);
  } catch (error) {
    console.error(
      "Erro ao repetir a requisição:",
      error
    );

    notifyToast(
      "error",
      "Não foi possível concluir a requisição."
    );

    throw error;
  }
}