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
  setLoading,
} from "../store/authSlice";
import { authService } from "../services/authService";
import { LoginCredentials, UserInfo, LoginResponsePayload } from "@/packages/types";

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (credentials: LoginCredentials) => {
    try {
      dispatch(loginStart());

      const response = await authService.login(credentials);

      // 2FA Flow: We don't dispatch loginSuccess yet.
      // Dừng trạng thái loading toàn cục để người dùng có thể nhập mã PIN
      dispatch(clearError());
      dispatch(setLoading(false));
      return { success: true, data: response };
    } catch (error: any) {
      const errorMessage = error?.message || "Đăng nhập thất bại";
      dispatch(loginFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const finalizeLogin = (payload: LoginResponsePayload) => {
    // Map LoginResponsePayload to UserInfo structure expected by Redux
    const user: UserInfo = {
      id: payload.id,
      username: payload.username,
      email: payload.email,
    };

    dispatch(loginSuccess({
      user,
      token: payload.data, // payload.data contains the JWT token
    }));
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
    finalizeLogin,
    logout,
    refreshAccessToken,
    updateUserInfo,
    clearAuthError,
    checkTokenExpiration,
  };
}
