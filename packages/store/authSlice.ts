import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserInfo {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  phone?: string;
  avatar?: string;
  role?: string;
  accountType?: string;
  memberCode?: string | null;
  brokerCode?: string | null;
  platform?: string | null;
  changePassword?: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserInfo | null;
  token: string | null;
  refreshToken: string | null;
  tokenExpiration: number | null;
  loading: boolean;
  error: string | null;
}

const getInitialState = (): AuthState => {
  if (typeof window === "undefined") {
    return {
      isAuthenticated: false,
      user: null,
      token: null,
      refreshToken: null,
      tokenExpiration: null,
      loading: false,
      error: null,
    };
  }

  try {
    const token = localStorage.getItem("token");
    const userInfo = localStorage.getItem("userInfo");
    const refreshToken = localStorage.getItem("refreshToken");
    const tokenExpiration = localStorage.getItem("tokenExpiration");

    if (token && userInfo) {
      return {
        isAuthenticated: true,
        user: JSON.parse(userInfo),
        token,
        refreshToken,
        tokenExpiration: tokenExpiration ? parseInt(tokenExpiration) : null,
        loading: false,
        error: null,
      };
    }
  } catch (error) {
    console.error("[AuthSlice] Error loading auth state:", error);
  }

  return {
    isAuthenticated: false,
    user: null,
    token: null,
    refreshToken: null,
    tokenExpiration: null,
    loading: false,
    error: null,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: getInitialState(),
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },

    loginSuccess(
      state,
      action: PayloadAction<{
        user: UserInfo;
        token: string;
        refreshToken?: string;
        tokenExpiration?: number;
      }>
    ) {
      const { user, token, refreshToken, tokenExpiration } = action.payload;

      state.isAuthenticated = true;
      state.user = user;
      state.token = token;
      state.refreshToken = refreshToken || null;
      state.tokenExpiration = tokenExpiration || null;
      state.loading = false;
      state.error = null;

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("token", token);
        localStorage.setItem("userInfo", JSON.stringify(user));
        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
        }
        if (tokenExpiration) {
          localStorage.setItem("tokenExpiration", tokenExpiration.toString());
        }
      }
    },

    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },

    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.tokenExpiration = null;
      state.loading = false;
      state.error = null;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("tokenExpiration");
        localStorage.removeItem("accountCode");
        localStorage.removeItem("accountName");
      }
    },

    updateUser(state, action: PayloadAction<Partial<UserInfo>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };

        // Update localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("userInfo", JSON.stringify(state.user));
        }
      }
    },

    updateToken(
      state,
      action: PayloadAction<{
        token: string;
        refreshToken?: string;
        tokenExpiration?: number;
      }>
    ) {
      const { token, refreshToken, tokenExpiration } = action.payload;

      state.token = token;
      if (refreshToken) state.refreshToken = refreshToken;
      if (tokenExpiration) state.tokenExpiration = tokenExpiration;

      // Update localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("token", token);
        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
        }
        if (tokenExpiration) {
          localStorage.setItem("tokenExpiration", tokenExpiration.toString());
        }
      }
    },

    clearError(state) {
      state.error = null;
    },

    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateUser,
  updateToken,
  clearError,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;
