/**
 * AppealLetterViewer.tsx
 * عارض خطاب الاعتراض - يعرض النص الكامل مع إمكانية التعديل
 * يدعم: عرض، نسخ، طباعة، تصدير PDF
 */

import React, { useState } from 'react';
import { FileText, Copy, Printer, Download, Edit3, Save, X } from 'lucide-react';

export interface AppealLetterData {
  appealId: string;
  claimId: string;
  letterText: string;         // نص الخطاب الكامل
  templateUsed: string;       // القالب المستخدم
  generatedAt: string;
  generatedBy: string;
  status: 'draft' | 'generated' | 'submitted';
  insurerName: string;
  clinicName: string;
}

interface AppealLetterViewerProps {
  data: AppealLetterData | null;
  isLoading?: boolean;
  onSave?: (appealId: string, newText: string) => void;
  onSubmit?: (appealId: string) => void;
  onCopy?: () => void;
  onPrint?: () => void;
  onDownload?: () => void;
}

/**
 * عارض خطاب الاعتراض - مع خيارات التعديل والتصدير
 */
export const AppealLetterViewer: React.FC<AppealLetterViewerProps> = ({
  data,
  isLoading,
  onSave,
  onSubmit,
  onCopy,
  onPrint,
  onDownload,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState('');

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-4 bg-gray-200 rounded w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="text-center py-8 text-gray-500">
          <FileText size={32} className="mx-auto mb-3 text-gray-300" />
          <p>لم يتم توليد خطاب الاعتراض بعد</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    onSave?.(data.appealId, editedText);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    setEditedText(data.letterText);
    setIsEditing(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100" dir="rtl">
      {/* شريط الأدوات */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">خطاب الاعتراض</h3>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              data.status === 'submitted'
                ? 'bg-green-50 text-green-600'
                : data.status === 'draft'
                ? 'bg-yellow-50 text-yellow-600'
                : 'bg-blue-50 text-blue-600'
            }`}
          >
            {data.status === 'submitted' ? 'مُقدَّم' : data.status === 'draft' ? 'مسودة' : 'مولَّد'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
              >
                <Save size={16} />
                حفظ
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X size={16} />
                إلغاء
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleStartEdit}
                className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 px-3 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
              >
                <Edit3 size={16} />
                تعديل
              </button>
              <button
                onClick={onCopy}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Copy size={16} />
                نسخ
              </button>
              <button
                onClick={onPrint}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Printer size={16} />
                طباعة
              </button>
              <button
                onClick={onDownload}
                className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 px-3 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
              >
                <Download size={16} />
                PDF
              </button>
            </>
          )}
        </div>
      </div>

      {/* معلومات الخطاب */}
      <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 flex gap-6 text-xs text-gray-500">
        <span>القالب: {data.templateUsed}</span>
        <span>شركة التأمين: {data.insurerName}</span>
        <span>العيادة: {data.clinicName}</span>
        <span>تاريخ التوليد: {new Date(data.generatedAt).toLocaleDateString('ar-SA')}</span>
      </div>

      {/* محتوى الخطاب */}
      <div className="p-6">
        {isEditing ? (
          <textarea
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="w-full h-96 p-4 border border-gray-200 rounded-lg text-gray-700 leading-relaxed resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
            dir="rtl"
          />
        ) : (
          <div
            className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap"
            dir="rtl"
          >
            {data.letterText}
          </div>
        )}
      </div>

      {/* زر التقديم */}
      {data.status !== 'submitted' && !isEditing && (
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={() => onSubmit?.(data.appealId)}
            className="w-full py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            تقديم الاعتراض لشركة التأمين
          </button>
        </div>
      )}
    </div>
  );
};

export default AppealLetterViewer;
