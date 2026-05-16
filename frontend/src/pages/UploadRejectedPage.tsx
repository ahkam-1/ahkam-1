/**
 * UploadRejectedPage.tsx
 * صفحة رفع المطالبات المرفوضة
 * تحتوي: منطقة رفع، شريط تقدم، معاينة الملفات
 */

import React, { useState, useCallback } from 'react';
import { UploadZone, UploadFile } from '../components/upload/UploadZone';
import { UploadProgress, UploadFileProgress } from '../components/upload/UploadProgress';
import { FileText, ArrowLeft } from 'lucide-react';

export const UploadRejectedPage: React.FC = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadFileProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [insurerId, setInsurerId] = useState('');
  const [batchName, setBatchName] = useState('');

  const insurers = [
    { id: '1', name: 'بوبا' },
    { id: '2', name: 'ت机器اجات' },
    { id: '3', name: 'أكسا' },
    { id: '4', name: 'أحكم للتأمين' },
    { id: '5', name: 'ولاء' },
  ];

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    const uploadFiles: UploadFile[] = newFiles.map((file) => ({
      file,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }));
    setFiles((prev) => [...prev, ...uploadFiles]);
  }, []);

  const handleFileRemoved = useCallback((fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  }, []);

  const handleStartUpload = () => {
    // TODO: ربط بـ claims.service
    setIsUploading(true);
    setUploadProgress(
      files.map((f) => ({
        id: f.id,
        fileName: f.file.name,
        fileSize: f.file.size,
        status: 'pending',
        progress: 0,
      }))
    );
  };

  const allFilesReady = files.length > 0 && insurerId && !isUploading;

  return (
    <div className="max-w-3xl mx-auto" dir="rtl">
      {/* العنوان */}
      <div className="mb-6">
        <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-4">
          <ArrowLeft size={16} />
          عودة
        </button>
        <h1 className="text-2xl font-bold text-gray-900">رفع المطالبات المرفوضة</h1>
        <p className="text-sm text-gray-500 mt-1">
          ارفع ملفات المطالبات المرفوضة (PDF, Excel, صور) لتحليلها
        </p>
      </div>

      <div className="space-y-6">
        {/* إعدادات الرفع */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">إعدادات الرفع</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                شركة التأمين <span className="text-red-500">*</span>
              </label>
              <select
                value={insurerId}
                onChange={(e) => setInsurerId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">اختر شركة التأمين</option>
                {insurers.map((ins) => (
                  <option key={ins.id} value={ins.id}>{ins.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                اسم الدفعة (اختياري)
              </label>
              <input
                type="text"
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                placeholder="مثال: مرفوضات يناير ٢٠٢٤"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* منطقة الرفع */}
        <UploadZone
          files={files}
          onFilesAdded={handleFilesAdded}
          onFileRemoved={handleFileRemoved}
          isUploading={isUploading}
        />

        {/* شريط التقدم */}
        {uploadProgress.length > 0 && <UploadProgress files={uploadProgress} />}

        {/* زر الرفع */}
        {files.length > 0 && (
          <div className="flex gap-3">
            <button
              onClick={handleStartUpload}
              disabled={!allFilesReady}
              className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FileText size={18} />
              رفع وتحليل {files.length} ملف
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadRejectedPage;
