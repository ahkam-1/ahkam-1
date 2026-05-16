/**
 * ClaimDetailPage.tsx — تفاصيل المطالبة
 * ============================================================
 * صفحة عرض تفاصيل المطالبة مع:
 *   • معلومات المطالبة الأساسية
 *   • السبب الجذري للرفض
 *   • المستندات الناقصة
 *   • نسبة نجاح الاعتراض
 *   • خطاب الاعتراض (قابل للتوليد)
 *   • سجل الأخطاء
 *
 * ألوان أحكم:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Receipt,
  User,
  Building2,
  CalendarDays,
  Stethoscope,
  ClipboardList,
  BadgePercent,
  Copy,
  Check,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────
interface DocumentItem {
  name: string;
  exists: boolean;
}

// ─── Mock Claim Data ─────────────────────────────────
const claimData = {
  id: "AHK-2024-001",
  patient: "أحمد عبدالله السالم",
  nationalId: "١٠٨٣٤٥٦٧٨٩",
  insurer: "شركة بوبا العربية",
  amount: "٢٬٤٥٠ ر.س",
  serviceDate: "١٥ / ٠٣ / ٢٠٢٤",
  submissionDate: "٢٠ / ٠٣ / ٢٠٢٤",
  cdtCode: "D4341",
  cdtDescription: "تنظيف جذور الأسنان",
  icdCode: "K05.1",
  icdDescription: "أمراض اللثة المزمنة",
  rejectionReason: "المستندات المرفقة غير كاملة — ينقص تقرير الأشعة السينية المؤكد لتشخيص الحالة، وكذلك لم يتم إرفاق نموذج الموافقة المسبقة المطلوب من شركة التأمين للإجراءات التجميلية.",
  appealSuccess: 85,
};

// ─── Missing Documents ───────────────────────────────
const documents: DocumentItem[] = [
  { name: "تقرير طبي مفصل", exists: true },
  { name: "فاتورة الخدمة", exists: true },
  { name: "تقرير الأشعة السينية", exists: false },
  { name: "وصفة طبية", exists: true },
  { name: "نموذج الموافقة المسبقة", exists: false },
  { name: "صورة بطاقة التأمين", exists: true },
  { name: "صورة الهوية الوطنية", exists: true },
];

// ─── Error Log ───────────────────────────────────────
const errorLog = [
  { code: "NPH-0042", description: "كود الإجراء غير مطابق للتشخيص", status: false },
  { code: "DOC-0011", description: "تقرير الأشعة مفقود", status: false },
  { code: "PRE-0028", description: "الموافقة المسبقة غير مرفقة", status: false },
  { code: "VAL-0105", description: "تطابق رقم الهوية", status: true },
  { code: "VAL-0106", description: "صلاحية التأمين سارية", status: true },
  { code: "CDT-0034", description: "كود الإجراء مسجل في NPHIES", status: true },
];

// ─── Mock Appeal Letter ──────────────────────────────
const mockAppealLetter = `الموضوع: خطاب اعتراض على رفض المطالبة رقم AHK-2024-001

إلى شركة بوبا العربية للتأمين الصحي — قسم المطالبات الطبية،

تحية طيبة وبعد،

نفيدكم بأننا تلقينا إشعار الرفض الصادر بتاريخ ٢٢ / ٠٣ / ٢٠٢٤ بخصوص المطالبة المقدمة للمريض أحمد عبدالله السالم (رقم الهوية: ١٠٨٣٤٥٦٧٨٩) والمتعلقة بالإجراء الطبي رمزه CDT D4341 (تنظيف جذور الأسنان) والتشخيص ICD K05.1.

وبعد المراجعة الدقيقة للمستندات المرفقة والتشخيص الطبي، نود التنويه إلى النقاط التالية:

١. التشخيص الطبي يؤكد وجود مرض لثوي مزمن (K05.1) يستدعي إجراء تنظيف جذور الأسنان كعلاج ضروري وليس تجميلي.

٢. الإجراء مدرج ضمن قائمة الخدمات المغطاة بموجب البوليصة رقم MED-2024-008921.

٣. التشخيص والإجراء مطابقان لمتطلبات NPHIES وتم التحقق منهما إلكترونياً.

نأمل منكم إعادة النظر في قرار الرفض والموافقة على تغطية المطالبة. نرفق مع هذا الخطاب جميع المستندات المؤيدة.

مع خالص التقديم،

أحكم AHKAM — نظام الامتثال الذكي
رقم المرجع: AHK-APL-2024-001`;

// ─── Helper: Appeal Badge ────────────────────────────
function AppealBadge({ success }: { success: number }) {
  if (success > 70) {
    return (
      <span className="inline-flex items-center px-4 py-2 rounded-xl text-lg font-bold bg-emerald-50 text-emerald-700">
        {success}%
      </span>
    );
  }
  if (success >= 40) {
    return (
      <span className="inline-flex items-center px-4 py-2 rounded-xl text-lg font-bold bg-yellow-50 text-yellow-700">
        {success}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-4 py-2 rounded-xl text-lg font-bold bg-red-50 text-red-700">
      {success}%
    </span>
  );
}

// ─── Component ───────────────────────────────────────
export function ClaimDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [letterGenerated, setLetterGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(mockAppealLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* ════════════════════════════════════════════════
          PAGE HEADER — رأس الصفحة
         ════════════════════════════════════════════════ */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText size={24} className="text-ahkam-accent" />
          <div>
            <h1 className="text-2xl font-bold text-ahkam-primary">
              تفاصيل المطالبة
            </h1>
            <p className="text-sm text-gray-500 font-mono mt-0.5">
              رقم المطالبة: {claimData.id}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-ahkam-primary text-white rounded-lg py-2 px-4 text-sm font-medium hover:bg-ahkam-primary/90 transition-colors"
        >
          <ArrowRight size={16} />
          <span>رجوع</span>
        </button>
      </div>

      {/* ════════════════════════════════════════════════
          CLAIM INFO CARD — بطاقة معلومات المطالبة
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-base font-bold text-ahkam-primary mb-4 flex items-center gap-2">
          <Receipt size={18} className="text-ahkam-accent" />
          معلومات المطالبة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* رقم المطالبة */}
          <InfoRow label="رقم المطالبة" value={claimData.id} mono />
          {/* المريض */}
          <InfoRow
            label="المريض"
            value={claimData.patient}
            icon={<User size={14} className="text-ahkam-accent" />}
          />
          {/* شركة التأمين */}
          <InfoRow
            label="شركة التأمين"
            value={claimData.insurer}
            icon={<Building2 size={14} className="text-ahkam-accent" />}
          />
          {/* المبلغ */}
          <InfoRow
            label="المبلغ"
            value={claimData.amount}
            highlight
          />
          {/* تاريخ الخدمة */}
          <InfoRow
            label="تاريخ الخدمة"
            value={claimData.serviceDate}
            icon={<CalendarDays size={14} className="text-ahkam-accent" />}
          />
          {/* تاريخ التقديم */}
          <InfoRow
            label="تاريخ التقديم"
            value={claimData.submissionDate}
            icon={<CalendarDays size={14} className="text-ahkam-accent" />}
          />
          {/* كود CDT */}
          <InfoRow
            label="كود الإجراء (CDT)"
            value={`${claimData.cdtCode} — ${claimData.cdtDescription}`}
            icon={<Stethoscope size={14} className="text-ahkam-accent" />}
          />
          {/* كود ICD */}
          <InfoRow
            label="كود التشخيص (ICD)"
            value={`${claimData.icdCode} — ${claimData.icdDescription}`}
            icon={<ClipboardList size={14} className="text-ahkam-accent" />}
          />
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          ROOT CAUSE — السبب الجذري للرفض
         ════════════════════════════════════════════════ */}
      <div className="bg-ahkam-primary text-white rounded-xl p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-ahkam-accent flex items-center justify-center shrink-0">
          <AlertTriangle size={20} className="text-ahkam-primary" />
        </div>
        <div>
          <h3 className="text-base font-semibold mb-2">السبب الجذري للرفض</h3>
          <p className="text-sm leading-relaxed text-white/80">
            {claimData.rejectionReason}
          </p>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          MISSING DOCUMENTS — المستندات الناقصة
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-base font-bold text-ahkam-primary mb-4 flex items-center gap-2">
          <ClipboardList size={18} className="text-ahkam-accent" />
          المستندات المطلوبة
        </h2>
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.name}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
            >
              {doc.exists ? (
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                  <XCircle size={18} className="text-red-600" />
                </div>
              )}
              <span
                className={`text-sm font-medium flex-1 ${
                  doc.exists ? "text-gray-700" : "text-red-600"
                }`}
              >
                {doc.name}
              </span>
              {doc.exists ? (
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  موجود
                </span>
              ) : (
                <span className="text-xs font-medium text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                  ناقص
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          APPEAL SUCCESS — نسبة نجاح الاعتراض
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center gap-5">
        <div className="w-14 h-14 rounded-xl bg-ahkam-accent/10 flex items-center justify-center shrink-0">
          <BadgePercent size={28} className="text-ahkam-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-ahkam-primary mb-1">
            نسبة نجاح الاعتراض المتوقعة
          </h3>
          <p className="text-sm text-gray-500">
            بناءً على تحليل أحكم لـ ٥٠٠+ مطالبة مماثلة
          </p>
        </div>
        <AppealBadge success={claimData.appealSuccess} />
      </div>

      {/* ════════════════════════════════════════════════
          APPEAL LETTER — خطاب الاعتراض
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-ahkam-primary flex items-center gap-2">
            <ShieldCheck size={18} className="text-ahkam-accent" />
            خطاب الاعتراض
          </h2>
          {!letterGenerated ? (
            <button
              onClick={() => setLetterGenerated(true)}
              className="flex items-center gap-2 bg-ahkam-accent text-white rounded-lg py-2.5 px-5 text-sm font-medium hover:bg-ahkam-primary transition-colors"
            >
              <FileText size={16} />
              <span>توليد خطاب الاعتراض</span>
            </button>
          ) : (
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 bg-ahkam-primary text-white rounded-lg py-2.5 px-5 text-sm font-medium hover:bg-ahkam-primary/90 transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? "تم النسخ" : "نسخ الخطاب"}</span>
            </button>
          )}
        </div>

        {letterGenerated && (
          <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl">
            <pre className="font-['IBM_Plex_Sans_Arabic',sans-serif] text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
              {mockAppealLetter}
            </pre>
          </div>
        )}
      </div>

      {/* ════════════════════════════════════════════════
          ERROR LOG — سجل الأخطاء
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-bold text-ahkam-primary flex items-center gap-2">
            <AlertTriangle size={18} className="text-ahkam-accent" />
            سجل الأخطاء
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="py-3 px-6 font-semibold">الكود</th>
                <th className="py-3 px-6 font-semibold">الوصف</th>
                <th className="py-3 px-6 font-semibold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {errorLog.map((err) => (
                <tr
                  key={err.code}
                  className="text-sm hover:bg-ahkam-accent/5 transition-colors"
                >
                  <td className="py-3.5 px-6 font-mono text-ahkam-primary font-semibold">
                    {err.code}
                  </td>
                  <td className="py-3.5 px-6 text-gray-700">
                    {err.description}
                  </td>
                  <td className="py-3.5 px-6">
                    {err.status ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                        <CheckCircle2 size={16} />
                        <span className="text-xs">سليم</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-red-700 font-medium">
                        <XCircle size={16} />
                        <span className="text-xs">خطأ</span>
                      </span>
                    )}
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

// ─── Helper: Info Row ────────────────────────────────
function InfoRow({
  label,
  value,
  mono = false,
  highlight = false,
  icon,
}: {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/60">
      {icon && <span className="shrink-0">{icon}</span>}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 mb-0.5">{label}</p>
        <p
          className={`text-sm font-semibold truncate ${
            mono
              ? "font-mono text-ahkam-primary"
              : highlight
              ? "text-ahkam-accent text-base"
              : "text-gray-900"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default ClaimDetailPage;
