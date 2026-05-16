/**
 * ClaimDetail.tsx - تفاصيل المطالبة
 * عرض تفاصيل كاملة لمطالبة مرفوضة
 */
import React from "react";
import { StatusBadge } from "@components/common/StatusBadge";
import { formatCurrency, formatDate } from "@utils/format.utils";
import type { Claim } from "@types/claim.types";

interface ClaimDetailProps {
  claim: Claim;
}

export function ClaimDetail({ claim }: ClaimDetailProps) {
  return (
    <div className="space-y-6">
      {/* الرأس */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-mono">{claim.claimNumber}</h2>
          <p className="text-sm text-muted-foreground">
            {claim.provider.nameAr} — {claim.payer.nameAr}
          </p>
        </div>
        <StatusBadge status={claim.status} />
      </div>

      {/* معلومات المريض */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-semibold">معلومات المريض</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">الاسم</p>
            <p className="font-medium">{claim.patient.name}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">رقم الهوية</p>
            <p className="font-mono">{claim.patient.idNumber}</p>
          </div>
        </div>
      </div>

      {/* المبالغ */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-semibold">المبالغ</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">المبلغ الإجمالي</p>
            <p className="font-mono font-medium">{formatCurrency(claim.totalAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">المبلغ المدفوع</p>
            <p className="font-mono">{formatCurrency(claim.paidAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">المبلغ المرفوض</p>
            <p className="font-mono text-red-500">{formatCurrency(claim.rejectedAmount)}</p>
          </div>
        </div>
      </div>

      {/* التواريخ */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-semibold">التواريخ</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">تاريخ الخدمة</p>
            <p>{formatDate(claim.serviceDate)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">تاريخ التقديم</p>
            <p>{formatDate(claim.submissionDate)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">تاريخ الرفض</p>
            <p>{claim.rejectionDate ? formatDate(claim.rejectionDate) : "—"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
