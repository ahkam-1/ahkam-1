/**
 * WarningList.tsx
 * قائمة التحذيرات في الفحص المسبق
 * أقل خطورة من الأخطاء لكن تستحق الانتباه
 */

import React from 'react';
import { AlertTriangle, ChevronLeft } from 'lucide-react';

export interface PrecheckWarningItem {
  code: string;           // كود التحذير
  field: string;          // الحقل المتعلق
  message: string;        // رسالة التحذير
  suggestion: string;     // الاقتراح
}

interface WarningListProps {
  warnings: PrecheckWarningItem[];
  isLoading?: boolean;
  onApplySuggestion?: (warningCode: string) => void;
}

/**
 * قائمة تحذيرات الفحص المسبق
 */
export const WarningList: React.FC<WarningListProps> = ({
  warnings,
  isLoading,
  onApplySuggestion,
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4" />
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded mb-2" />
        ))}
      </div>
    );
  }

  if (warnings.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={18} className="text-green-500" />
          <h4 className="text-sm font-semibold text-gray-900">التحذيرات</h4>
        </div>
        <p className="text-sm text-green-600 bg-green-50 rounded-lg p-4">
          لا توجد تحذيرات ✅
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle size={18} className="text-yellow-500" />
        <h4 className="text-sm font-semibold text-gray-900">
          التحذيرات ({warnings.length})
        </h4>
      </div>

      {/* قائمة التحذيرات */}
      <div className="space-y-3">
        {warnings.map((warning, index) => (
          <div
            key={index}
            className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-gray-500">{warning.code}</span>
                  <span className="text-xs text-gray-400">|</span>
                  <span className="text-xs text-gray-500">{warning.field}</span>
                </div>
                <p className="text-sm text-yellow-700 font-medium mb-2">
                  {warning.message}
                </p>
                <div className="bg-white/60 rounded p-2">
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">اقتراح: </span>
                    {warning.suggestion}
                  </p>
                </div>
              </div>

              {onApplySuggestion && (
                <button
                  onClick={() => onApplySuggestion(warning.code)}
                  className="flex items-center gap-1 text-xs text-yellow-700 hover:text-yellow-800 px-2 py-1 rounded hover:bg-white/80 transition-colors flex-shrink-0 mr-2"
                >
                  تطبيق
                  <ChevronLeft size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WarningList;
