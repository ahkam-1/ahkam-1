/**
 * RootCausePanel.tsx
 * لوحة تحليل السبب الجذري (Root Cause Analysis)
 * تعرض: الفئة، الوصف التفصيلي، درجة الثقة، وتحليل AI
 */

import React from 'react';
import { AlertCircle, Brain, BarChart3 } from 'lucide-react';

export interface RootCausePanelData {
  claimId: string;
  rootCauseCategory: string;      // فئة السبب الجذري
  rootCauseCategoryLabel: string; // التسمية العربية
  rootCauseDetail: string;        // الوصف التفصيلي
  confidenceScore: number;        // درجة الثقة (0-1)
  aiAnalysis: string;             // تحليل الذكاء الاصطناعي
  analyzedAt: string;             // تاريخ التحليل
}

interface RootCausePanelProps {
  data: RootCausePanelData | null;
  isLoading?: boolean;
  onReanalyze?: (claimId: string) => void;  // إعادة التحليل
}

const categoryColors: Record<string, string> = {
  missing_document: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  wrong_code: 'bg-red-50 text-red-700 border-red-200',
  coverage_issue: 'bg-orange-50 text-orange-700 border-orange-200',
  duplicate: 'bg-purple-50 text-purple-700 border-purple-200',
  eligibility_expired: 'bg-gray-50 text-gray-700 border-gray-200',
  policy_limit: 'bg-blue-50 text-blue-700 border-blue-200',
  other: 'bg-gray-50 text-gray-600 border-gray-200',
};

/**
 * لوحة Root Cause - عرض شامل لتحليل سبب الرفض
 */
export const RootCausePanel: React.FC<RootCausePanelProps> = ({
  data,
  isLoading,
  onReanalyze,
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
        <div className="h-4 bg-gray-200 rounded w-full mb-3" />
        <div className="h-4 bg-gray-200 rounded w-3/4" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
        <div className="text-center py-8 text-gray-500">
          <AlertCircle size={32} className="mx-auto mb-3 text-gray-300" />
          <p>لم يتم تحليل سبب الرفض بعد</p>
          {onReanalyze && (
            <button
              onClick={() => onReanalyze('')}
              className="mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              بدء التحليل
            </button>
          )}
        </div>
      </div>
    );
  }

  const confidencePercent = Math.round(data.confidenceScore * 100);
  const categoryClass = categoryColors[data.rootCauseCategory] || categoryColors.other;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">تحليل السبب الجذري</h3>
          <p className="text-sm text-gray-500 mt-1">
            تم التحليل في {new Date(data.analyzedAt).toLocaleDateString('ar-SA')}
          </p>
        </div>
        {onReanalyze && (
          <button
            onClick={() => onReanalyze(data.claimId)}
            className="text-sm text-primary-600 hover:text-primary-700 px-3 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
          >
            إعادة التحليل
          </button>
        )}
      </div>

      {/* فئة السبب */}
      <div className="mb-6">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${categoryClass}`}
        >
          <AlertCircle size={16} />
          {data.rootCauseCategoryLabel}
        </span>
      </div>

      {/* الوصف التفصيلي */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">الوصف التفصيلي</h4>
        <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 rounded-lg p-4">
          {data.rootCauseDetail}
        </p>
      </div>

      {/* درجة الثقة */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700">درجة ثقة التحليل</span>
          </div>
          <span className="text-sm font-bold text-gray-900">{confidencePercent}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full transition-all ${
              confidencePercent >= 80
                ? 'bg-green-500'
                : confidencePercent >= 50
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* تحليل AI */}
      {data.aiAnalysis && (
        <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg p-4 border border-primary-100">
          <div className="flex items-center gap-2 mb-3">
            <Brain size={18} className="text-primary-600" />
            <h4 className="text-sm font-semibold text-primary-800">تحليل الذكاء الاصطناعي</h4>
          </div>
          <p className="text-sm text-primary-700 leading-relaxed">{data.aiAnalysis}</p>
        </div>
      )}
    </div>
  );
};

export default RootCausePanel;
