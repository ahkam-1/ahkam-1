/**
 * DashboardPage.tsx — لوحة المعلومات لنظام أحكم AHKAM
 * ============================================================
 * تصميم سيادي بسيط يعرض أهم مؤشرات النظام:
 *   • عدد المطالبات المرفوضة
 *   • إجمالي المبالغ المرفوضة
 *   • المبالغ القابلة للاسترداد
 *   • نسبة الامتثال قبل الرفع
 *   • عدد الأخطاء المكتشفة قبل الرفع
 *
 * ألوان أحكم:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React from "react";
import {
  FileX,
  Banknote,
  CircleDollarSign,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

// ─── Stat Cards Data ─────────────────────────────────
const stats = [
  {
    title: "المطالبات المرفوضة",
    value: "١٢٧",
    icon: FileX,
    colorClass: "text-red-500",
    bgClass: "bg-red-50",
  },
  {
    title: "إجمالي المبالغ المرفوضة",
    value: "٤٨٬٥٣٠ ر.س",
    icon: Banknote,
    colorClass: "text-orange-500",
    bgClass: "bg-orange-50",
  },
  {
    title: "المبالغ القابلة للاسترداد",
    value: "٣٢٬٨٠٠ ر.س",
    icon: CircleDollarSign,
    colorClass: "text-emerald-500",
    bgClass: "bg-emerald-50",
  },
  {
    title: "نسبة الامتثال قبل الرفع",
    value: "٩٢٪",
    icon: ShieldCheck,
    colorClass: "text-blue-500",
    bgClass: "bg-blue-50",
  },
];

// ─── Recent Rejected Claims Data ─────────────────────
const recentClaims = [
  {
    id: "AHK-2024-001",
    patient: "أحمد عبدالله السالم",
    insurer: "شركة بوبا العربية",
    amount: "٢٬٤٥٠ ر.س",
    reason: "مستند ناقص",
  },
  {
    id: "AHK-2024-002",
    patient: "نورة خالد المطيري",
    insurer: "تكافل الراجحي",
    amount: "١٬٨٧٥ ر.س",
    reason: "خطأ في الترميز",
  },
  {
    id: "AHK-2024-003",
    patient: "فهد محمد القحطاني",
    insurer: "الاتحاد التجاري",
    amount: "٣٬٢٠٠ ر.س",
    reason: "عدم الأهلية",
  },
  {
    id: "AHK-2024-004",
    patient: "سارة أحمد العنزي",
    insurer: "ملاذ للتأمين",
    amount: "٩٨٠ ر.س",
    reason: "مطالبة مكررة",
  },
  {
    id: "AHK-2024-005",
    patient: "عبدالرحمن سعد الحربي",
    insurer: "أكسا التعاونية",
    amount: "١٬٥٦٠ ر.س",
    reason: "التأمين المسبق مطلوب",
  },
];

// ─── Component ───────────────────────────────────────
export function DashboardPage() {
  return (
    <div className="space-y-6" dir="rtl">
      {/* ════════════════════════════════════════════════
          OVERVIEW HEADER
         ════════════════════════════════════════════════ */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-ahkam-primary mb-1">
          نظرة عامة على الامتثال
        </h2>
        <p className="text-sm text-gray-500">
          تحليل سريع لأداء المطالبات خلال الفترة الحالية
        </p>
      </div>

      {/* ════════════════════════════════════════════════
          STAT CARDS GRID
         ════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white border border-gray-200 rounded-xl p-6 relative overflow-hidden"
            >
              {/* Icon in top-right corner */}
              <div
                className={`absolute top-4 left-4 w-10 h-10 rounded-lg ${stat.bgClass} flex items-center justify-center`}
              >
                <Icon size={20} className={stat.colorClass} />
              </div>

              {/* Title */}
              <p className="text-sm text-gray-500 mb-2">{stat.title}</p>

              {/* Value */}
              <p className="text-3xl font-bold text-ahkam-primary">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* ════════════════════════════════════════════════
          PRECHECK ALERT SECTION
         ════════════════════════════════════════════════ */}
      <div className="bg-ahkam-accent/10 border border-ahkam-accent/20 rounded-xl p-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-ahkam-accent flex items-center justify-center shrink-0">
          <AlertTriangle size={24} className="text-white" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-ahkam-primary mb-0.5">
            الأخطاء المكتشفة قبل الرفع
          </h3>
          <p className="text-sm text-gray-600">
            تم اكتشاف <span className="font-bold text-ahkam-accent">١٨</span> خطأ في مطالبات مرفوعة للفحص المسبق — توصية بالمراجعة قبل الرفع
          </p>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          RECENT REJECTED CLAIMS TABLE
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* Table Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-bold text-ahkam-primary">
            آخر المطالبات المرفوضة
          </h3>
          <button className="flex items-center gap-1 text-sm text-ahkam-accent hover:text-ahkam-primary transition-colors">
            <span>عرض الكل</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="py-3 px-6 font-medium">رقم المطالبة</th>
                <th className="py-3 px-6 font-medium">المريض</th>
                <th className="py-3 px-6 font-medium">شركة التأمين</th>
                <th className="py-3 px-6 font-medium">المبلغ</th>
                <th className="py-3 px-6 font-medium">سبب الرفض</th>
                <th className="py-3 px-6 font-medium">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentClaims.map((claim) => (
                <tr
                  key={claim.id}
                  className="text-sm hover:bg-ahkam-accent/5 transition-colors"
                >
                  <td className="py-3.5 px-6 font-mono text-ahkam-primary font-medium">
                    {claim.id}
                  </td>
                  <td className="py-3.5 px-6 text-gray-700">{claim.patient}</td>
                  <td className="py-3.5 px-6 text-gray-600">{claim.insurer}</td>
                  <td className="py-3.5 px-6 text-gray-900 font-semibold">
                    {claim.amount}
                  </td>
                  <td className="py-3.5 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                      {claim.reason}
                    </span>
                  </td>
                  <td className="py-3.5 px-6">
                    <button className="flex items-center gap-1 text-sm text-ahkam-accent hover:text-ahkam-primary font-medium transition-colors">
                      <span>عرض</span>
                      <ArrowLeft size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
