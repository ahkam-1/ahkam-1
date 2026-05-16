/**
 * MissingDocuments.tsx
 * عرض المستندات الناقصة لكل مطالبة
 * قائمة تفاعلية مع إمكانية تحديد المستندات المتوفرة
 */

import React, { useState } from 'react';
import { FileX, Upload, CheckCircle } from 'lucide-react';

export interface MissingDocumentItem {
  docType: string;        // نوع المستند
  description: string;    // الوصف
  isMandatory: boolean;   // هل إلزامي
  reason: string;         // سبب طلب المستند
  isAvailable?: boolean;  // هل المستخدم لديه المستند (للتحديد)
}

interface MissingDocumentsProps {
  documents: MissingDocumentItem[];
  isLoading?: boolean;
  onToggleAvailable?: (docType: string, available: boolean) => void;
  onUploadDocument?: (docType: string) => void;
}

/**
 * قائمة المستندات الناقصة - مع إمكانية التفاعل
 */
export const MissingDocuments: React.FC<MissingDocumentsProps> = ({
  documents,
  isLoading,
  onToggleAvailable,
  onUploadDocument,
}) => {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-14 bg-gray-100 rounded mb-2" />
        ))}
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle size={18} className="text-green-500" />
          <h4 className="text-sm font-semibold text-gray-900">المستندات</h4>
        </div>
        <p className="text-sm text-green-600 bg-green-50 rounded-lg p-4">
          جميع المستندات المطلوبة متوفرة ✅
        </p>
      </div>
    );
  }

  const mandatoryCount = documents.filter((d) => d.isMandatory).length;
  const optionalCount = documents.filter((d) => !d.isMandatory).length;

  const handleToggle = (docType: string) => {
    const newState = !checkedDocs[docType];
    setCheckedDocs((prev) => ({ ...prev, [docType]: newState }));
    onToggleAvailable?.(docType, newState);
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileX size={18} className="text-red-500" />
          <h4 className="text-sm font-semibold text-gray-900">المستندات الناقصة</h4>
        </div>
        <div className="flex gap-2">
          {mandatoryCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-600">
              {mandatoryCount} إلزامي
            </span>
          )}
          {optionalCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-50 text-yellow-600">
              {optionalCount} اختياري
            </span>
          )}
        </div>
      </div>

      {/* قائمة المستندات */}
      <div className="space-y-3">
        {documents.map((doc, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border transition-all ${
              checkedDocs[doc.docType]
                ? 'bg-green-50 border-green-200 opacity-60'
                : doc.isMandatory
                ? 'bg-red-50 border-red-200'
                : 'bg-yellow-50 border-yellow-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={checkedDocs[doc.docType] || false}
                onChange={() => handleToggle(doc.docType)}
                className="mt-1 w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
              />

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">{doc.description}</span>
                  {doc.isMandatory && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-600 font-medium">
                      إلزامي
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{doc.reason}</p>
              </div>

              {/* زر الرفع */}
              {onUploadDocument && !checkedDocs[doc.docType] && (
                <button
                  onClick={() => onUploadDocument(doc.docType)}
                  className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors flex-shrink-0"
                >
                  <Upload size={14} />
                  رفع
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissingDocuments;
