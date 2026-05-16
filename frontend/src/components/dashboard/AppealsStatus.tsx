/**
 * AppealsStatus.tsx
 * حالة الاعتراضات في لوحة المعلومات
 * يعرض: اعتراضات هذا الشهر، نسبة النجاح، متوسط وقت الاستجابة
 */

import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface AppealsStatusData {
  totalThisMonth: number;           // إجمالي الاعتراضات هذا الشهر
  successfulThisMonth: number;      // الناجحة
  failedThisMonth: number;          // الفاشلة
  pendingThisMonth: number;         // قيد الانتظار
  successRate: number;              // نسبة النجاح
  successRateChange: number;        // تغيير النسبة عن الشهر الماضي
  avgResponseDays: number;          // متوسط أيام الاستجابة
  avgResponseDaysChange: number;    // تغيير متوسط الأيام
}

interface AppealsStatusProps {
  data: AppealsStatusData;
  isLoading?: boolean;
}

/**
 * بطاقة حالة الاعتراضات - ملخص شامل
 */
export const AppealsStatus: React.FC<AppealsStatusProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-6" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 rounded" />
          ))}
        </div>
      </div>
    );
  }

  const successRatePositive = data.successRateChange >= 0;
  const responseTimePositive = data.avgResponseDaysChange <= 0; // انخفاض الأيام = إيجابي

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">حالة الاعتراضات</h3>

      <div className="grid grid-cols-2 gap-4">
        {/* إجمالي الاعتراضات */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">إجمالي الاعتراضات</p>
          <p className="text-xl font-bold text-gray-900">
            {data.totalThisMonth.toLocaleString('ar-SA')}
          </p>
          <div className="flex gap-2 mt-2 text-xs">
            <span className="text-green-600">{data.successfulThisMonth} ناجحة</span>
            <span className="text-gray-300">|</span>
            <span className="text-yellow-600">{data.pendingThisMonth} معلقة</span>
            <span className="text-gray-300">|</span>
            <span className="text-red-500">{data.failedThisMonth} فاشلة</span>
          </div>
        </div>

        {/* نسبة النجاح */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">نسبة النجاح</p>
          <p className="text-xl font-bold text-gray-900">
            {data.successRate}%
          </p>
          <div className={`flex items-center gap-1 mt-2 text-xs ${successRatePositive ? 'text-green-600' : 'text-red-500'}`}>
            {successRatePositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>
              {successRatePositive ? '+' : ''}{data.successRateChange}% عن الشهر الماضي
            </span>
          </div>
        </div>

        {/* متوسط وقت الاستجابة */}
        <div className="bg-gray-50 rounded-lg p-4 col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">متوسط وقت استجابة التأمين</p>
              <p className="text-xl font-bold text-gray-900">
                {data.avgResponseDays.toLocaleString('ar-SA')} يوم
              </p>
            </div>
            <div className={`flex items-center gap-1 text-sm ${responseTimePositive ? 'text-green-600' : 'text-red-500'}`}>
              {responseTimePositive ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
              <span>
                {responseTimePositive ? 'أسرع' : 'أبطأ'} بـ{' '}
                {Math.abs(data.avgResponseDaysChange).toLocaleString('ar-SA')} يوم
              </span>
            </div>
          </div>

          {/* شريط التقدم */}
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(data.successRate, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppealsStatus;
