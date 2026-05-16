/**
 * EmptyState.tsx - حالة فارغة
 * عرض رسالة عند عدم وجود بيانات
 */

import React from "react";
import { Inbox, Search } from "lucide-react";

interface EmptyStateProps {
  icon?: "inbox" | "search" | "error";
  message?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const icons = {
  inbox: Inbox,
  search: Search,
  error: Search,
};

export function EmptyState({
  icon = "inbox",
  message = "لا توجد بيانات",
  description = "لم يتم العثور على أي سجلات",
  action,
  className = "",
}: EmptyStateProps) {
  const Icon = icons[icon];

  return (
    <div
      className={`flex flex-col items-center justify-center py-12 text-center ${className}`}
    >
      <div className="mb-4 rounded-full bg-muted p-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="mb-1 text-lg font-medium text-foreground">{message}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="btn-primary text-sm"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
