/**
 * files.service.ts - خدمة الملفات
 * إدارة رفع وتنزيل وحذف الملفات
 */

import apiClient from "./api.client";
import type { ApiResponse } from "@types/api.types";
import type { ClaimDocument } from "@types/claim.types";
import { FILE_LIMITS } from "@utils/constants";

/**
* معلومات الملف المرفوع
*/
export interface UploadedFile {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
}

/**
 * خدمة الملفات
 */
export const filesService = {
  /**
   * رفع ملف واحد
   * @param file الملف
   * @param type نوع المستند
   * @param claimId معرف المطالبة (اختياري)
   * @param onProgress دالة تقدم الرفع
   * @returns معلومات الملف المرفوع
   */
  upload: async (
    file: File,
    type: string,
    claimId?: string,
    onProgress?: (progress: number) => void
  ): Promise<UploadedFile> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    if (claimId) formData.append("claimId", claimId);

    const response = await apiClient.post<ApiResponse<UploadedFile>>(
      "/files/upload",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onProgress(progress);
          }
        },
      }
    );
    return response.data;
  },

  /**
   * رفع ملفات متعددة
   * @param files الملفات
   * @param type نوع المستند
   * @param claimId معرف المطالبة
   * @returns قائمة الملفات المرفوعة
   */
  uploadMultiple: async (
    files: File[],
    type: string,
    claimId?: string
  ): Promise<UploadedFile[]> => {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    formData.append("type", type);
    if (claimId) formData.append("claimId", claimId);

    const response = await apiClient.post<ApiResponse<UploadedFile[]>>(
      "/files/upload-multiple",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  },

  /**
   * الحصول على قائمة ملفات المطالبة
   * @param claimId معرف المطالبة
   * @returns قائمة المستندات
   */
  getByClaimId: async (claimId: string): Promise<ClaimDocument[]> => {
    const response = await apiClient.get<ApiResponse<ClaimDocument[]>>(
      `/files/claim/${claimId}`
    );
    return response.data;
  },

  /**
   * تنزيل ملف
   * @param fileId معرف الملف
   */
  download: async (fileId: string): Promise<void> => {
    const response = await apiClient.get(`/files/${fileId}/download`, {
      responseType: "blob",
    });

    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const contentDisposition = response.headers["content-disposition"];
    const filename = contentDisposition
      ? contentDisposition.split("filename=")[1]?.replace(/"/g, "")
      : "download";

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  /**
   * الحصول على رابط معاينة الملف
   * @param fileId معرف الملف
   * @returns رابط المعاينة
   */
  getPreviewUrl: async (fileId: string): Promise<string> => {
    const response = await apiClient.get<ApiResponse<{ url: string }>>(
      `/files/${fileId}/preview`
    );
    return response.data.url;
  },

  /**
   * حذف ملف
   * @param fileId معرف الملف
   */
  delete: async (fileId: string): Promise<void> => {
    await apiClient.delete(`/files/${fileId}`);
  },

  /**
   * التحقق من صحة الملف
   * @param file الملف
   * @returns نتيجة التحقق
   */
  validateFile: (file: File): { valid: boolean; error?: string } => {
    if (file.size > FILE_LIMITS.MAX_SIZE) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد الأقصى (${FILE_LIMITS.MAX_SIZE / 1024 / 1024} ميجابايت)`,
      };
    }

    const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (!FILE_LIMITS.ALLOWED_EXTENSIONS.includes(extension)) {
      return {
        valid: false,
        error: "نوع الملف غير مدعوم",
      };
    }

    return { valid: true };
  },
};
