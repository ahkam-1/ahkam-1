/**
 * RecentClaims.tsx
 * قائمة المطالبات المرفوضة الأخيرة في لوحة المعلومات
 * تعرض آخر 5-10 مطالبات مع حالتها
 */

import React from 'react';
import { ChevronLeft, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export interface RecentClaimItem {
  id: string;
  claimNumber: string;       // رقم المطالبة
  patientAge: number;
  patientGender: 'male' | 'female';
  totalAmount: number;
  insurerName: string;       // شركة التأمين
  status: 'pending' | 'analyzed' | 'appealed' | 'resolved';
  rejectionReason?: string;
  submissionDate: string;    // تاريخ التقديم
  timeAgo: string;           // منذ متى (منذ ساعة، منذ يوم)
}

interface RecentClaimsProps {
  claims: RecentClaimItem[];
  isLoading?: boolean;
  onViewClaim?: (claimId: string) => void;  // عند الضغط على مطالبة
  onViewAll?: () => void;                    // عند الضغط على "عرض الكل"
}

const statusConfig = {
  pending: { label: 'معلقة', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  analyzed: { label: 'محللة', icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
  appealed: { label: 'مستأنفة', icon: AlertTriangle, color: 'text-purple-600', bg: 'bg-purple-50' },
  resolved: { label: 'محلولة', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
};

/**
 * قائمة المطالبات الأخيرة - Card مع صفوف قابلة للنقر
 */
export const RecentClaims: React.FC<RecentClaimsProps> = ({
  claims,
  isLoading,
  onViewClaim,
  onViewAll,
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm animate-pulse" dir="rtl">
        <div className="h-6 bg-gray-200 rounded w-1/4 mb-6" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 bg-gray-100 rounded mb-3" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">آخر المطالبات المرفوضة</h3>
        <button
          onClick={onViewAll}
          className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors"
        >
          عرض الكل
          <ChevronLeft size={16} />
        </button>
      </div>

      <div className="space-y-3">
        {claims.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            لا توجد مطالبات مرفوضة حديثًا
          </div>
        ) : (
          claims.map((claim) => {
            const status = statusConfig[claim.status];
            const StatusIcon = status.icon;

            return (
              <div
                key={claim.id}
                onClick={() => onViewClaim?.(claim.id)}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-100"
              >
                {/* أيقونة الحالة */}
                <div className={`p-2 rounded-lg ${status.bg} flex-shrink-0`}>
                  <StatusIcon size={18} className={status.color} />
                </div>

                {/* معلومات المطالبة */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 text-sm">
                      مطالبة #{claim.claimNumber}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 truncate">
                    {claim.insurerName} · {claim.patientGender === 'male' ? 'ذكر' : 'أنثى'} ·{' '}
                    {claim.patientAge} سنة ·{' '}
                    {claim.totalAmount.toLocaleString('ar-SA')} ريال
                  </p>
                  {claim.rejectionReason && (
                    <p className="text-xs text-red-500 mt-1 truncate">
                      سبب الرفض: {claim.rejectionReason}
                    </p>
                  )}
                </div>

                {/* الوقت */}
                <span className="text-xs text-gray-400 flex-shrink-0">{claim.timeAgo}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentClaims;
