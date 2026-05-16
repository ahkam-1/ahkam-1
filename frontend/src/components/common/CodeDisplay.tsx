/**
 * CodeDisplay.tsx - عرض الأكواد الطبية
 * عرض أكواد ICD-10, CPT, HCPCS مع وصفها
 */

import React, { useState } from "react";
import { Copy, Check, AlertTriangle } from "lucide-react";
import type { DiagnosisCode, ProcedureCode, ExtractedCode } from "@types/claim.types";

// ============================================
// الأنواع
// ============================================

interface CodeDisplayProps {
  code: string;
  description?: string;
  descriptionAr?: string;
  system?: "ICD-10" | "CPT" | "HCPCS" | "DRG";
  confidence?: number;
  validated?: boolean;
  suggestedCorrections?: Array<{ code: string; reason: string }>;
  onCopy?: () => void;
  className?: string;
}

interface CodeListProps {
  type: "diagnosis" | "procedure" | "extracted";
  codes: Array<DiagnosisCode | ProcedureCode | ExtractedCode>;
  className?: string;
}

// ============================================
// بطاقة كود فردي
// ============================================

export function CodeDisplay({
  code,
  description,
  descriptionAr,
  system = "ICD-10",
  confidence,
  validated = true,
  suggestedCorrections,
  onCopy,
  className = "",
}: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // تجاهل أخطاء النسخ
    }
  };

  const systemColors: Record<string, string> = {
    "ICD-10": "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    CPT: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    HCPCS: "bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    DRG: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  };

  return (
    <div
      className={`rounded-lg border p-3 transition-colors ${
        validated
          ? "border-border bg-card"
          : "border-yellow-300 bg-yellow-50 dark:border-yellow-700 dark:bg-yellow-900/20"
      } ${className}`}
    >
      {/* الرأس */}
      <div className="flex items-center gap-2">
        <span
          className={`rounded px-2 py-0.5 text-xs font-mono font-medium ${systemColors[system]}`}
        >
          {system}
        </span>
        <code className="font-mono text-sm font-semibold">{code}</code>
        <button
          onClick={handleCopy}
          className="mr-auto rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* الوصف */}
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
      {descriptionAr && (
        <p className="text-sm text-foreground">{descriptionAr}</p>
      )}

      {/* الثقة */}
      {confidence !== undefined && (
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${
                confidence > 0.8
                  ? "bg-green-500"
                  : confidence > 0.5
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
              style={{ width: `${confidence * 100}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {Math.round(confidence * 100)}٪
          </span>
        </div>
      )}

      {/* تحذيرات */}
      {!validated && (
        <div className="mt-2 flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span className="text-xs">غير مُتحقق منه</span>
        </div>
      )}

      {/* اقتراحات التصحيح */}
      {suggestedCorrections && suggestedCorrections.length > 0 && (
        <div className="mt-2 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">
            اقتراحات:
          </p>
          {suggestedCorrections.map((corr) => (
            <div
              key={corr.code}
              className="flex items-center gap-2 rounded bg-muted/50 px-2 py-1"
            >
              <code className="text-xs font-mono">{corr.code}</code>
              <span className="text-xs text-muted-foreground">
                {corr.reason}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================
// قائمة أكواد
// ============================================

export function CodeList({ type, codes, className = "" }: CodeListProps) {
  if (codes.length === 0) return null;

  const title =
    type === "diagnosis"
      ? "أكواد التشخيص"
      : type === "procedure"
      ? "أكواد الإجراءات"
      : "الأكواد المستخرجة";

  return (
    <div className={className}>
      <h4 className="mb-3 text-sm font-semibold">{title}</h4>
      <div className="space-y-2">
        {codes.map((code, index) => {
          if (type === "diagnosis") {
            const d = code as DiagnosisCode;
            return (
              <CodeDisplay
                key={index}
                code={d.code}
                description={d.description}
                descriptionAr={d.descriptionAr}
                system="ICD-10"
              />
            );
          }
          if (type === "procedure") {
            const p = code as ProcedureCode;
            return (
              <CodeDisplay
                key={index}
                code={p.code}
                description={p.description}
                descriptionAr={p.descriptionAr}
                system="CPT"
              />
            );
          }
          const e = code as ExtractedCode;
          return (
            <CodeDisplay
              key={index}
              code={e.code}
              description={e.description}
              descriptionAr={e.descriptionAr}
              system={e.codeSystem}
              confidence={e.confidence}
              validated={e.validated}
              suggestedCorrections={e.suggestedCorrections}
            />
          );
        })}
      </div>
    </div>
  );
}
