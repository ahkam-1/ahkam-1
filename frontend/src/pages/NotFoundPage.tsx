/**
 * NotFoundPage.tsx
 * صفحة 404 - الصفحة غير موجودة
 */

import React from 'react';
import { FileQuestion, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" dir="rtl">
      <div className="text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <FileQuestion size={40} className="text-gray-400" />
        </div>
        <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">الصفحة غير موجودة</h2>
        <p className="text-gray-500 mb-8 max-w-md">
          الصفحة التي تبحث عنها غير موجودة أو قد تم نقلها. تحقق من الرابط أو عد للصفحة الرئيسية.
        </p>
        <a
          href="#/"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          <Home size={18} />
          الصفحة الرئيسية
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
