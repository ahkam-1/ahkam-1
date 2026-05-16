/**
 * ReadinessIndicator.tsx
 * مؤشر جاهزية المطالبة للرفع
 * دائرة ملونة مع نسبة مئوية
 */

import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export interface ReadinessData {
  isReady: boolean;
  readinessPercent: number;     // 0-100
  readinessLevel: 'ready' | 'needs_review' | 'not_ready';
  missingItems: string[];       // العناصر الناقصة
  checkedItems: string[];       // العناصر المحققة
}

interface ReadinessIndicatorProps {
  data: ReadinessData | null;
  isLoading?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const levelConfig = {
  ready: { label: 'جاهزة', color: 'text-green-600', bg: 'bg-green-500', lightBg: 'bg-green-50' },
  needs_review: { label: 'بحاجة مراجعة', color: 'text-yellow-600', bg: 'bg-yellow-500', lightBg: 'bg-yellow-50' },
  not_ready: { label: 'غير جاهزة', color: 'text-red-600', bg: 'bg-red-500', lightBg: 'bg-red-50' },
};

const sizeConfig = {
  sm: { wrapper: 'w-24 h-24', text: 'text-lg', stroke: 3 },
  md: { wrapper: 'w-36 h-36', text: 'text-2xl', stroke: 4 },
  lg: { wrapper: 'w-48 h-48', text: 'text-3xl', stroke: 5 },
};

/**
 * مؤشر جاهزية دائري - يعرض نسبة الجاهزية
 */
export const ReadinessIndicator: React.FC<ReadinessIndicatorProps> = ({
  data,
  isLoading,
  size = 'md',
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center animate-pulse">
        <div className={`${sizeConfig[size].wrapper} bg-gray-100 rounded-full`} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex justify-center">
        <div className={`${sizeConfig[size].wrapper} bg-gray-50 rounded-full flex items-center justify-center border-2 border-dashed border-gray-200`}>
          <span className="text-sm text-gray-400">--</span>
        </div>
      </div>
    );
  }

  const config = levelConfig[data.readinessLevel];
  const sizeCfg = sizeConfig[size];
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (data.readinessPercent / 100) * circumference;

  return (
    <div className="flex flex-col items-center" dir="rtl">
      {/* الدائرة */}
      <div className={`relative ${sizeCfg.wrapper}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {/* الخلفية */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={sizeCfg.stroke}
          />
          {/* التقدم */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={sizeCfg.stroke}
            strokeLinecap="round"
            className={config.color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>

        {/* النص في المنتصف */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${sizeCfg.text} font-bold ${config.color}`}>
            {data.readinessPercent}%
          </span>
          <span className="text-xs text-gray-500">{config.label}</span>
        </div>
      </div>

      {/* العناصر المحققة / الناقصة */}
      <div className="mt-4 flex gap-4 text-xs">
        <div className="flex items-center gap-1">
          <CheckCircle size={14} className="text-green-500" />
          <span className="text-gray-600">{data.checkedItems.length} تم</span>
        </div>
        {data.missingItems.length > 0 && (
          <div className="flex items-center gap-1">
            <XCircle size={14} className="text-red-500" />
            <span className="text-gray-600">{data.missingItems.length} ناقص</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadinessIndicator;
