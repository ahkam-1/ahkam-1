/**
 * ClaimsList.tsx - قائمة المطالبات
 * عرض المطالبات المرفوضة مع التصفية والترتيب
 */

import React from "react";
import { DataTable } from "@components/common/DataTable";
import { StatusBadge } from "@components/common/StatusBadge";
import { formatCurrency, formatDate, toArabicNumbers } from "@utils/format.utils";
import type { Column } from "@components/common/DataTable";
import type { ClaimSummary } from "@types/claim.types";

interface ClaimsListProps {
  claims: ClaimSummary[];
  isLoading?: boolean;
  onClaimClick?: (claim: ClaimSummary) => void;
}

const columns: Column<ClaimSummary>[] = [
  {
    key: "claimNumber",
    title: "رقم المطالبة",
    sortable: true,
    render: (row) => (
      <span className="font-mono font-medium">{row.claimNumber}</span>
    ),
  },
  {
    key: "patientName",
    title: "المريض",
    sortable: true,
  },
  {
    key: "payerName",
    title: "شركة التأمين",
    sortable: true,
  },
  {
    key: "status",
    title: "الحالة",
    render: (row) => <StatusBadge status={row.status} size="sm" />,
  },
  {
    key: "totalAmount",
    title: "المبلغ",
    sortable: true,
    render: (row) => (
      <span className="font-mono">{formatCurrency(row.totalAmount)}</span>
    ),
  },
  {
    key: "rejectedAmount",
    title: "المبلغ المرفوض",
    sortable: true,
    render: (row) => (
      <span className="font-mono text-red-500">
        {formatCurrency(row.rejectedAmount)}
      </span>
    ),
  },
  {
    key: "serviceDate",
    title: "تاريخ الخدمة",
    sortable: true,
    render: (row) => <span>{formatDate(row.serviceDate)}</span>,
  },
  {
    key: "hasAppeal",
    title: "الاعتراض",
    render: (row) =>
      row.hasAppeal ? (
        <span className="text-green-500 text-xs">✓ موجود</span>
      ) : (
        <span className="text-muted-foreground text-xs">—</span>
      ),
  },
];

export function ClaimsList({ claims, isLoading, onClaimClick }: ClaimsListProps) {
  return (
    <div className="rounded-lg border border-border bg-card shadow-card">
      <DataTable
        columns={columns}
        data={claims}
        keyExtractor={(row) => row.id}
        isLoading={isLoading}
        onRowClick={onClaimClick}
        emptyMessage="لا توجد مطالبات مرفوضة"
        emptyDescription="لم يتم العثور على أي مطالبات مرفوضة حاليًا"
      />
    </div>
  );
}
