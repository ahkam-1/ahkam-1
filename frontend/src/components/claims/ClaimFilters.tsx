/**
 * ClaimFilters.tsx - مرشحات المطالبات
 */
import React, { useState } from "react";
import { Filter, X } from "lucide-react";
import type { ClaimFilters as ClaimFiltersType } from "@types/claim.types";

interface ClaimFiltersProps {
  filters: ClaimFiltersType;
  onChange: (filters: ClaimFiltersType) => void;
  onReset: () => void;
}

export function ClaimFilters({ filters, onChange, onReset }: ClaimFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-lg border border-border bg-card">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium"
      >
        <span className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          عوامل التصفية
        </span>
        {isOpen ? <X className="h-4 w-4" /> : <span className="text-muted-foreground">▼</span>}
      </button>
      {isOpen && (
        <div className="border-t border-border px-4 py-3 grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-muted-foreground">البحث</label>
            <input
              type="text"
              value={filters.search || ""}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="رقم المطالبة، المريض..."
              className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">من تاريخ</label>
            <input
              type="date"
              value={filters.dateFrom || ""}
              onChange={(e) => onChange({ ...filters, dateFrom: e.target.value })}
              className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">إلى تاريخ</label>
            <input
              type="date"
              value={filters.dateTo || ""}
              onChange={(e) => onChange({ ...filters, dateTo: e.target.value })}
              className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="col-span-3 flex justify-end gap-2">
            <button onClick={onReset} className="rounded border border-border px-4 py-2 text-sm">
              إعادة تعيين
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
