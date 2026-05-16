/**
 * StatusBadge.tsx - شارة الحالة
 * عرض حالات المطالبات والاعتراضات بألوان مختلفة
 */

import React from "react";

// ============================================
// أنواع الحالات
// ============================================

export type StatusType =
  | "pending"
  | "analyzed"
  | "appealed"
  | "resolved"
  | "rejected"
  | "submitted"
  | "draft"
  | "ready"
  | "needs_review"
  | "not_ready"
  | "info"
  | "success"
  | "warning"
  | "error";

// ============================================
// إعدادات كل حالة
// ============================================

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  pending: {
    label: "قيد الانتظار",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
  analyzed: {
    label: "تم التحليل",
    className: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300",
  },
  appealed: {
    label: "تم الاعتراض",
    className: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300",
  },
  resolved: {
    label: "تم الحل",
    className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300",
  },
  rejected: {
    label: "مرفوضة",
    className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300",
  },
  submitted: {
    label: "تم التقديم",
    className: "bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300",
  },
  draft: {
    label: "مسودة",
    className: "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300",
  },
  ready: {
    label: "جاهز",
    className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300",
  },
  needs_review: {
    label: "يحتاج مراجعة",
    className: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300",
  },
  not_ready: {
    label: "غير جاهز",
    className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300",
  },
  info: {
    label: "معلومة",
    className: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300",
  },
  success: {
    label: "نجاح",
    className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300",
  },
  warning: {
    label: "تحذير",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
  error: {
    label: "خطأ",
    className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300",
  },
};

// ============================================
// الأنواع
// ============================================

interface StatusBadgeProps {
  status: StatusType;
  label?: string; // نص مخصص
  size?: "sm" | "md" | "lg";
  className?: string;
}

// ============================================
// المكون
// ============================================

export function StatusBadge({
  status,
  label,
  size = "md",
  className = "",
}: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.info;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${sizeClasses[size]} ${config.className} ${className}`}
    >
      {label || config.label}
    </span>
  );
}
