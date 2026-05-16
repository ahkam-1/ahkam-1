/**
 * ExtractedCodes.tsx
 * عرض الأكواد المستخرجة (CDT/ICD/NPHIES)
 * جدول يعرض الكود، النوع، ودرجة الثقة
 */

import React from 'react';
import { Code, CheckCircle, AlertTriangle } from 'lucide-react';

export interface ExtractedCodeItem {
  code: string;           // الكود
  codeType: 'CDT' | 'ICD' | 'NPHIES';
  description?: string;   // الوصف
  confidence: number;     // درجة الثقة 0-1
  isValid?: boolean;      // هل الكود صالح
}

interface ExtractedCodesProps {
  codes: ExtractedCodeItem[];
  isLoading?: boolean;
}

const typeConfig = {
  CDT: { label: 'CDT', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  ICD: { label: 'ICD', color: 'bg-green-50 text-green-700 border-green-200' },
  NPHIES: { label: 'NPHIES', color: 'bg-purple-50 text-purple-700 border-purple-200' },
};

/**
 * جدول الأكواد المستخرجة - يعرض كل الأكواد مع درجات الثقة
 */
export const ExtractedCodes: React.FC<ExtractedCodesProps> = ({ codes, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/4 mb-4" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-10 bg-gray-100 rounded mb-2" />
        ))}
      </div>
    );
  }

  if (codes.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">الأكواد المستخرجة</h4>
        <p className="text-sm text-gray-500 text-center py-4">لم يتم استخراج أي أكواد</p>
      </div>
    );
  }

  // تجميع حسب النوع
  const grouped = codes.reduce(
    (acc, code) => {
      acc[code.codeType] = acc[code.codeType] || [];
      acc[code.codeType].push(code);
      return acc;
    },
    {} as Record<string, ExtractedCodeItem[]>
  );

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      <div className="flex items-center gap-2 mb-4">
        <Code size={18} className="text-gray-500" />
        <h4 className="text-sm font-semibold text-gray-900">
          الأكواد المستخرجة ({codes.length})
        </h4>
      </div>

      <div className="space-y-4">
        {(Object.keys(grouped) as Array<'CDT' | 'ICD' | 'NPHIES'>).map((type) => {
          const typeCodes = grouped[type];
          const config = typeConfig[type];

          return (
            <div key={type}>
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs font-medium border mb-2 ${config.color}`}
              >
                {config.label} ({typeCodes.length})
              </span>

              <div className="space-y-2">
                {typeCodes.map((code, index) => {
                  const confidencePercent = Math.round(code.confidence * 100);

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {code.isValid === false ? (
                          <AlertTriangle size={16} className="text-yellow-500 flex-shrink-0" />
                        ) : (
                          <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                        )}
                        <div>
                          <span className="font-mono text-sm font-semibold text-gray-900">
                            {code.code}
                          </span>
                          {code.description && (
                            <p className="text-xs text-gray-500 mt-0.5">{code.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* شريط الثقة المصغر */}
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${
                                confidencePercent >= 80
                                  ? 'bg-green-500'
                                  : confidencePercent >= 50
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${confidencePercent}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 w-8">{confidencePercent}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExtractedCodes;
