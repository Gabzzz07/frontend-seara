
import Cookies from "js-cookie";

const ACCESS_COOKIE = "seu_token_de_acesso";
const REFRESH_COOKIE = "seu_token_refresh";

export async function apiFetch(url, options = {}) {
  const accessToken = Cookies.get(ACCESS_COOKIE);

  const makeRequest = (token) => {
    const headers = new Headers(options.headers || {});

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(url, {
      ...options,
      headers,
    });
  };

  // Primeira tentativa usando o access token atual.
  let response = await makeRequest(accessToken);

  if (response.status !== 401) {
    return response;
  }

  const refreshToken = Cookies.get(REFRESH_COOKIE);

  // Sem refresh token, não há como renovar a sessão.
  if (!refreshToken) {
    Cookies.remove(ACCESS_COOKIE);
    return response;
  }

  try {
    // Solicita um novo access token ao Django.
    const refreshResponse = await fetch("/api/refresh/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refresh: refreshToken,
      }),
    });

    if (!refreshResponse.ok) {
      Cookies.remove(ACCESS_COOKIE);
      Cookies.remove(REFRESH_COOKIE);
      return response;
    }

    const data = await refreshResponse.json();

    if (!data.access) {
      Cookies.remove(ACCESS_COOKIE);
      Cookies.remove(REFRESH_COOKIE);
      return response;
    }

    // Guarda o novo access token.
    Cookies.set(ACCESS_COOKIE, data.access, {
      expires: 7,
      sameSite: "Lax",
      secure: window.location.protocol === "https:",
    });

    // Caso o backend também devolva um refresh novo.
    if (data.refresh) {
      Cookies.set(REFRESH_COOKIE, data.refresh, {
        expires: 7,
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
      });
    }

    // Repete a requisição original uma única vez.
    return await makeRequest(data.access);
  } catch (error) {
    console.error("Erro ao renovar o token:", error);
    return response;
  }
}
