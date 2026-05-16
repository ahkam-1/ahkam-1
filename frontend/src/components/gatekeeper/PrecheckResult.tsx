/**
 * PrecheckResult.tsx
 * عرض نتيجة الفحص المسبق - ملخص شامل
 * يعرض: الحالة العامة، عدد الأخطاء، نسبة الجاهزية
 */

import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, BarChart3 } from 'lucide-react';

export interface PrecheckResultData {
  checkId: string;
  overallStatus: 'pass' | 'fail' | 'warning';
  isSubmittable: boolean;
  totalChecks: number;
  passedChecks: number;
  failedChecks: number;
  warningChecks: number;
  estimatedApprovalChance: number;
  checkedAt: string;
}

interface PrecheckResultProps {
  data: PrecheckResultData | null;
  isLoading?: boolean;
  onViewDetails?: (checkId: string) => void;
  onRecheck?: (checkId: string) => void;
}

const statusConfig = {
  pass: {
    label: 'جاهزة للرفع',
    icon: ShieldCheck,
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    barColor: 'bg-green-500',
  },
  warning: {
    label: 'بحاجة لمراجعة',
    icon: ShieldAlert,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    barColor: 'bg-yellow-500',
  },
  fail: {
    label: 'غير جاهزة',
    icon: ShieldX,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    barColor: 'bg-red-500',
  },
};

/**
 * بطاقة نتيجة الفحص المسبق - ملخص مرئي
 */
export const PrecheckResult: React.FC<PrecheckResultProps> = ({
  data,
  isLoading,
  onViewDetails,
  onRecheck,
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-6" />
        <div className="h-32 bg-gray-100 rounded" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-100 border-dashed" dir="rtl">
        <ShieldCheck size={40} className="mx-auto mb-3 text-gray-300" />
        <p className="text-gray-500 text-sm">أدخل بيانات المطالبة واضغط "بدء الفحص"</p>
      </div>
    );
  }

  const status = statusConfig[data.overallStatus];
  const StatusIcon = status.icon;

  return (
    <div className={`rounded-lg p-6 border-2 ${status.bg} ${status.border}`} dir="rtl">
      {/* الرأس */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 rounded-full bg-white`}>
          <StatusIcon size={28} className={status.color} />
        </div>
        <div>
          <h3 className={`text-lg font-bold ${status.color}`}>{status.label}</h3>
          <p className="text-sm text-gray-500">
            تم الفحص في {new Date(data.checkedAt).toLocaleString('ar-SA')}
          </p>
        </div>
      </div>

      {/* نسبة الموافقة المتوقعة */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700">نسبة الموافقة المتوقعة</span>
          </div>
          <span className="text-lg font-bold text-gray-900">
            {data.estimatedApprovalChance}%
          </span>
        </div>
        <div className="w-full bg-white rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${status.barColor}`}
            style={{ width: `${data.estimatedApprovalChance}%` }}
          />
        </div>
      </div>

      {/* إحصائيات الفحوصات */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-green-600">{data.passedChecks}</p>
          <p className="text-xs text-gray-500">ناجح</p>
        </div>
        <div className="bg-white rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-yellow-600">{data.warningChecks}</p>
          <p className="text-xs text-gray-500">تحذير</p>
        </div>
        <div className="bg-white rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-red-600">{data.failedChecks}</p>
          <p className="text-xs text-gray-500">فاشل</p>
        </div>
      </div>

      {/* أزرار الإجراء */}
      <div className="flex gap-2">
        <button
          onClick={() => onViewDetails?.(data.checkId)}
          className="flex-1 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          عرض التفاصيل
        </button>
        <button
          onClick={() => onRecheck?.(data.checkId)}
          className="flex-1 py-2.5 text-sm font-medium text-primary-600 bg-white border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
        >
          إعادة الفحص
        </button>
      </div>
    </div>
  );
};

export default PrecheckResult;
