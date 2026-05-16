/**
 * ErrorList.tsx
 * قائمة الأخطاء المكتشفة في الفحص المسبق
 * مصنفة حسب الخطورة (Critical, Major, Minor)
 */

import React from 'react';
import { AlertOctagon, AlertTriangle, Info, ChevronLeft } from 'lucide-react';

export interface PrecheckErrorItem {
  code: string;           // كود الخطأ
  field: string;          // الحقل المتعلق
  message: string;        // رسالة الخطأ
  severity: 'critical' | 'major' | 'minor';
  fixSuggestion: string;  // اقتراح الإصلاح
}

interface ErrorListProps {
  errors: PrecheckErrorItem[];
  isLoading?: boolean;
  onFix?: (errorCode: string) => void;
}

const severityConfig = {
  critical: {
    label: 'حرج',
    icon: AlertOctagon,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
  },
  major: {
    label: 'مهم',
    icon: AlertTriangle,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-700',
  },
  minor: {
    label: 'بسيط',
    icon: Info,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
  },
};

/**
 * قائمة أخطاء الفحص المسبق - مصنفة حسب الخطورة
 */
export const ErrorList: React.FC<ErrorListProps> = ({ errors, isLoading, onFix }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 bg-gray-100 rounded mb-2" />
        ))}
      </div>
    );
  }

  if (errors.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="flex items-center gap-2 mb-3">
          <AlertOctagon size={18} className="text-green-500" />
          <h4 className="text-sm font-semibold text-gray-900">الأخطاء</h4>
        </div>
        <p className="text-sm text-green-600 bg-green-50 rounded-lg p-4">
          لا توجد أخطاء ✅ المطالبة نظيفة!
        </p>
      </div>
    );
  }

  // تجميع حسب الخطورة
  const grouped = errors.reduce(
    (acc, error) => {
      acc[error.severity] = acc[error.severity] || [];
      acc[error.severity].push(error);
      return acc;
    },
    {} as Record<string, PrecheckErrorItem[]>
  );

  const severityOrder: Array<'critical' | 'major' | 'minor'> = ['critical', 'major', 'minor'];

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertOctagon size={18} className="text-red-500" />
          <h4 className="text-sm font-semibold text-gray-900">
            الأخطاء ({errors.length})
          </h4>
        </div>
        <div className="flex gap-2">
          {severityOrder.map(
            (sev) =>
              grouped[sev] && (
                <span
                  key={sev}
                  className={`text-xs px-2 py-0.5 rounded-full ${severityConfig[sev].badge}`}
                >
                  {grouped[sev].length} {severityConfig[sev].label}
                </span>
              )
          )}
        </div>
      </div>

      {/* الأخطاء مصنفة */}
      <div className="space-y-4">
        {severityOrder.map((sev) => {
          const sevErrors = grouped[sev];
          if (!sevErrors) return null;

          const config = severityConfig[sev];
          const SevIcon = config.icon;

          return (
            <div key={sev}>
              <div className={`flex items-center gap-2 mb-2 ${config.color}`}>
                <SevIcon size={14} />
                <span className="text-xs font-semibold">{config.label}</span>
              </div>

              <div className="space-y-2">
                {sevErrors.map((error, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${config.bg} ${config.border}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-gray-500">{error.code}</span>
                          <span className="text-xs text-gray-400">|</span>
                          <span className="text-xs text-gray-500">{error.field}</span>
                        </div>
                        <p className={`text-sm font-medium ${config.color} mb-2`}>
                          {error.message}
                        </p>
                        <div className="bg-white/60 rounded p-2">
                          <p className="text-xs text-gray-600">
                            <span className="font-medium">الإصلاح: </span>
                            {error.fixSuggestion}
                          </p>
                        </div>
                      </div>

                      {onFix && (
                        <button
                          onClick={() => onFix(error.code)}
                          className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-white/80 transition-colors flex-shrink-0 mr-2"
                        >
                          إصلاح
                          <ChevronLeft size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ErrorList;
