/**
 * DataTable.tsx - جدول بيانات قابل لإعادة الاستخدام
 * يدعم: الترتيب، التصفية، التصفح، وتحديد الصفوف
 */

import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { LoadingSpinner } from "./LoadingSpinner";
import { EmptyState } from "./EmptyState";
import type { SortConfig } from "@types/api.types";

// ============================================
// الأنواع
// ============================================

export interface Column<T> {
  key: string;
  title: string;
  width?: string;
  sortable?: boolean;
  align?: "right" | "left" | "center";
  render?: (row: T, index: number) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  isLoading?: boolean;
  sort?: SortConfig;
  onSort?: (field: string) => void;
  selectedRows?: string[];
  onSelectRow?: (id: string) => void;
  onSelectAll?: () => void;
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
  emptyDescription?: string;
  className?: string;
}

// ============================================
// المكون
// ============================================

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  sort,
  onSort,
  selectedRows = [],
  onSelectRow,
  onSelectAll,
  onRowClick,
  emptyMessage = "لا توجد بيانات",
  emptyDescription = "لم يتم العثور على أي سجلات",
  className = "",
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        message={emptyMessage}
        description={emptyDescription}
      />
    );
  }

  const allSelected = data.length > 0 && data.every((row) =>
    selectedRows.includes(keyExtractor(row))
  );

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-right">
        {/* رأس الجدول */}
        <thead>
          <tr className="border-b border-border bg-muted/50">
            {/* خانة تحديد الكل */}
            {onSelectRow && (
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onSelectAll}
                  className="rounded border-border"
                />
              </th>
            )}

            {/* الأعمدة */}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-sm font-medium text-muted-foreground whitespace-nowrap ${
                  col.sortable ? "cursor-pointer select-none" : ""
                }`}
                style={{ width: col.width }}
                onClick={() => col.sortable && onSort?.(col.key)}
              >
                <div className="flex items-center gap-1 justify-end">
                  <span>{col.title}</span>
                  {col.sortable && sort?.field === col.key && (
                    sort.direction === "asc" ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* جسم الجدول */}
        <tbody>
          {data.map((row, index) => {
            const rowId = keyExtractor(row);
            const isSelected = selectedRows.includes(rowId);

            return (
              <tr
                key={rowId}
                className={`border-b border-border transition-colors ${
                  isSelected ? "bg-primary/5" : "hover:bg-muted/50"
                } ${onRowClick ? "cursor-pointer" : ""}`}
                onClick={() => onRowClick?.(row)}
              >
                {/* خانة التحديد */}
                {onSelectRow && (
                  <td
                    className="px-4 py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelectRow(rowId)}
                      className="rounded border-border"
                    />
                  </td>
                )}

                {/* خلايا البيانات */}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3 text-sm ${
                      col.align === "center"
                        ? "text-center"
                        : col.align === "left"
                        ? "text-left"
                        : "text-right"
                    }`}
                  >
                    {col.render
                      ? col.render(row, index)
                      : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
