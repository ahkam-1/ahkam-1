/**
 * AppealEditorPage.tsx
 * صفحة محرر خطاب الاعتراض
 * تعرض: خطاب الاعتراض، القوالب، المستندات المقترحة
 */

import React, { useState } from 'react';
import { AppealLetterViewer } from '../components/appeal/AppealLetterViewer';
import { AppealTemplateSelector } from '../components/appeal/AppealTemplateSelector';
import { SuggestedDocuments } from '../components/appeal/SuggestedDocuments';
import { AppealActions } from '../components/appeal/AppealActions';
import { ArrowLeft } from 'lucide-react';

// بيانات وهمية
const mockLetter: React.ComponentProps<typeof AppealLetterViewer>['data'] = {
  appealId: 'APL-001',
  claimId: 'CLM-2024-001',
  letterText: `الموضوع: اعتراض على رفض المطالبة رقم CLM-2024-001

إلى السادة: شركة بوبا للتأمين

بالإشارة إلى المطالبة المقدمة لدى شركتكم الموقرة والمرفوضة بتاريخ ١٥/٠١/٢٠٢٤، نود التعبير عن اعتراضنا على قرار الرفض للأسباب التالية:

١. سبب الرفض المذكور (نقص مستندات) لا ينطبق على حالتنا:
- تم إرفاق كافة المستندات المطلوبة عند تقديم المطالبة الأصلية
- التقرير الطبي يوضح بوضوح الحالة الطبية للمريض

٢. الأكواد المستخدمة (D3310 - علاج جذور) صحيحة ومطابقة للتشخيص:
- التشخيص: K04.7 (خراج لب السن)
- الإجراء مطابق للبروتوكول العلاجي

٣. التغطية متاحة ضمن بوليصة المريض:
- بوليصة رقم: POL-2024-XXXX
- تغطية علاج الجذور: ٨٠%

نأمل منكم إعادة النظر في قرار الرفض والموافقة على المطالبة.

مع خالص التقدير،
عيادة الأسنان التخصصية`,
  templateUsed: 'قالب بوبا الافتراضي',
  generatedAt: '2024-01-15T12:00:00Z',
  generatedBy: 'د. أحمد محمد',
  status: 'draft',
  insurerName: 'بوبا',
  clinicName: 'عيادة الأسنان التخصصية',
};

const mockTemplates: React.ComponentProps<typeof AppealTemplateSelector>['templates'] = [
  { id: '1', name: 'قالب افتراضي', insurerId: '1', insurerName: 'بوبا', language: 'ar', isDefault: true, description: 'قالب عام لخطابات الاعتراض' },
  { id: '2', name: 'قالب تفصيلي', insurerId: '1', insurerName: 'بوبا', language: 'ar', isDefault: false, description: 'قالب شامل مع تفاصيل إضافية' },
];

const mockSuggestedDocs: React.ComponentProps<typeof SuggestedDocuments>['documents'] = [
  { docType: 'medical_report', description: 'التقرير الطبي المفصل', isMandatory: true, reason: 'لإثبات الحالة الطبية' },
  { docType: 'x_ray', description: 'أشعة سينية', isMandatory: true, reason: 'للتأكد من تشخيص خراج لب السن' },
  { docType: 'treatment_plan', description: 'خطة العلاج', isMandatory: false, reason: 'يدعم قرار الإجراء' },
  { docType: 'insurance_card', description: 'بطاقة التأمين', isMandatory: true, reason: 'للتحقق من التغطية' },
];

const mockActions: React.ComponentProps<typeof AppealActions>['data'] = {
  appealId: 'APL-001',
  status: 'draft',
  canEdit: true,
  canSubmit: true,
  canRegenerate: true,
};

interface AppealEditorPageProps {
  claimId?: string;
  onBack?: () => void;
}

export const AppealEditorPage: React.FC<AppealEditorPageProps> = ({ claimId, onBack }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('1');

  return (
    <div className="space-y-6" dir="rtl">
      {/* الرأس */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">خطاب الاعتراض</h1>
          <p className="text-sm text-gray-500 mt-1">مطالبة #{claimId || 'CLM-2024-001'}</p>
        </div>
      </div>

      {/* إجراءات سريعة */}
      <AppealActions
        data={mockActions}
        onRegenerate={() => console.log('Regenerate')}
        onEdit={() => console.log('Edit')}
        onSubmit={() => console.log('Submit')}
        onDownload={() => console.log('Download')}
        onDelete={() => console.log('Delete')}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* العمود الأيمن - الخطاب */}
        <div className="lg:col-span-2">
          <AppealLetterViewer
            data={mockLetter}
            onSave={(id, text) => console.log('Save:', id, text)}
            onSubmit={(id) => console.log('Submit:', id)}
          />
        </div>

        {/* العمود الأيسر - القالب + المستندات */}
        <div className="space-y-6">
          <AppealTemplateSelector
            templates={mockTemplates}
            selectedId={selectedTemplate}
            onSelect={setSelectedTemplate}
          />
          <SuggestedDocuments documents={mockSuggestedDocs} />
        </div>
      </div>
    </div>
  );
};

export default AppealEditorPage;
