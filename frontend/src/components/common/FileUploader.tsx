/**
 * FileUploader.tsx - مكون رفع الملفات
 * منطقة رفع السحب والإفلات مع معاينة وشريط تقدم
 */

import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, File, CheckCircle, AlertCircle } from "lucide-react";
import { FILE_LIMITS } from "@utils/constants";
import { formatFileSize, toArabicNumbers } from "@utils/format.utils";
import type { UploadFile } from "@hooks/useUpload";

// ============================================
// الأنواع
// ============================================

interface FileUploaderProps {
  files: UploadFile[];
  onFilesAdded: (files: FileList | null) => void;
  onRemoveFile: (id: string) => void;
  isUploading?: boolean;
  accept?: Record<string, string[]>;
  maxFiles?: number;
  maxSize?: number;
  className?: string;
}

// ============================================
// المكون
// ============================================

export function FileUploader({
  files,
  onFilesAdded,
  onRemoveFile,
  isUploading = false,
  accept = {
    "application/pdf": [".pdf"],
    "image/*": [".jpg", ".jpeg", ".png", ".tiff"],
  },
  maxFiles = FILE_LIMITS.MAX_FILES,
  maxSize = FILE_LIMITS.MAX_SIZE,
  className = "",
}: FileUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const dt = new DataTransfer();
      acceptedFiles.forEach((f) => dt.items.add(f));
      onFilesAdded(dt.files);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept,
      maxFiles: maxFiles - files.length,
      maxSize,
      disabled: isUploading || files.length >= maxFiles,
    });

  const canAddMore = files.length < maxFiles && !isUploading;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* منطقة السحب والإفلات */}
      {canAddMore && (
        <div
          {...getRootProps()}
          className={`cursor-pointer rounded-lg border-2 border-dashed p-8 transition-colors text-center ${
            isDragReject
              ? "border-red-500 bg-red-50 dark:bg-red-900/20"
              : isDragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50 hover:bg-muted/50"
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">
            {isDragActive
              ? "أفلت الملفات هنا"
              : "اسحب الملفات هنا أو انقر للاختيار"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            PDF, JPG, PNG, TIFF — حتى {toArabicNumbers(FILE_LIMITS.MAX_SIZE / 1024 / 1024)}{" "}
            ميجابايت للملف
          </p>
          <p className="text-xs text-muted-foreground">
            بحد أقصى {toArabicNumbers(maxFiles)} ملفات
          </p>
        </div>
      )}

      {/* قائمة الملفات */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className={`flex items-center gap-3 rounded-lg border p-3 transition-colors ${
                file.status === "failed"
                  ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
                  : file.status === "completed"
                  ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                  : "border-border bg-card"
              }`}
            >
              {/* أيقونة الملف */}
              {file.status === "completed" ? (
                <CheckCircle className="h-5 w-5 shrink-0 text-green-500" />
              ) : file.status === "failed" ? (
                <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
              ) : (
                <File className="h-5 w-5 shrink-0 text-muted-foreground" />
              )}

              {/* معلومات الملف */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                </p>

                {/* شريط التقدم */}
                {file.status === "uploading" && (
                  <div className="mt-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {toArabicNumbers(file.progress)}٪
                    </p>
                  </div>
                )}

                {/* رسالة الخطأ */}
                {file.error && (
                  <p className="mt-1 text-xs text-red-500">{file.error}</p>
                )}
              </div>

              {/* زر الحذف */}
              {file.status !== "uploading" && (
                <button
                  onClick={() => onRemoveFile(file.id)}
                  className="shrink-0 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
