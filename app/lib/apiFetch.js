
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

  let response = await makeRequest(accessToken);

  if (response.status !== 401) {
    return response;
  }

  const refreshToken = Cookies.get(REFRESH_COOKIE);

  if (!refreshToken) {
    Cookies.remove(ACCESS_COOKIE);
    return response;
  }

  try {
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

    return await makeRequest(data.access);
  } catch (error) {
    console.error("Erro ao renovar o token:", error);
    return response;
  }
}
