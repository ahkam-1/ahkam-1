/**
 * RejectedClaimsPage.tsx — صفحة المطالبات المرفوضة
 * ============================================================
 * عرض وتحليل المطالبات المرفوضة مع فلاتر وتوصيات أحكم AHKAM
 *
 * ألوان أحكم:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React, { useState } from "react";
import {
  FileX,
  ArrowLeft,
  Filter,
  Building2,
  AlertCircle,
  CalendarRange,
} from "lucide-react";

// ─── Filter Options ──────────────────────────────────
const insurers = [
  { value: "all", label: "جميع الشركات" },
  { value: "bupa", label: "شركة بوبا العربية" },
  { value: "tawuniya", label: "تكافل الراجحي" },
  { value: "union", label: "الاتحاد التجاري" },
  { value: "molath", label: "ملاذ للتأمين" },
  { value: "axa", label: "أكسا التعاونية" },
  { value: "medgulf", label: "ميدغلف" },
  { value: "malath", label: "ملاذ" },
];

const rejectionReasons = [
  { value: "all", label: "جميع الأسباب" },
  { value: "missing_document", label: "مستند ناقص" },
  { value: "coding_error", label: "خطأ في الترميز" },
  { value: "eligibility", label: "عدم الأهلية" },
  { value: "preauth", label: "التأمين المسبق مطلوب" },
  { value: "duplicate", label: "مطالبة مكررة" },
  { value: "timely_filing", label: "تجاوز فترة التقديم" },
];

const periods = [
  { value: "all", label: "جميع الفترات" },
  { value: "today", label: "اليوم" },
  { value: "week", label: "آخر 7 أيام" },
  { value: "month", label: "آخر 30 يوم" },
  { value: "quarter", label: "آل 3 أشهر" },
];

// ─── Claims Data ─────────────────────────────────────
const claims = [
  {
    id: "AHK-2024-001",
    patient: "أحمد عبدالله السالم",
    insurer: "شركة بوبا العربية",
    amount: "٢٬٤٥٠ ر.س",
    reason: "مستند ناقص",
    appealSuccess: 85,
  },
  {
    id: "AHK-2024-002",
    patient: "نورة خالد المطيري",
    insurer: "تكافل الراجحي",
    amount: "١٬٨٧٥ ر.س",
    reason: "خطأ في الترميز",
    appealSuccess: 62,
  },
  {
    id: "AHK-2024-003",
    patient: "فهد محمد القحطاني",
    insurer: "الاتحاد التجاري",
    amount: "٣٬٢٠٠ ر.س",
    reason: "عدم الأهلية",
    appealSuccess: 35,
  },
  {
    id: "AHK-2024-004",
    patient: "سارة أحمد العنزي",
    insurer: "ملاذ للتأمين",
    amount: "٩٨٠ ر.س",
    reason: "مطالبة مكررة",
    appealSuccess: 72,
  },
  {
    id: "AHK-2024-005",
    patient: "عبدالرحمن سعد الحربي",
    insurer: "أكسا التعاونية",
    amount: "١٬٥٦٠ ر.س",
    reason: "التأمين المسبق مطلوب",
    appealSuccess: 45,
  },
  {
    id: "AHK-2024-006",
    patient: "منى سالم الشمري",
    insurer: "ميدغلف",
    amount: "٤٬١٨٠ ر.س",
    reason: "مستند ناقص",
    appealSuccess: 91,
  },
  {
    id: "AHK-2024-007",
    patient: "خالد عمر الدوسري",
    insurer: "شركة بوبا العربية",
    amount: "٢٬٩٥٠ ر.س",
    reason: "خطأ في الترميز",
    appealSuccess: 28,
  },
  {
    id: "AHK-2024-008",
    patient: "لمياء فهد المالكي",
    insurer: "تكافل الراجحي",
    amount: "١٬٣٤٠ ر.س",
    reason: "مستند ناقص",
    appealSuccess: 78,
  },
];

// ─── Helper: Appeal Success Badge ────────────────────
function AppealBadge({ success }: { success: number }) {
  let classes = "";
  if (success > 70) {
    classes = "bg-emerald-50 text-emerald-700";
  } else if (success >= 40) {
    classes = "bg-yellow-50 text-yellow-700";
  } else {
    classes = "bg-red-50 text-red-700";
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}
    >
      {success}%
    </span>
  );
}

// ─── Component ───────────────────────────────────────
export function RejectedClaimsPage() {
  const [selectedInsurer, setSelectedInsurer] = useState("all");
  const [selectedReason, setSelectedReason] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  return (
    <div className="space-y-6" dir="rtl">
      {/* ════════════════════════════════════════════════
          PAGE HEADER
         ════════════════════════════════════════════════ */}
      <div className="mb-2">
        <div className="flex items-center gap-3 mb-1">
          <FileX size={24} className="text-ahkam-accent" />
          <h1 className="text-2xl font-bold text-ahkam-primary">
            المطالبات المرفوضة
          </h1>
        </div>
        <p className="text-sm text-gray-500 mr-10">
          تحليل ذكي لأسباب الرفض والمستندات الناقصة
        </p>
      </div>

      {/* ════════════════════════════════════════════════
          FILTER BAR — شريط فلترة
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Insurance Company */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={14} className="text-ahkam-primary" />
                شركة التأمين
              </span>
            </label>
            <select
              value={selectedInsurer}
              onChange={(e) => setSelectedInsurer(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors"
            >
              {insurers.map((i) => (
                <option key={i.value} value={i.value}>
                  {i.label}
                </option>
              ))}
            </select>
          </div>

          {/* Rejection Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <AlertCircle size={14} className="text-ahkam-primary" />
                سبب الرفض
              </span>
            </label>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors"
            >
              {rejectionReasons.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Period */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <CalendarRange size={14} className="text-ahkam-primary" />
                الفترة الزمنية
              </span>
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors"
            >
              {periods.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Apply Button */}
          <button className="flex items-center justify-center gap-2 bg-ahkam-primary text-white rounded-lg py-2.5 px-4 text-sm font-medium hover:bg-ahkam-primary/90 transition-colors">
            <Filter size={16} />
            <span>تطبيق الفلترة</span>
          </button>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          CLAIMS TABLE — جدول المطالبات
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            {/* Table Header */}
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="py-3.5 px-6 font-semibold text-right">
                  رقم المطالبة
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  المريض
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  شركة التأمين
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  المبلغ
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  سبب الرفض
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  نسبة نجاح الاعتراض
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  الإجراء
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-gray-100">
              {claims.map((claim) => (
                <tr
                  key={claim.id}
                  className="text-sm hover:bg-ahkam-accent/5 transition-colors"
                >
                  {/* Claim ID */}
                  <td className="py-4 px-6 font-mono text-ahkam-primary font-semibold">
                    {claim.id}
                  </td>

                  {/* Patient */}
                  <td className="py-4 px-6 text-gray-700">{claim.patient}</td>

                  {/* Insurer */}
                  <td className="py-4 px-6 text-gray-600">{claim.insurer}</td>

                  {/* Amount */}
                  <td className="py-4 px-6 text-gray-900 font-semibold">
                    {claim.amount}
                  </td>

                  {/* Rejection Reason Badge */}
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                      {claim.reason}
                    </span>
                  </td>

                  {/* Appeal Success Badge */}
                  <td className="py-4 px-6">
                    <AppealBadge success={claim.appealSuccess} />
                  </td>

                  {/* Action Button */}
                  <td className="py-4 px-6">
                    <button className="flex items-center gap-1 text-sm text-ahkam-accent hover:text-ahkam-primary font-medium transition-colors">
                      <span>عرض التفاصيل</span>
                      <ArrowLeft size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PAGINATION HINT
         ════════════════════════════════════════════════ */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>عرض {claims.length} مطالبات</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50">
            السابق
          </button>
          <span className="px-2">١ من ٣</span>
          <button className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            التالي
          </button>
        </div>
      </div>
    </div>
  );
}

export default RejectedClaimsPage;
