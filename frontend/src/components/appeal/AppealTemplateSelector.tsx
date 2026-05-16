/**
 * AppealTemplateSelector.tsx
 * اختيار قالب خطاب الاعتراض
 * يعرض القوالب المتاحة حسب شركة التأمين
 */

import React from 'react';
import { Layout, Check } from 'lucide-react';

export interface AppealTemplateItem {
  id: string;
  name: string;             // اسم القالب
  insurerId: string;
  insurerName: string;      // شركة التأمين
  language: 'ar' | 'en' | 'both';
  isDefault: boolean;
  description?: string;
  preview?: string;         // معاينة قصيرة
}

interface AppealTemplateSelectorProps {
  templates: AppealTemplateItem[];
  selectedId?: string;
  onSelect: (templateId: string) => void;
  isLoading?: boolean;
}

/**
 * منتقي قوالب الاعتراض - Grid من البطاقات
 */
export const AppealTemplateSelector: React.FC<AppealTemplateSelectorProps> = ({
  templates,
  selectedId,
  onSelect,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="animate-pulse" dir="rtl">
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (templates.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center" dir="rtl">
        <Layout size={24} className="mx-auto mb-2 text-gray-300" />
        <p className="text-sm text-gray-500">لا توجد قوالب متاحة</p>
      </div>
    );
  }

  return (
    <div dir="rtl">
      <h4 className="text-sm font-semibold text-gray-900 mb-3">اختر قالب الاعتراض</h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {templates.map((template) => {
          const isSelected = template.id === selectedId;

          return (
            <button
              key={template.id}
              onClick={() => onSelect(template.id)}
              className={`relative p-4 rounded-lg border-2 text-right transition-all ${
                isSelected
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                  <Check size={14} className="text-white" />
                </div>
              )}

              <div className="flex items-start gap-3">
                <Layout
                  size={20}
                  className={isSelected ? 'text-primary-500' : 'text-gray-400'}
                  style={{ minWidth: 20 }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-900">
                      {template.name}
                    </span>
                    {template.isDefault && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-primary-100 text-primary-600">
                        افتراضي
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mb-1">
                    {template.insurerName}
                  </p>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded ${
                        template.language === 'ar'
                          ? 'bg-green-50 text-green-600'
                          : template.language === 'en'
                          ? 'bg-blue-50 text-blue-600'
                          : 'bg-purple-50 text-purple-600'
                      }`}
                    >
                      {template.language === 'ar'
                        ? 'عربي'
                        : template.language === 'en'
                        ? 'إنجليزي'
                        : 'ثنائي'}
                    </span>
                  </div>

                  {template.preview && (
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                      {template.preview}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AppealTemplateSelector;
