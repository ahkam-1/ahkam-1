/**
 * RecoveryReportPage.tsx — تقرير الاسترداد
 * ============================================================
 * تحليل شامل للمطالبات المرفوضة والمبالغ القابلة للاسترداد
 *
 * ألوان أحكم:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React from "react";
import {
  TrendingUp,
  Banknote,
  CircleDollarSign,
  Wallet,
  BadgePercent,
  BarChart3,
  Building2,
  AlertTriangle,
  Lightbulb,
  Download,
  CheckCircle2,
  ArrowDown,
  FileX,
} from "lucide-react";

// ─── KPI Data ────────────────────────────────────────
const kpis = [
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
    title: "المبالغ المستردة فعلياً",
    value: "٢١٬٤٠٠ ر.س",
    icon: Wallet,
    colorClass: "text-blue-500",
    bgClass: "bg-blue-50",
  },
];

// ─── Recovery Rate ───────────────────────────────────
const recoveryRate = 68;

// ─── Top Rejection Reasons ──────────────────────────
const topReasons = [
  { name: "مستند ناقص", count: 42, percent: 33 },
  { name: "خطأ في الترميز", count: 28, percent: 22 },
  { name: "التأمين المسبق مطلوب", count: 21, percent: 17 },
  { name: "مطالبة مكررة", count: 18, percent: 14 },
  { name: "عدم الأهلية", count: 18, percent: 14 },
];

// ─── Insurer Analysis Data ──────────────────────────
const insurerData = [
  {
    name: "شركة بوبا العربية",
    rejections: 35,
    totalAmount: "١٥٬٢٠٠ ر.س",
    recoverable: "١١٬٤٠٠ ر.س",
    successRate: 75,
  },
  {
    name: "تكافل الراجحي",
    rejections: 28,
    totalAmount: "٩٬٨٥٠ ر.س",
    recoverable: "٧٬٣٩٠ ر.س",
    successRate: 81,
  },
  {
    name: "الاتحاد التجاري",
    rejections: 22,
    totalAmount: "٧٬٣٠٠ ر.س",
    recoverable: "٤٬٣٨٠ ر.س",
    successRate: 60,
  },
  {
    name: "ملاذ للتأمين",
    rejections: 18,
    totalAmount: "٥٬٢٥٠ ر.س",
    recoverable: "٣٬١٥٠ ر.س",
    successRate: 55,
  },
  {
    name: "أكسا التعاونية",
    rejections: 15,
    totalAmount: "٤٬٦٠٠ ر.س",
    recoverable: "٣٬٦٨٠ ر.س",
    successRate: 80,
  },
  {
    name: "ميدغلف",
    rejections: 9,
    totalAmount: "٦٬٩٣٠ ر.س",
    recoverable: "٣٬٤٠٠ ر.س",
    successRate: 49,
  },
];

// ─── AHKAM Recommendations ──────────────────────────
const recommendations = [
  {
    title: "تحسين الترميز",
    description: "تدريب فريق الترميز على أحدث إصدارات NPHIES لتقليل أخطاء الأكواد بنسبة 40%",
    icon: TrendingUp,
  },
  {
    title: "إرفاق المستندات الناقصة",
    description: "تفعيل قائمة مرجعية آلية للمستندات قبل تقديم كل مطالبة — السبب الأول للرفض (33%)",
    icon: CheckCircle2,
  },
  {
    title: "مراجعة الأكواد غير المتوافقة",
    description: "تدقيق أسبوعي للتأكد من تطابق أكواد CDT مع تشخيصات ICD في النظام",
    icon: BarChart3,
  },
  {
    title: "تحسين جودة البيانات",
    description: "تفعيل آلية التحقق من هوية المريض وصلاحية التأمين قبل كل إرسال",
    icon: ArrowDown,
  },
];

// ─── Component ───────────────────────────────────────
export function RecoveryReportPage() {
  return (
    <div className="space-y-6" dir="rtl">
      {/* ════════════════════════════════════════════════
          PAGE HEADER
         ════════════════════════════════════════════════ */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <TrendingUp size={24} className="text-ahkam-accent" />
          <h1 className="text-2xl font-bold text-ahkam-primary">
            تقرير الاسترداد
          </h1>
        </div>
        <p className="text-sm text-gray-500 mr-10">
          تحليل شامل للمطالبات المرفوضة والمبالغ القابلة للاسترداد
        </p>
      </div>

      {/* ════════════════════════════════════════════════
          KPI CARDS — مؤشرات الاسترداد
         ════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="bg-white border border-gray-200 rounded-xl p-6 relative overflow-hidden"
            >
              <div
                className={`absolute top-4 left-4 w-10 h-10 rounded-lg ${kpi.bgClass} flex items-center justify-center`}
              >
                <Icon size={20} className={kpi.colorClass} />
              </div>
              <p className="text-sm text-gray-500 mb-2">{kpi.title}</p>
              <p className="text-3xl font-bold text-ahkam-primary">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* ════════════════════════════════════════════════
          RECOVERY RATE — معدل الاسترداد
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center gap-5">
        <div className="w-14 h-14 rounded-xl bg-ahkam-accent/10 flex items-center justify-center shrink-0">
          <BadgePercent size={28} className="text-ahkam-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-ahkam-primary mb-0.5">
            معدل الاسترداد (Recovery Rate)
          </h3>
          <p className="text-sm text-gray-500">
            نسبة المبالغ المستردة من إجمالي المبالغ القابلة للاسترداد
          </p>
        </div>
        {/* Progress Bar */}
        <div className="w-48 shrink-0">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-gray-500">التقدم</span>
            <span className="font-bold text-ahkam-accent">{recoveryRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-ahkam-accent h-3 rounded-full transition-all duration-500"
              style={{ width: `${recoveryRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          TOP REJECTION REASONS — أعلى أسباب الرفض
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-base font-bold text-ahkam-primary mb-5 flex items-center gap-2">
          <AlertTriangle size={18} className="text-ahkam-accent" />
          أعلى أسباب الرفض
        </h2>
        <div className="space-y-4">
          {topReasons.map((reason, index) => (
            <div key={reason.name}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-ahkam-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="font-medium text-gray-700">
                    {reason.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">{reason.count} مطالبة</span>
                  <span className="font-semibold text-ahkam-primary min-w-[36px] text-left">
                    {reason.percent}%
                  </span>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mr-8">
                <div
                  className="bg-ahkam-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${reason.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          INSURER ANALYSIS — تحليل شركات التأمين
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-bold text-ahkam-primary flex items-center gap-2">
            <Building2 size={18} className="text-ahkam-accent" />
            تحليل شركات التأمين
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="py-3.5 px-6 font-semibold">شركة التأمين</th>
                <th className="py-3.5 px-6 font-semibold">عدد الرفض</th>
                <th className="py-3.5 px-6 font-semibold">إجمالي المبالغ</th>
                <th className="py-3.5 px-6 font-semibold">المبالغ القابلة للاسترداد</th>
                <th className="py-3.5 px-6 font-semibold">نسبة النجاح</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {insurerData.map((item) => (
                <tr
                  key={item.name}
                  className="text-sm hover:bg-ahkam-accent/5 transition-colors"
                >
                  <td className="py-4 px-6 text-ahkam-primary font-semibold">
                    {item.name}
                  </td>
                  <td className="py-4 px-6 text-gray-700 font-medium">
                    {item.rejections}
                  </td>
                  <td className="py-4 px-6 text-gray-900 font-semibold">
                    {item.totalAmount}
                  </td>
                  <td className="py-4 px-6 text-gray-900 font-semibold">
                    {item.recoverable}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            item.successRate >= 70
                              ? "bg-emerald-500"
                              : item.successRate >= 50
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${item.successRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-ahkam-primary min-w-[32px]">
                        {item.successRate}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          AHKAM RECOMMENDATIONS — توصيات أحكم
         ════════════════════════════════════════════════ */}
      <div className="bg-ahkam-accent/10 border border-ahkam-accent/20 rounded-xl p-6">
        <h2 className="text-base font-bold text-ahkam-primary mb-5 flex items-center gap-2">
          <Lightbulb size={18} className="text-ahkam-accent" />
          توصيات أحكم
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => {
            const Icon = rec.icon;
            return (
              <div
                key={rec.title}
                className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-ahkam-accent/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-ahkam-accent/10 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-ahkam-accent" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ahkam-primary mb-1">
                    {rec.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          DOWNLOAD BUTTON — تحميل التقرير
         ════════════════════════════════════════════════ */}
      <div className="flex justify-center pt-4">
        <button
          className="flex items-center gap-2 bg-ahkam-primary text-white hover:bg-ahkam-accent rounded-xl py-3 px-8 text-sm font-semibold transition-all duration-200 min-w-[200px] justify-center"
          onClick={() => alert("تنزيل PDF — قيد التطوير")}
        >
          <Download size={18} />
          <span>تحميل تقرير PDF</span>
        </button>
      </div>
    </div>
  );
}

export default RecoveryReportPage;
