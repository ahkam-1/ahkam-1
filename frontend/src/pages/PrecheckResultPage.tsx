/**
 * PrecheckResultPage.tsx
 * صفحة نتيجة الفحص المسبق - تفصيلية
 * تعرض: الحالة، الأخطاء، التحذيرات، اقتراحات، مؤشر الجاهزية
 */

import React from 'react';
import { PrecheckResult } from '../components/gatekeeper/PrecheckResult';
import { ErrorList, PrecheckErrorItem } from '../components/gatekeeper/ErrorList';
import { WarningList, PrecheckWarningItem } from '../components/gatekeeper/WarningList';
import { ReadinessIndicator, ReadinessData } from '../components/gatekeeper/ReadinessIndicator';
import { ArrowLeft, RefreshCw, Send } from 'lucide-react';

// بيانات وهمية
const mockResult = {
  checkId: 'CHK-001',
  overallStatus: 'warning' as const,
  isSubmittable: false,
  totalChecks: 6,
  passedChecks: 4,
  failedChecks: 0,
  warningChecks: 2,
  estimatedApprovalChance: 65,
  checkedAt: new Date().toISOString(),
};

const mockErrors: PrecheckErrorItem[] = [];

const mockWarnings: PrecheckWarningItem[] = [
  {
    code: 'W001',
    field: 'cdtCodes',
    message: 'كود D3348 (إعادة علاج جذور) قد يتطلب موافقة مسبقة',
    suggestion: 'تحقق من وجود موافقة مسبقة أو استبدل الكود بـ D3310',
  },
  {
    code: 'W002',
    field: 'documents',
    message: 'يفضل إرفاق خطة العلاج مع مطالبات علاج الجذور',
    suggestion: 'أرفق خطة العلاج المعتمدة من الطبيب المعالج',
  },
];

const mockReadiness: ReadinessData = {
  isReady: false,
  readinessPercent: 65,
  readinessLevel: 'needs_review',
  missingItems: ['موافقة مسبقة لإعادة العلاج', 'خطة العلاج'],
  checkedItems: ['كود CDT صالح', 'كود ICD صالح', 'توافق الأكواد', 'تغطية التأمين', 'المستندات الإلزامية', 'NPHIES'],
};

interface PrecheckResultPageProps {
  checkId?: string;
  onBack?: () => void;
  onRecheck?: (checkId: string) => void;
  onSubmit?: () => void;
}

export const PrecheckResultPage: React.FC<PrecheckResultPageProps> = ({
  checkId,
  onBack,
  onRecheck,
  onSubmit,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">نتيجة الفحص المسبق</h1>
            <p className="text-sm text-gray-500 mt-1">
              رقم الفحص: {checkId || 'CHK-001'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onRecheck?.(checkId || 'CHK-001')}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw size={16} />
            إعادة الفحص
          </button>
          {mockResult.isSubmittable && (
            <button
              onClick={onSubmit}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Send size={16} />
              رفع المطالبة
            </button>
          )}
        </div>
      </div>

      {/* الملخص */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PrecheckResult data={mockResult} />
        <div className="lg:col-span-2">
          <ErrorList errors={mockErrors} />
        </div>
      </div>

      {/* التحذيرات */}
      <WarningList warnings={mockWarnings} />

      {/* مؤشر الجاهزية */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">مؤشر جاهزية المطالبة</h3>
        <div className="flex justify-center">
          <ReadinessIndicator data={mockReadiness} size="lg" />
        </div>
      </div>
    </div>
  );
};

export default PrecheckResultPage;
