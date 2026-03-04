import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { showErrorToast } from "../helpers/toastHelpers";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_DOMAIN,
  withCredentials: true,
});

// Type trả về Blob
export type BlobResponse = AxiosResponse<Blob>;

// Type trả về JSON bình thường
export type ApiResponse<T = any> = AxiosResponse<T>;

// Pending mutation requests guard
const pendingMutationRequests = new Set<string>();

/* ===============================
    Interceptor Request
================================*/
api.interceptors.request.use(
  (config) => {
    // Add token to headers if available
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/* ===============================
    Interceptor Response
================================*/
api.interceptors.response.use(
  (res) => res, // trả nguyên response, xử lý trong hàm get/create
  (err) => {
    const status = err?.response?.status;
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      "Đã xảy ra lỗi, vui lòng thử lại!";

    if (status === 401) {
      // Token hết hạn hoặc chưa đăng nhập
      if (typeof window !== "undefined") {
        // Clear auth data
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("tokenExpiration");

        const from = window.location.pathname;
        window.location.href = `/login?from=${encodeURIComponent(from)}`;
      }
    } else {
      showErrorToast(status, message);
    }

    return Promise.reject(err);
  }
);

/* ===============================
        API UTILS
================================*/

// GET
export async function get<T = any>(
  url: string,
  params?: Record<string, any>,
  withCredentials: boolean = true,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T> | BlobResponse> {
  try {
    const response = await api.get(url, {
      params,
      withCredentials,
      ...(config || {}),
    });

    if (config?.responseType === "blob") return response as BlobResponse;
    return response as ApiResponse<T>;
  } catch (error) {
    return Promise.reject(error);
  }
}

// CREATE / POST
export async function create<T = any>(
  url: string,
  data: any,
  withCredentials: boolean = true,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T> | BlobResponse | null> {
  if (pendingMutationRequests.has(url)) {
    console.warn(`Request [${url}] đang được xử lý, bỏ qua request trùng lặp.`);
    return null;
  }

  pendingMutationRequests.add(url);

  try {
    const response = await api.post(url, data, {
      withCredentials,
      ...(config || {}),
    });

    if (config?.responseType === "blob") return response as BlobResponse;
    return response as ApiResponse<T>;
  } catch (error) {
    return Promise.reject(error);
  } finally {
    pendingMutationRequests.delete(url);
  }
}

// UPDATE / PATCH
export async function update<T = any>(
  url: string,
  data: any,
  withCredentials: boolean = true
): Promise<ApiResponse<T>> {
  return api.patch(url, data, { withCredentials });
}

// PUT
export async function put<T = any>(
  url: string,
  data: any,
  withCredentials: boolean = true
): Promise<ApiResponse<T> | null> {
  if (pendingMutationRequests.has(url)) return null;

  pendingMutationRequests.add(url);

  try {
    const response = await api.put(url, data, { withCredentials });
    return response as ApiResponse<T>;
  } finally {
    pendingMutationRequests.delete(url);
  }
}

// DELETE
export async function del<T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
  withCredentials: boolean = true
): Promise<ApiResponse<T>> {
  return api.delete(url, { data, withCredentials, ...(config || {}) });
}

// UPLOAD file
export async function upload<T = any>(
  url: string,
  formData: FormData,
  onUploadProgress?: (progressEvent: any) => void
): Promise<ApiResponse<T>> {
  return api.post(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
    withCredentials: true,
  });
}

/* ===============================
      Authorization & Helpers
================================*/

export const setAuthorization = (token: string) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export const removeAuthorization = () => {
  delete api.defaults.headers.common["Authorization"];
};

export const getLoggedinUser = () => {
  const token = localStorage.getItem("token") || undefined;
  if (!token) return null;

  setAuthorization(token);
  return token;
};

export default api;
