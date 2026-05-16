/**
 * useUpload.ts - Hook الرفع
 * إدارة حالة رفع الملفات مع التقدم والأخطاء
 */

import { useState, useCallback, useRef } from "react";
import { filesService } from "@services/files.service";
import { FILE_LIMITS } from "@utils/constants";
import type { UploadedFile } from "@services/files.service";

export interface UploadFile {
  id: string;
  file: File;
  name: string;
  size: number;
  progress: number;
  status: "pending" | "uploading" | "completed" | "failed";
  error?: string;
  result?: UploadedFile;
}

interface UseUploadOptions {
  onComplete?: (files: UploadedFile[]) => void;
  onError?: (error: string) => void;
}

/**
 * Hook لرفع الملفات
 */
export function useUpload(options: UseUploadOptions = {}) {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const counter = useRef(0);

  /**
   * إضافة ملفات للرفع
   */
  const addFiles = useCallback((newFiles: FileList | null) => {
    if (!newFiles) return;

    const validFiles: UploadFile[] = Array.from(newFiles)
      .map((file) => {
        const validation = filesService.validateFile(file);
        return {
          id: `upload-${++counter.current}`,
          file,
          name: file.name,
          size: file.size,
          progress: 0,
          status: validation.valid
            ? ("pending" as const)
            : ("failed" as const),
          error: validation.error,
        };
      })
      .filter((f) => f.status === "pending" || f.error);

    setFiles((prev) => [...prev, ...validFiles]);
  }, []);

  /**
   * إزالة ملف من القائمة
   */
  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  /**
   * مسح كل الملفات
   */
  const clearFiles = useCallback(() => {
    setFiles([]);
  }, []);

  /**
   * رفع الملفات
   */
  const upload = useCallback(
    async (type: string, claimId?: string) => {
      const pendingFiles = files.filter((f) => f.status === "pending");
      if (pendingFiles.length === 0) return;

      setIsUploading(true);
      const results: UploadedFile[] = [];

      for (const uploadFile of pendingFiles) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadFile.id ? { ...f, status: "uploading" as const } : f
          )
        );

        try {
          const result = await filesService.upload(
            uploadFile.file,
            type,
            claimId,
            (progress) => {
              setFiles((prev) =>
                prev.map((f) =>
                  f.id === uploadFile.id ? { ...f, progress } : f
                )
              );
            }
          );

          results.push(result);
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadFile.id
                ? { ...f, status: "completed" as const, progress: 100, result }
                : f
            )
          );
        } catch (error) {
          const errorMsg =
            error instanceof Error ? error.message : "فشل الرفع";
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadFile.id
                ? { ...f, status: "failed" as const, error: errorMsg }
                : f
            )
          );
        }
      }

      setIsUploading(false);

      if (results.length > 0) {
        options.onComplete?.(results);
      }

      if (results.length < pendingFiles.length) {
        options.onError?.("فشل رفع بعض الملفات");
      }

      return results;
    },
    [files, options]
  );

  return {
    files,
    isUploading,
    addFiles,
    removeFile,
    clearFiles,
    upload,
    totalFiles: files.length,
    completedFiles: files.filter((f) => f.status === "completed").length,
    failedFiles: files.filter((f) => f.status === "failed").length,
    canUpload: files.some((f) => f.status === "pending"),
  };
}
