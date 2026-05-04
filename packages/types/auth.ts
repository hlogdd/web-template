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

export interface LoginCredentials {
  username: string;
  password: string;
  platform?: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  phone?: string;
  fullName?: string;
}

export interface LoginResponsePayload {
  id: string;
  username: string;
  email: string;
  userRoles: any[];
  data: string; // JWT token
}

export interface LoginResponse {
  status: number;
  payload: LoginResponsePayload;
}

export interface VerifyPinData {
  PIN: string;
  platform: string;
}

export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export interface ChangePinData {
  oldPin: string;
  newPin: string;
}
