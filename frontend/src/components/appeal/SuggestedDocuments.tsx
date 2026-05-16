/**
 * SuggestedDocuments.tsx
 * المستندات المقترحة لإرفاقها مع خطاب الاعتراض
 * قائمة تحقق مع شرح كل مستند
 */

import React, { useState } from 'react';
import { Paperclip, CheckCircle, Circle, FileText, AlertCircle } from 'lucide-react';

export interface SuggestedDocItem {
  docType: string;        // نوع المستند
  description: string;    // الوصف
  isMandatory: boolean;   // هل إلزامي
  reason: string;         // سبب الإرفاق
  note?: string;          // ملاحظة إضافية
}

interface SuggestedDocumentsProps {
  documents: SuggestedDocItem[];
  isLoading?: boolean;
  onToggleAttach?: (docType: string, attached: boolean) => void;
  attachedDocs?: string[];  // المستندات المرفقة حاليًا
}

/**
 * قائمة المستندات المقترحة - Checklist تفاعلية
 */
export const SuggestedDocuments: React.FC<SuggestedDocumentsProps> = ({
  documents,
  isLoading,
  onToggleAttach,
  attachedDocs = [],
}) => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-5 bg-gray-200 rounded w-1/3 mb-4" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-14 bg-gray-100 rounded mb-2" />
        ))}
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="flex items-center gap-2 mb-3">
          <Paperclip size={18} className="text-gray-400" />
          <h4 className="text-sm font-semibold text-gray-900">المستندات المقترحة</h4>
        </div>
        <p className="text-sm text-gray-500 text-center py-4">لا توجد مستندات مقترحة</p>
      </div>
    );
  }

  const handleToggle = (docType: string) => {
    const newVal = !checked[docType];
    setChecked((prev) => ({ ...prev, [docType]: newVal }));
    onToggleAttach?.(docType, newVal);
  };

  const attachedCount = Object.values(checked).filter(Boolean).length;
  const mandatoryCount = documents.filter((d) => d.isMandatory).length;
  const mandatoryAttached = documents.filter((d) => d.isMandatory && checked[d.docType]).length;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس مع مؤشر التقدم */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Paperclip size={18} className="text-primary-500" />
          <h4 className="text-sm font-semibold text-gray-900">المستندات المقترحة</h4>
        </div>
        <span className="text-xs text-gray-500">
          {attachedCount} من {documents.length} مرفق
          {mandatoryCount > 0 && (
            <span className="mr-2">
              ({mandatoryAttached} من {mandatoryCount} إلزامي)
            </span>
          )}
        </span>
      </div>

      {/* شريط التقدم */}
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-5">
        <div
          className="bg-primary-500 h-1.5 rounded-full transition-all"
          style={{ width: `${documents.length > 0 ? (attachedCount / documents.length) * 100 : 0}%` }}
        />
      </div>

      {/* قائمة المستندات */}
      <div className="space-y-3">
        {documents.map((doc, index) => {
          const isChecked = checked[doc.docType] || attachedDocs.includes(doc.docType);

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all ${
                isChecked
                  ? 'bg-green-50 border-green-200'
                  : doc.isMandatory
                  ? 'bg-red-50 border-red-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <button
                onClick={() => handleToggle(doc.docType)}
                className="w-full flex items-start gap-3 text-right"
              >
                {isChecked ? (
                  <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle
                    size={20}
                    className={doc.isMandatory ? 'text-red-400' : 'text-gray-300'}
                    style={{ minWidth: 20 }}
                  />
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">
                      {doc.description}
                    </span>
                    {doc.isMandatory && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-600 font-medium">
                        إلزامي
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500">{doc.reason}</p>

                  {doc.note && (
                    <div className="flex items-center gap-1 mt-2 text-xs text-yellow-600">
                      <AlertCircle size={12} />
                      {doc.note}
                    </div>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SuggestedDocuments;
