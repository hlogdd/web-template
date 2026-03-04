import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState, AppDispatch } from "../store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
  updateUser,
  updateToken,
  clearError,
} from "../store/authSlice";
import type { UserInfo } from "../store/authSlice";
import { authService } from "../services/authService";

interface LoginCredentials {
  username: string;
  password: string;
}

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (credentials: LoginCredentials) => {
    try {
      dispatch(loginStart());

      const response = await authService.login(credentials);

      dispatch(loginSuccess(response));
      return { success: true, data: response };
    } catch (error: any) {
      const errorMessage = error?.message || "Đăng nhập thất bại";
      dispatch(loginFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    authService.logout();
    dispatch(logoutAction());
    router.push("/login");
  };

  const refreshAccessToken = async () => {
    try {
      if (!auth.refreshToken) {
        throw new Error("No refresh token available");
      }

      const response = await authService.refreshToken(auth.refreshToken);

      dispatch(updateToken(response));
      return { success: true, token: response.token };
    } catch (error: any) {
      console.error("[useAuth] Refresh token failed:", error);
      logout();
      return { success: false, error: error.message };
    }
  };

  const updateUserInfo = (updates: Partial<UserInfo>) => {
    dispatch(updateUser(updates));
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  const checkTokenExpiration = () => {
    if (!auth.tokenExpiration) return true;

    const now = Date.now();
    const expirationTime = auth.tokenExpiration;

    // Token expired
    if (now >= expirationTime) {
      return false;
    }

    // Token will expire in 5 minutes, refresh it
    if (expirationTime - now < 5 * 60 * 1000) {
      refreshAccessToken();
    }

    return true;
  };

  return {
    // State
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    token: auth.token,
    loading: auth.loading,
    error: auth.error,

    // Actions
    login,
    logout,
    refreshAccessToken,
    updateUserInfo,
    clearAuthError,
    checkTokenExpiration,
  };
}
