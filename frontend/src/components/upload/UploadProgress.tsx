/**
 * UploadProgress.tsx
 * شريط تقدم الرفع - يعرض حالة رفع كل ملف
 */

import React from 'react';
import { FileCheck, Loader, AlertCircle } from 'lucide-react';

export interface UploadFileProgress {
  id: string;
  fileName: string;
  fileSize: number;
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;       // 0-100
  error?: string;
}

interface UploadProgressProps {
  files: UploadFileProgress[];
}

const statusConfig = {
  pending: { label: 'معلق', icon: Loader, color: 'text-gray-400', bg: 'bg-gray-100' },
  uploading: { label: 'جاري الرفع', icon: Loader, color: 'text-primary-500', bg: 'bg-primary-100' },
  processing: { label: 'جاري المعالجة', icon: Loader, color: 'text-yellow-500', bg: 'bg-yellow-100' },
  completed: { label: 'تم', icon: FileCheck, color: 'text-green-500', bg: 'bg-green-100' },
  failed: { label: 'فailed', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' },
};

/**
 * شريط تقدم الرفع - قائمة بالملفات وحالتها
 */
export const UploadProgress: React.FC<UploadProgressProps> = ({ files }) => {
  if (files.length === 0) return null;

  const completedCount = files.filter((f) => f.status === 'completed').length;
  const totalProgress = files.reduce((sum, f) => sum + f.progress, 0) / files.length;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-gray-900">تقدم الرفع</h4>
        <span className="text-xs text-gray-500">
          {completedCount} من {files.length} مكتمل
        </span>
      </div>

      {/* شريط التقدم العام */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-5">
        <div
          className="bg-primary-500 h-2 rounded-full transition-all"
          style={{ width: `${totalProgress}%` }}
        />
      </div>

      {/* تفاصيل كل ملف */}
      <div className="space-y-3">
        {files.map((file) => {
          const config = statusConfig[file.status];
          const StatusIcon = config.icon;

          return (
            <div key={file.id} className="flex items-center gap-3">
              <StatusIcon
                size={16}
                className={`${config.color} flex-shrink-0 ${file.status === 'uploading' || file.status === 'processing' ? 'animate-spin' : ''}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700 truncate">{file.fileName}</span>
                  <span className={`text-xs ${config.color} flex-shrink-0 mr-2`}>
                    {config.label}
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      file.status === 'completed'
                        ? 'bg-green-500'
                        : file.status === 'failed'
                        ? 'bg-red-500'
                        : 'bg-primary-500'
                    }`}
                    style={{ width: `${file.progress}%` }}
                  />
                </div>
                {file.error && (
                  <p className="text-xs text-red-500 mt-1">{file.error}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UploadProgress;
