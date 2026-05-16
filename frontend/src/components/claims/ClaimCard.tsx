/**
 * ClaimCard.tsx - بطاقة مطالبة
 * عرض مختصر لمطالبة في شكل بطاقة
 */

import React from "react";
import { FileText, Calendar, AlertCircle } from "lucide-react";
import { StatusBadge } from "@components/common/StatusBadge";
import { formatCurrency, formatDate } from "@utils/format.utils";
import type { ClaimSummary } from "@types/claim.types";

interface ClaimCardProps {
  claim: ClaimSummary;
  onClick?: (claim: ClaimSummary) => void;
}

export function ClaimCard({ claim, onClick }: ClaimCardProps) {
  return (
    <div
      onClick={() => onClick?.(claim)}
      className="cursor-pointer rounded-lg border border-border bg-card p-4 shadow-card transition-all hover:shadow-card-hover hover:border-primary/30"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-mono font-medium">{claim.claimNumber}</p>
            <p className="text-sm text-muted-foreground">
              {claim.patientName}
            </p>
          </div>
        </div>
        <StatusBadge status={claim.status} size="sm" />
      </div>

      <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(claim.serviceDate)}
        </span>
        <span>{claim.providerName}</span>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <span className="font-mono text-sm">
          {formatCurrency(claim.totalAmount)}
        </span>
        {claim.rejectedAmount > 0 && (
          <span className="flex items-center gap-1 text-sm text-red-500">
            <AlertCircle className="h-3.5 w-3.5" />
            {formatCurrency(claim.rejectedAmount)}
          </span>
        )}
      </div>
    </div>
  );
}
