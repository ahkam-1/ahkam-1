/**
 * UploadZone.tsx
 * منطقة رفع الملفات - Dropzone تفاعلية
 * تدعم: سحب وإفلات، اختيار ملفات، عرض الملفات المختارة
 */

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X } from 'lucide-react';

export interface UploadFile {
  file: File;
  id: string;
  preview?: string;
}

interface UploadZoneProps {
  files: UploadFile[];
  onFilesAdded: (files: File[]) => void;
  onFileRemoved: (fileId: string) => void;
  acceptedTypes?: string;  // '.pdf,.xlsx,.jpg,.png'
  maxSize?: number;        // بالبايت
  maxFiles?: number;
  isUploading?: boolean;
}

/**
 * منطقة الرفع - Dropzone مع عرض الملفات المختارة
 */
export const UploadZone: React.FC<UploadZoneProps> = ({
  files,
  onFilesAdded,
  onFileRemoved,
  acceptedTypes = '.pdf,.xlsx,.xls,.jpg,.jpeg,.png,.tiff,.tif',
  maxSize = 50 * 1024 * 1024,  // 50 MB
  maxFiles = 20,
  isUploading,
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onFilesAdded(acceptedFiles);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/tiff': ['.tiff', '.tif'],
    },
    maxSize,
    maxFiles: maxFiles - files.length,
    disabled: isUploading || files.length >= maxFiles,
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 بايت';
    const k = 1024;
    const sizes = ['بايت', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4" dir="rtl">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-gray-400 bg-gray-50 hover:bg-gray-100'
        } ${isUploading || files.length >= maxFiles ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input {...getInputProps()} />
        <Upload
          size={40}
          className={`mx-auto mb-3 ${isDragActive ? 'text-primary-500' : 'text-gray-400'}`}
        />
        {isDragActive ? (
          <p className="text-primary-600 font-medium">أفلت الملفات هنا</p>
        ) : (
          <>
            <p className="text-gray-700 font-medium mb-1">
              اسحب الملفات هنا أو انقر للاختيار
            </p>
            <p className="text-gray-400 text-sm">
              PDF, Excel, JPG, PNG (حتى {formatFileSize(maxSize)})
            </p>
          </>
        )}
      </div>

      {/* أخطاء الرفض */}
      {fileRejections.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-600 font-medium mb-1">ملفات مرفوضة:</p>
          {fileRejections.map(({ file, errors }, index) => (
            <p key={index} className="text-xs text-red-500">
              {file.name}: {errors.map((e) => e.message).join(', ')}
            </p>
          ))}
        </div>
      )}

      {/* قائمة الملفات المختارة */}
      {files.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              الملفات المختارة ({files.length})
            </span>
            <span className="text-xs text-gray-500">
              {formatFileSize(files.reduce((sum, f) => sum + f.file.size, 0))}
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto space-y-2">
            {files.map((uploadFile) => (
              <div
                key={uploadFile.id}
                className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg"
              >
                <File size={18} className="text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">{uploadFile.file.name}</p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(uploadFile.file.size)}
                  </p>
                </div>
                <button
                  onClick={() => onFileRemoved(uploadFile.id)}
                  disabled={isUploading}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadZone;
