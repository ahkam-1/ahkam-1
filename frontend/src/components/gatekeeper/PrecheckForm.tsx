/**
 * PrecheckForm.tsx
 * نموذج الفحص المسبق قبل الرفع
 * يجمع بيانات المطالبة ويرسلها لـ Gatekeeper Engine
 */

import React, { useState } from 'react';
import { Shield, Plus, Trash2, FileCheck } from 'lucide-react';

export interface PrecheckFormData {
  insurerId: string;           // شركة التأمين
  patientAge: number;          // عمر المريض
  patientGender: 'male' | 'female';
  cdtCodes: string[];          // أكواد الإجراءات
  icdCodes: string[];          // أكواد التشخيص
  nphiesCodes?: string[];      // أكواد NPHIES
  proposedAmount: number;      // المبلغ المقترح
  attachedDocuments: string[]; // المستندات المرفقة
  doctorSpecialty?: string;    // تخصص الطبيب
}

interface PrecheckFormProps {
  insurers: { id: string; name: string }[];  // قائمة شركات التأمين
  onSubmit: (data: PrecheckFormData) => void;
  isLoading?: boolean;
  onBulkMode?: () => void;  // التبديل لوضع الدفعة
}

/**
 * نموذج الفحص المسبق - Form شامل مع إدارة أكواد ديناميكية
 */
export const PrecheckForm: React.FC<PrecheckFormProps> = ({
  insurers,
  onSubmit,
  isLoading,
  onBulkMode,
}) => {
  const [formData, setFormData] = useState<PrecheckFormData>({
    insurerId: '',
    patientAge: 0,
    patientGender: 'male',
    cdtCodes: [''],
    icdCodes: [''],
    nphiesCodes: [''],
    proposedAmount: 0,
    attachedDocuments: [],
    doctorSpecialty: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateCode = (type: 'cdtCodes' | 'icdCodes' | 'nphiesCodes', index: number, value: string) => {
    setFormData((prev) => {
      const codes = [...prev[type]];
      codes[index] = value;
      return { ...prev, [type]: codes };
    });
  };

  const addCode = (type: 'cdtCodes' | 'icdCodes' | 'nphiesCodes') => {
    setFormData((prev) => ({
      ...prev,
      [type]: [...prev[type], ''],
    }));
  };

  const removeCode = (type: 'cdtCodes' | 'icdCodes' | 'nphiesCodes', index: number) => {
    setFormData((prev) => {
      const codes = prev[type].filter((_, i) => i !== index);
      return { ...prev, [type]: codes.length ? codes : [''] };
    });
  };

  const renderCodeInputs = (
    type: 'cdtCodes' | 'icdCodes' | 'nphiesCodes',
    label: string,
    placeholder: string
  ) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {formData[type].map((code, index) => (
        <div key={index} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => updateCode(type, index, e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono"
            dir="ltr"
          />
          <button
            type="button"
            onClick={() => removeCode(type, index)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            disabled={formData[type].length <= 1 && !code}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => addCode(type)}
        className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
      >
        <Plus size={14} />
        إضافة كود
      </button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">الفحص المسبق للمطالبة</h3>
        </div>
        {onBulkMode && (
          <button
            type="button"
            onClick={onBulkMode}
            className="text-sm text-primary-600 hover:text-primary-700 px-3 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
          >
            فحص دفعة
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* شركة التأمين */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شركة التأمين <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.insurerId}
            onChange={(e) => setFormData((p) => ({ ...p, insurerId: e.target.value }))}
            required
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">اختر شركة التأمين</option>
            {insurers.map((insurer) => (
              <option key={insurer.id} value={insurer.id}>
                {insurer.name}
              </option>
            ))}
          </select>
        </div>

        {/* بيانات المريض */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              عمر المريض <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.patientAge || ''}
              onChange={(e) => setFormData((p) => ({ ...p, patientAge: parseInt(e.target.value) || 0 }))}
              min={0}
              max={150}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الجنس <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.patientGender}
              onChange={(e) =>
                setFormData((p) => ({ ...p, patientGender: e.target.value as 'male' | 'female' }))
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
          </div>
        </div>

        {/* الأكواد */}
        {renderCodeInputs('cdtCodes', 'أكواد الإجراءات (CDT)', 'مثال: D0120')}
        {renderCodeInputs('icdCodes', 'أكواد التشخيص (ICD)', 'مثال: K02.9')}
        {renderCodeInputs('nphiesCodes', 'أكواد NPHIES (اختياري)', 'مثال: ...')}

        {/* المبلغ */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            المبلغ المقترح (ريال) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.proposedAmount || ''}
            onChange={(e) =>
              setFormData((p) => ({ ...p, proposedAmount: parseFloat(e.target.value) || 0 }))
            }
            min={0}
            step={0.01}
            required
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono"
            dir="ltr"
          />
        </div>

        {/* تخصص الطبيب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">تخصص الطبيب</label>
          <input
            type="text"
            value={formData.doctorSpecialty || ''}
            onChange={(e) => setFormData((p) => ({ ...p, doctorSpecialty: e.target.value }))}
            placeholder="مثال: أسنان"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* زر الإرسال */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              جاري الفحص...
            </>
          ) : (
            <>
              <FileCheck size={18} />
              بدء الفحص المسبق
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default PrecheckForm;
