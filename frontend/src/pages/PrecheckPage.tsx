/**
 * PrecheckPage.tsx — صفحة الفحص قبل الرفع
 * ============================================================
 * تحقق ذكي من المطالبة قبل إرسالها لشركة التأمين
 *
 * ألوان أحكم:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React, { useState, useRef } from "react";
import {
  ShieldCheck,
  Search,
  Stethoscope,
  ClipboardList,
  Building2,
  Upload,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  FileText,
  FileX,
} from "lucide-react";

// ─── Insurer Options ─────────────────────────────────
const insurers = [
  { value: "", label: "اختر شركة التأمين" },
  { value: "bupa", label: "شركة بوبا العربية" },
  { value: "tawuniya", label: "تكافل الراجحي" },
  { value: "union", label: "الاتحاد التجاري" },
  { value: "molath", label: "ملاذ للتأمين" },
  { value: "axa", label: "أكسا التعاونية" },
  { value: "medgulf", label: "ميدغلف" },
  { value: "malath", label: "ملاذ" },
];

// ─── Mock Precheck Results ──────────────────────────
const mockErrors = [
  { id: "NPH-0042", text: "كود الإجراء D4341 غير مطابق لتشخيص K05.1 — التشخيص يتطلب إجراء EDD4410" },
  { id: "DOC-0011", text: "تقرير الأشعة السينية مفقود — مطلوب لإجراءات الأسنان المكلفة" },
  { id: "PRE-0028", text: "نموذج الموافقة المسبقة غير مرفق — إلزامي لشركة بوبا العربية" },
  { id: "NPH-0091", text: "تاريخ الخدمة يتجاوز فترة التقديم المسموح بها (90 يوم)" },
];

const mockSuggestions = [
  { id: "SUG-001", text: "استبدل كود الإجراء بـ D4410 بدلاً من D4341 لتطابق التشخيص" },
  { id: "SUG-002", text: "أرفق تقرير الأشعة السينية المؤكد للتشخيص" },
  { id: "SUG-003", text: "احصل على الموافقة المسبقة من شركة التأمين قبل تقديم المطالبة" },
  { id: "SUG-004", text: "تحقق من تاريخ الخدمة — يجب أن يكون ضمن 90 يوم من تاريخ الإرسال" },
];

// ─── Required Documents ──────────────────────────────
const requiredDocuments = [
  { name: "تقرير طبي مفصل", exists: false },
  { name: "فاتورة الخدمة", exists: true },
  { name: "تقرير الأشعة السينية", exists: false },
  { name: "وصفة طبية", exists: true },
  { name: "نموذج الموافقة المسبقة", exists: false },
  { name: "صورة بطاقة التأمين", exists: true },
  { name: "صورة الهوية الوطنية", exists: true },
  { name: "ملخص الخروج", exists: true },
  { name: "إحالة من طبيب آخر", exists: false },
];

// ─── Component ───────────────────────────────────────
export function PrecheckPage() {
  const [claimNumber, setClaimNumber] = useState("AHK-2024-001");
  const [cdtCode, setCdtCode] = useState("D4341");
  const [icdCode, setIcdCode] = useState("K05.1");
  const [insurer, setInsurer] = useState("bupa");
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState<"pass" | "fail" | null>(null);
  const [checking, setChecking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleCheck = () => {
    setChecking(true);
    setResult(null);
    // Simulate check delay
    setTimeout(() => {
      setChecking(false);
      setResult("fail"); // Always fail for demo
    }, 1200);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* ════════════════════════════════════════════════
          PAGE HEADER
         ════════════════════════════════════════════════ */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <ShieldCheck size={24} className="text-ahkam-accent" />
          <h1 className="text-2xl font-bold text-ahkam-primary">
            الفحص قبل الرفع
          </h1>
        </div>
        <p className="text-sm text-gray-500 mr-10">
          تحقق ذكي من المطالبة قبل إرسالها لشركة التأمين
        </p>
      </div>

      {/* ════════════════════════════════════════════════
          INPUT FORM — نموذج إدخال المطالبة
         ════════════════════════════════════════════════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-base font-bold text-ahkam-primary mb-5 flex items-center gap-2">
          <Search size={18} className="text-ahkam-accent" />
          بيانات المطالبة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Claim Number */}
          <FormField label="رقم المطالبة" icon={<FileText size={14} className="text-ahkam-accent" />}>
            <input
              type="text"
              value={claimNumber}
              onChange={(e) => setClaimNumber(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors font-mono"
              placeholder="أدخل رقم المطالبة"
            />
          </FormField>

          {/* CDT Code */}
          <FormField label="كود الإجراء (CDT)" icon={<Stethoscope size={14} className="text-ahkam-accent" />}>
            <input
              type="text"
              value={cdtCode}
              onChange={(e) => setCdtCode(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors font-mono"
              placeholder="مثال: D4341"
            />
          </FormField>

          {/* ICD Code */}
          <FormField label="كود التشخيص (ICD)" icon={<ClipboardList size={14} className="text-ahkam-accent" />}>
            <input
              type="text"
              value={icdCode}
              onChange={(e) => setIcdCode(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors font-mono"
              placeholder="مثال: K05.1"
            />
          </FormField>

          {/* Insurance Company */}
          <FormField label="شركة التأمين" icon={<Building2 size={14} className="text-ahkam-accent" />}>
            <select
              value={insurer}
              onChange={(e) => setInsurer(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-700 focus:border-ahkam-accent focus:ring-1 focus:ring-ahkam-accent/20 outline-none transition-colors"
            >
              {insurers.map((i) => (
                <option key={i.value} value={i.value}>
                  {i.label}
                </option>
              ))}
            </select>
          </FormField>

          {/* File Upload (spans full width) */}
          <div className="md:col-span-2">
            <FormField label="المستندات المرفقة" icon={<Upload size={14} className="text-ahkam-accent" />}>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 bg-ahkam-primary text-white rounded-lg py-2.5 px-4 text-sm font-medium hover:bg-ahkam-primary/90 transition-colors"
                >
                  <Upload size={16} />
                  <span>رفع ملف</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.tiff"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
                {fileName ? (
                  <span className="text-sm text-gray-600 flex items-center gap-2">
                    <FileText size={14} className="text-ahkam-accent" />
                    {fileName}
                  </span>
                ) : (
                  <span className="text-sm text-gray-400">
                    PDF, JPG, PNG, TIFF — حتى 50 ميجابايت
                  </span>
                )}
              </div>
            </FormField>
          </div>
        </div>

        {/* Check Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleCheck}
            disabled={checking}
            className="flex items-center gap-2 bg-ahkam-accent text-white hover:bg-ahkam-primary rounded-xl py-3 px-8 text-sm font-semibold transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed min-w-[180px] justify-center"
          >
            {checking ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>جاري الفحص...</span>
              </>
            ) : (
              <>
                <Search size={18} />
                <span>فحص المطالبة</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          RESULT CARD — بطاقة النتيجة
         ════════════════════════════════════════════════ */}
      {result === "pass" && (
        <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
            <CheckCircle2 size={28} className="text-emerald-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-emerald-800 mb-1">
              المطالبة جاهزة للرفع
            </h3>
            <p className="text-sm text-emerald-600">
              جميع البيانات والمستندات سليمة — المطالبة متوافقة مع معايير NPHIES
            </p>
          </div>
        </div>
      )}

      {result === "fail" && (
        <>
          {/* Error Card */}
          <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <AlertTriangle size={28} className="text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-800 mb-1">
                المطالبة تحتوي على أخطاء
              </h3>
              <p className="text-sm text-red-600">
                تم اكتشاف <span className="font-bold">{mockErrors.length}</span> أخطاء و
                <span className="font-bold"> {mockSuggestions.length}</span> توصيات — يرجى المراجعة قبل الرفع
              </p>
            </div>
          </div>

          {/* Errors List */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-ahkam-primary mb-4 flex items-center gap-2">
              <FileX size={18} className="text-red-500" />
              الأخطاء المكتشفة
              <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full mr-1">
                {mockErrors.length}
              </span>
            </h3>
            <div className="space-y-2">
              {mockErrors.map((err) => (
                <div
                  key={err.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-red-50 text-red-700 border border-red-100"
                >
                  <XCircle size={20} className="text-red-500 shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs font-mono text-red-500 block mb-0.5">
                      {err.id}
                    </span>
                    <span className="text-sm font-medium">{err.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions List */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-ahkam-primary mb-4 flex items-center gap-2">
              <Lightbulb size={18} className="text-yellow-500" />
              توصيات أحكم
              <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full mr-1">
                {mockSuggestions.length}
              </span>
            </h3>
            <div className="space-y-2">
              {mockSuggestions.map((sug) => (
                <div
                  key={sug.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 text-yellow-800 border border-yellow-100"
                >
                  <Lightbulb size={20} className="text-yellow-500 shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs font-mono text-yellow-600 block mb-0.5">
                      {sug.id}
                    </span>
                    <span className="text-sm font-medium">{sug.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-ahkam-primary mb-4 flex items-center gap-2">
              <ClipboardList size={18} className="text-ahkam-accent" />
              المستندات المطلوبة
            </h3>
            <div className="space-y-2">
              {requiredDocuments.map((doc) => (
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
        </>
      )}
    </div>
  );
}

// ─── Helper: Form Field ──────────────────────────────
function FormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1.5">
        <span className="inline-flex items-center gap-1.5">
          {icon}
          {label}
        </span>
      </label>
      {children}
    </div>
  );
}

export default PrecheckPage;
