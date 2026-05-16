/**
 * api.client.ts - عميل API
 * إعداد Axios/Fetch مع المعالجات والمقاطعات
 */

import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from "axios";
import { API_BASE_URL, API_TIMEOUT, STORAGE_KEYS } from "@utils/constants";

// ============================================
// إنشاء نسخة Axios
// ============================================

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-App-Version": "1.0.0",
    "X-Language": "ar",
  },
});

// ============================================
// معالجات الطلب
// ============================================

// إضافة توكن المصادقة لكل طلب
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ============================================
// معالجات الاستجابة
// ============================================

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (!originalRequest) return Promise.reject(error);

    // معالجة انتهاء صلاحية التوكن
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        if (!refreshToken) {
          // إعادة التوجيه لتسجيل الدخول
          window.location.href = "/login";
          return Promise.reject(error);
        }

        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const { accessToken } = response.data.data;
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, accessToken);

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return apiClient(originalRequest);
      } catch {
        // فشل التجديد - تسجيل الخروج
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    // معالجة أخطاء السيرفر
    if (error.response?.status === 500) {
      console.error("Server Error:", error.response.data);
    }

    // معالجة أخطاء الشبكة
    if (error.code === "ECONNABORTED") {
      console.error("Request timeout");
    }

    return Promise.reject(error);
  }
);

// ============================================
// دوال مساعدة
// ============================================

/**
 * تنفيذ طلب GET
 */
export const get = <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => apiClient.get(url, config).then((res) => res.data);

/**
 * تنفيذ طلب POST
 */
export const post = <T>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> => apiClient.post(url, data, config).then((res) => res.data);

/**
 * تنفيذ طلب PUT
 */
export const put = <T>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> => apiClient.put(url, data, config).then((res) => res.data);

/**
 * تنفيذ طلب PATCH
 */
export const patch = <T>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> => apiClient.patch(url, data, config).then((res) => res.data);

/**
 * تنفيذ طلب DELETE
 */
export const del = <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => apiClient.delete(url, config).then((res) => res.data);

/**
 * رفع ملف
 */
export const uploadFile = <T>(
  url: string,
  file: File,
  onProgress?: (progress: number) => void,
  config?: AxiosRequestConfig
): Promise<T> => {
  const formData = new FormData();
  formData.append("file", file);

  return apiClient
    .post(url, formData, {
      ...config,
      headers: {
        ...config?.headers,
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(progress);
        }
      },
    })
    .then((res) => res.data);
};

/**
 * تنزيل ملف
 */
export const downloadFile = (
  url: string,
  filename?: string
): Promise<void> =>
  apiClient
    .get(url, { responseType: "blob" })
    .then((response) => {
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    });

export default apiClient;
