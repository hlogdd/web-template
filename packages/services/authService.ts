import { create, get, update as updateApi } from "../lib/axios";
import type { UserInfo } from "../store/authSlice";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  phone?: string;
  fullName?: string;
}

export interface LoginResponse {
  user: UserInfo;
  token: string;
  refreshToken?: string;
  tokenExpiration?: number;
}

export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export interface ChangePinData {
  oldPin: string;
  newPin: string;
}

// Mock delay helper
const mockDelay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    // TODO: Uncomment when API is ready
    // const response = await create<LoginResponse>("/auth/login", credentials);
    // return response.data;

    // Mock implementation
    await mockDelay(1500);
    
    // Simulate login validation
    if (credentials.username === "admin" && credentials.password === "123456") {
      return {
        user: {
          id: "1",
          username: credentials.username,
          email: "admin@example.com",
          fullName: "Admin User",
          phone: "0123456789",
        },
        token: "mock-jwt-token-" + Date.now(),
        refreshToken: "mock-refresh-token-" + Date.now(),
        tokenExpiration: Date.now() + 3600000, // 1 hour
      };
    }
    
    throw new Error("Tên đăng nhập hoặc mật khẩu không đúng");
  },

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<{ message: string }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ message: string }>("/auth/register", data);
    // return response.data;

    // Mock implementation
    await mockDelay(1500);
    
    // Simulate validation
    if (data.username.length < 3) {
      throw new Error("Tên đăng nhập phải có ít nhất 3 ký tự");
    }
    
    return { message: "Đăng ký thành công! Vui lòng đăng nhập." };
  },

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ token: string; tokenExpiration?: number }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ token: string; tokenExpiration?: number }>(
    //   "/auth/refresh",
    //   { refreshToken }
    // );
    // return response.data;

    // Mock implementation
    await mockDelay(500);
    return {
      token: "mock-refreshed-token-" + Date.now(),
      tokenExpiration: Date.now() + 3600000,
    };
  },

  /**
   * Get current user profile
   */
  async getProfile(): Promise<UserInfo> {
    // TODO: Uncomment when API is ready
    // const response = await get<UserInfo>("/auth/profile");
    // return response.data;

    // Mock implementation
    await mockDelay(500);
    return {
      id: "1",
      username: "admin",
      email: "admin@example.com",
      fullName: "Admin User",
      phone: "0123456789",
    };
  },

  /**
   * Update user profile
   */
  async updateProfile(data: Partial<UserInfo>): Promise<UserInfo> {
    // TODO: Uncomment when API is ready
    // const response = await updateApi<UserInfo>("/auth/profile", data);
    // return response.data;

    // Mock implementation
    await mockDelay(1000);
    return {
      id: "1",
      username: "admin",
      email: data.email || "admin@example.com",
      fullName: data.fullName || "Admin User",
      phone: data.phone || "0123456789",
    };
  },

  /**
   * Change password
   */
  async changePassword(data: ChangePasswordData): Promise<{ message: string }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ message: string }>("/auth/change-password", data);
    // return response.data;

    // Mock implementation
    await mockDelay(1000);
    return { message: "Đổi mật khẩu thành công!" };
  },

  /**
   * Change PIN
   */
  async changePin(data: ChangePinData): Promise<{ message: string }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ message: string }>("/auth/change-pin", data);
    // return response.data;

    // Mock implementation
    await mockDelay(1000);
    return { message: "Đổi mã PIN thành công!" };
  },

  /**
   * Forgot password - send reset email
   */
  async forgotPassword(email: string): Promise<{ message: string }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ message: string }>("/auth/forgot-password", { email });
    // return response.data;

    // Mock implementation
    await mockDelay(1500);
    return { message: "Email khôi phục mật khẩu đã được gửi!" };
  },

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    // TODO: Uncomment when API is ready
    // const response = await create<{ message: string }>("/auth/reset-password", {
    //   token,
    //   newPassword,
    // });
    // return response.data;

    // Mock implementation
    await mockDelay(1000);
    return { message: "Đặt lại mật khẩu thành công!" };
  },

  /**
   * Logout (optional - call API to invalidate token)
   */
  async logout(): Promise<void> {
    // TODO: Uncomment when API is ready
    // try {
    //   await create("/auth/logout", {});
    // } catch (error) {
    //   console.error("[authService] Logout error:", error);
    // }

    // Mock implementation
    await mockDelay(300);
  },
};
