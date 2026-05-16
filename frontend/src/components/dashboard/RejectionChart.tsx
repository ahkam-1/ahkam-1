/**
 * RejectionChart.tsx
 * رسم بياني لأسباب الرفض في لوحة المعلومات
 * يعرض توزيع أسباب الرفض (نقص مستندات، كود خاطئ، إلخ)
 */

import React from 'react';

export interface RejectionReasonData {
  reason: string;       // سبب الرفض
  count: number;        // عدد الحالات
  percentage: number;   // النسبة المئوية
  color: string;        // اللون في الرسم
}

interface RejectionChartProps {
  data: RejectionReasonData[];
  isLoading?: boolean;
  period?: string;      // الفترة (يومي، أسبوعي، شهري)
}

/**
 * رسم بياني دائري (Pie Chart) مبسط لأسباب الرفض
 * يستخدم SVG داخليًا (بدون مكتبة خارجية في الـ Blueprint)
 */
export const RejectionChart: React.FC<RejectionChartProps> = ({
  data,
  isLoading,
  period = 'شهري',
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-6" />
        <div className="h-48 bg-gray-200 rounded" />
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.count, 0);
  let cumulativeAngle = 0;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">توزيع أسباب الرفض</h3>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {period}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* الرسم الدائري */}
        <div className="relative w-48 h-48 flex-shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {data.map((slice, index) => {
              const angle = (slice.percentage / 100) * 360;
              const startAngle = cumulativeAngle;
              cumulativeAngle += angle;
              const endAngle = cumulativeAngle;

              const x1 = 50 + 40 * Math.cos((Math.PI * startAngle) / 180);
              const y1 = 50 + 40 * Math.sin((Math.PI * startAngle) / 180);
              const x2 = 50 + 40 * Math.cos((Math.PI * endAngle) / 180);
              const y2 = 50 + 40 * Math.sin((Math.PI * endAngle) / 180);
              const largeArc = angle > 180 ? 1 : 0;

              return (
                <path
                  key={index}
                  d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                  fill={slice.color}
                  stroke="white"
                  strokeWidth="2"
                />
              );
            })}
            <circle cx="50" cy="50" r="25" fill="white" />
            <text
              x="50"
              y="47"
              textAnchor="middle"
              className="text-lg font-bold fill-gray-900"
              style={{ fontSize: '14px' }}
            >
              {total.toLocaleString('ar-SA')}
            </text>
            <text
              x="50"
              y="58"
              textAnchor="middle"
              className="fill-gray-500"
              style={{ fontSize: '8px' }}
            >
              مرفوضة
            </text>
          </svg>
        </div>

        {/* المفتاح (Legend) */}
        <div className="flex-1 space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-700">{item.reason}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-900">
                  {item.count.toLocaleString('ar-SA')}
                </span>
                <span className="text-xs text-gray-500 w-12 text-left">
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RejectionChart;
