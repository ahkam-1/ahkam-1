/**
 * FilePreview.tsx
 * معاينة الملف المرفوع - صورة أو PDF أو Excel
 */

import React from 'react';
import { FileText, Image, Table, File, Download, ZoomIn } from 'lucide-react';

export interface FilePreviewData {
  fileId: string;
  fileName: string;
  fileType: 'pdf' | 'image' | 'excel' | 'document';
  mimeType: string;
  previewUrl?: string;    // URL للمعاينة
  pageCount?: number;
  fileSize: number;
}

interface FilePreviewProps {
  file: FilePreviewData;
  isLoading?: boolean;
  onDownload?: (fileId: string) => void;
  onZoom?: (fileId: string) => void;
}

const typeConfig = {
  pdf: { icon: FileText, label: 'PDF', color: 'text-red-500', bg: 'bg-red-50' },
  image: { icon: Image, label: 'صورة', color: 'text-blue-500', bg: 'bg-blue-50' },
  excel: { icon: Table, label: 'Excel', color: 'text-green-500', bg: 'bg-green-50' },
  document: { icon: File, label: 'مستند', color: 'text-gray-500', bg: 'bg-gray-50' },
};

/**
 * معاينة الملف - عرض مصغر مع خيارات
 */
export const FilePreview: React.FC<FilePreviewProps> = ({
  file,
  isLoading,
  onDownload,
  onZoom,
}) => {
  const config = typeConfig[file.fileType];
  const TypeIcon = config.icon;

  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 بايت';
    const k = 1024;
    const sizes = ['بايت', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm animate-pulse" dir="rtl">
        <div className="h-48 bg-gray-100 rounded" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden" dir="rtl">
      {/* المعاينة */}
      <div className="relative bg-gray-50 h-48 flex items-center justify-center">
        {file.fileType === 'image' && file.previewUrl ? (
          <img
            src={file.previewUrl}
            alt={file.fileName}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className={`p-6 rounded-full ${config.bg}`}>
            <TypeIcon size={48} className={config.color} />
          </div>
        )}

        {/* أزرار العمليات */}
        <div className="absolute top-2 left-2 flex gap-1">
          {onZoom && file.fileType === 'image' && (
            <button
              onClick={() => onZoom(file.fileId)}
              className="p-2 bg-white/80 hover:bg-white rounded-lg shadow-sm transition-colors"
            >
              <ZoomIn size={16} className="text-gray-600" />
            </button>
          )}
          {onDownload && (
            <button
              onClick={() => onDownload(file.fileId)}
              className="p-2 bg-white/80 hover:bg-white rounded-lg shadow-sm transition-colors"
            >
              <Download size={16} className="text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {/* معلومات الملف */}
      <div className="p-4">
        <p className="text-sm font-medium text-gray-900 truncate" title={file.fileName}>
          {file.fileName}
        </p>
        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
          <span className={`px-1.5 py-0.5 rounded ${config.bg} ${config.color}`}>
            {config.label}
          </span>
          <span>{formatSize(file.fileSize)}</span>
          {file.pageCount && <span>{file.pageCount} صفحة</span>}
        </div>
      </div>
    </div>
  );
};

export default FilePreview;
