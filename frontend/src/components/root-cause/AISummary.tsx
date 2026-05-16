/**
 * AISummary.tsx
 * ملخص الذكاء الاصطناعي - عرض مختصر لتحليل AI
 * بطاقة ملونة مع أيقونة الدماغ
 */

import React from 'react';
import { Brain, Lightbulb, Sparkles } from 'lucide-react';

export interface AISummaryData {
  summary: string;        // الملخص الرئيسي
  keyPoints: string[];    // النقاط الرئيسية
  recommendations: string[];  // التوصيات
  confidenceLevel: 'high' | 'medium' | 'low';
}

interface AISummaryProps {
  data: AISummaryData | null;
  isLoading?: boolean;
}

const confidenceConfig = {
  high: { label: 'ثقة عالية', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  medium: { label: 'ثقة متوسطة', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  low: { label: 'ثقة منخفضة', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
};

/**
 * ملخص AI - بطاقة ذكية تعرض تحليل الذكاء الاصطناعي
 */
export const AISummary: React.FC<AISummaryProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg p-6 border border-primary-100 animate-pulse" dir="rtl">
        <div className="h-6 bg-primary-200 rounded w-1/3 mb-4" />
        <div className="h-4 bg-primary-200 rounded w-full mb-3" />
        <div className="h-4 bg-primary-200 rounded w-3/4" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-100" dir="rtl">
        <div className="flex items-center gap-2 mb-2">
          <Brain size={18} className="text-gray-300" />
          <span className="text-sm font-medium text-gray-400">تحليل الذكاء الاصطناعي</span>
        </div>
        <p className="text-sm text-gray-400">سيتوفر التحليل بعد معالجة المطالبة</p>
      </div>
    );
  }

  const conf = confidenceConfig[data.confidenceLevel];

  return (
    <div
      className={`rounded-lg p-6 border ${conf.bg} ${conf.border}`}
      dir="rtl"
    >
      {/* الرأس */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className={conf.color} />
          <h4 className="text-sm font-semibold text-gray-900">ملخص تحليل أحكم AHKAM</h4>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full ${conf.bg} ${conf.color} font-medium`}>
          {conf.label}
        </span>
      </div>

      {/* الملخص */}
      <p className="text-sm text-gray-700 leading-relaxed mb-4">{data.summary}</p>

      {/* النقاط الرئيسية */}
      {data.keyPoints.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <Lightbulb size={14} className="text-yellow-500" />
            <span className="text-xs font-medium text-gray-600">النقاط الرئيسية</span>
          </div>
          <ul className="space-y-1.5">
            {data.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-primary-400 mt-1.5 flex-shrink-0">•</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* التوصيات */}
      {data.recommendations.length > 0 && (
        <div>
          <div className="flex items-center gap-1 mb-2">
            <Brain size={14} className="text-primary-500" />
            <span className="text-xs font-medium text-gray-600">توصيات أحكم</span>
          </div>
          <div className="space-y-2">
            {data.recommendations.map((rec, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-sm text-primary-700 bg-white/50 rounded-lg p-3"
              >
                <span className="text-primary-400 font-bold flex-shrink-0">{i + 1}.</span>
                {rec}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AISummary;
