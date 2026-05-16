/**
 * AppealActions.tsx
 * إجراءات خطاب الاعتراض - أزرار العمل الرئيسية
 * إعادة توليد، تعديل، تقديم، تصدير
 */

import React from 'react';
import { RefreshCw, Edit3, Send, Download, Trash2, AlertTriangle } from 'lucide-react';

export interface AppealActionsData {
  appealId: string;
  status: 'draft' | 'generated' | 'submitted';
  canEdit: boolean;
  canSubmit: boolean;
  canRegenerate: boolean;
}

interface AppealActionsProps {
  data: AppealActionsData;
  isLoading?: boolean;
  onRegenerate: () => void;
  onEdit: () => void;
  onSubmit: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

/**
 * أزرار إجراءات الاعتراض - شريط أفقي من الأزرار
 */
export const AppealActions: React.FC<AppealActionsProps> = ({
  data,
  isLoading,
  onRegenerate,
  onEdit,
  onSubmit,
  onDownload,
  onDelete,
}) => {
  if (isLoading) {
    return (
      <div className="flex gap-2 animate-pulse" dir="rtl">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-9 w-24 bg-gray-200 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2" dir="rtl">
      {/* إعادة توليد */}
      {data.canRegenerate && (
        <button
          onClick={onRegenerate}
          className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors"
        >
          <RefreshCw size={16} />
          إعادة توليد
        </button>
      )}

      {/* تعديل */}
      {data.canEdit && (
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 px-4 py-2 text-sm text-primary-600 bg-primary-50 border border-primary-200 rounded-lg hover:bg-primary-100 transition-colors"
        >
          <Edit3 size={16} />
          تعديل
        </button>
      )}

      {/* تصدير PDF */}
      <button
        onClick={onDownload}
        className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors"
      >
        <Download size={16} />
        تصدير PDF
      </button>

      {/* تقديم */}
      {data.canSubmit && (
        <button
          onClick={onSubmit}
          className="flex items-center gap-1.5 px-6 py-2 text-sm text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm"
        >
          <Send size={16} />
          تقديم الاعتراض
        </button>
      )}

      {/* حذف */}
      {data.status === 'draft' && (
        <button
          onClick={onDelete}
          className="flex items-center gap-1.5 px-4 py-2 text-sm text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors mr-auto"
        >
          <Trash2 size={16} />
          حذف
        </button>
      )}

      {/* تحذير إذا مُقدَّم */}
      {data.status === 'submitted' && (
        <div className="flex items-center gap-1.5 px-4 py-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg mr-auto">
          <AlertTriangle size={16} />
          تم التقديم بنجاح
        </div>
      )}
    </div>
  );
};

export default AppealActions;
