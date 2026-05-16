/**
 * StatsCards.tsx
 * بطاقات الإحصائيات الرئيسية في لوحة المعلومات
 * تعرض: إجمالي المطالبات، المرفوضات، قيد الاعتراض، المحلولة
 */

import React from 'react';
import { FileText, AlertTriangle, MessageSquare, CheckCircle } from 'lucide-react';

export interface StatCardData {
  label: string;        // عنوان البطاقة
  value: number;        // القيمة
  change: number;       // نسبة التغيير (+/-)
  icon: 'claims' | 'rejected' | 'appeals' | 'resolved';
  color: string;        // لون البطاقة
}

interface StatsCardsProps {
  stats: StatCardData[];
  isLoading?: boolean;
}

const iconMap = {
  claims: FileText,
  rejected: AlertTriangle,
  appeals: MessageSquare,
  resolved: CheckCircle,
};

/**
 * بطاقات الإحصائيات - Grid من 4 بطاقات
 * كل بطاقة: أيقونة + قيمة + عنوان + نسبة التغيير
 */
export const StatsCards: React.FC<StatsCardsProps> = ({ stats, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg p-6 shadow-sm animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
            <div className="h-8 bg-gray-200 rounded w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">
      {stats.map((stat, index) => {
        const Icon = iconMap[stat.icon];
        const isPositive = stat.change >= 0;

        return (
          <div
            key={index}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {stat.value.toLocaleString('ar-SA')}
                </p>
                <p
                  className={`text-sm mt-1 font-medium ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isPositive ? '↑' : '↓'} {Math.abs(stat.change)}%
                  <span className="text-gray-400 mr-1">عن الشهر الماضي</span>
                </p>
              </div>
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <Icon size={24} style={{ color: stat.color }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
