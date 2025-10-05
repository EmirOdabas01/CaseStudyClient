const ACCESS_TOKEN_KEY = "auth_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const EXPIRATION_KEY = "token_expiration";

export const tokenService = {
  // Token'ları kaydet
  setTokens(authData) {
    if (typeof window !== "undefined") {
      localStorage.setItem(ACCESS_TOKEN_KEY, authData.accessToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, authData.refreshToken);
      localStorage.setItem(EXPIRATION_KEY, authData.expiration);
    }
  },

  getAccessToken() {
    if (typeof window !== "undefined") {
      return localStorage.getItem(ACCESS_TOKEN_KEY);
    }
    return null;
  },

  getRefreshToken() {
    if (typeof window !== "undefined") {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    }
    return null;
  },

  getExpiration() {
    if (typeof window !== "undefined") {
      return localStorage.getItem(EXPIRATION_KEY);
    }
    return null;
  },

  removeTokens() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      localStorage.removeItem(EXPIRATION_KEY);
    }
  },

  hasToken() {
    return this.getAccessToken() !== null;
  },

  isTokenExpired() {
    const expiration = this.getExpiration();
    if (!expiration) return true;

    return new Date() > new Date(expiration);
  },
};
