/**
 * SettingsPage.tsx
 * صفحة الإعدادات
 * إعدادات العيادة، المستخدمين، التكاملات
 */

import React, { useState } from 'react';
import { Settings, Users, Building2, Link, Bell, Shield } from 'lucide-react';

const tabs = [
  { id: 'clinic', label: 'العيادة', icon: Building2 },
  { id: 'users', label: 'المستخدمين', icon: Users },
  { id: 'integrations', label: 'التكاملات', icon: Link },
  { id: 'notifications', label: 'الإشعارات', icon: Bell },
  { id: 'security', label: 'الأمان', icon: Shield },
];

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('clinic');

  return (
    <div className="space-y-6" dir="rtl">
      {/* العنوان */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">الإعدادات</h1>
        <p className="text-sm text-gray-500 mt-1">إدارة إعدادات المنصة والتكاملات</p>
      </div>

      <div className="flex gap-6">
        {/* الشريط الجانبي */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* المحتوى */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            {activeTab === 'clinic' && <ClinicSettings />}
            {activeTab === 'users' && <UsersSettings />}
            {activeTab === 'integrations' && <IntegrationsSettings />}
            {activeTab === 'notifications' && <NotificationsSettings />}
            {activeTab === 'security' && <SecuritySettings />}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- الإعدادات الفرعية ---

const ClinicSettings: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-lg font-semibold text-gray-900">إعدادات العيادة</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">اسم العيادة</label>
        <input type="text" defaultValue="عيادة الأسنان التخصصية" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">السجل التجاري</label>
        <input type="text" defaultValue="1010XXXXXX" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" dir="ltr" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">الرقم الضريبي</label>
        <input type="text" defaultValue="310XXXXXXXX" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" dir="ltr" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">رقم الترخيص</label>
        <input type="text" defaultValue="MG-XXXX-XX" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" dir="ltr" />
      </div>
    </div>
    <div className="flex justify-end">
      <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm">
        حفظ التغييرات
      </button>
    </div>
  </div>
);

const UsersSettings: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-900">المستخدمين</h2>
      <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm">
        + إضافة مستخدم
      </button>
    </div>
    <div className="text-center py-12 text-gray-500">
      <Users size={32} className="mx-auto mb-3 text-gray-300" />
      <p>قائمة المستخدمين ستظهر هنا</p>
    </div>
  </div>
);

const IntegrationsSettings: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-lg font-semibold text-gray-900">التكاملات</h2>
    <div className="space-y-4">
      {['NPHIES', 'نفيس (موحد)', 'نظام الفوترة', 'نظام المواعيد'].map((name) => (
        <div key={name} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-900">{name}</p>
            <p className="text-xs text-gray-500">غير متصل</p>
          </div>
          <button className="px-4 py-1.5 text-sm text-primary-600 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            ربط
          </button>
        </div>
      ))}
    </div>
  </div>
);

const NotificationsSettings: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-lg font-semibold text-gray-900">الإشعارات</h2>
    <div className="space-y-4">
      {[
        { label: 'إشعارات المطالبات المرفوضة', desc: 'إشعار عند رفع مطالبة مرفوضة جديدة' },
        { label: 'ردود شركات التأمين', desc: 'إشعار عند استلام رد على اعتراض' },
        { label: 'تنبيهات الفحص المسبق', desc: 'إشعار بنتائج الفحوصات' },
        { label: 'تقارير دورية', desc: 'إرسال تقارير أسبوعية عبر البريد' },
      ].map((item) => (
        <div key={item.label} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-900">{item.label}</p>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
          </label>
        </div>
      ))}
    </div>
  </div>
);

const SecuritySettings: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-lg font-semibold text-gray-900">الأمان</h2>
    <div className="space-y-4">
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-700 font-medium">🔒 التشفير مفعل</p>
        <p className="text-xs text-green-600 mt-1">جميع البيانات مشفرة عند النقل والتخزين</p>
      </div>
      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-sm font-medium text-gray-900">المصادقة الثنائية (2FA)</p>
        <p className="text-xs text-gray-500 mb-3">تفعيل المصادقة الثنائية لزيادة الأمان</p>
        <button className="px-4 py-1.5 text-sm text-primary-600 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
          تفعيل
        </button>
      </div>
      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-sm font-medium text-gray-900">سجل النشاط</p>
        <p className="text-xs text-gray-500 mb-3">مراجعة آخر الأنشطة على الحساب</p>
        <button className="px-4 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          عرض السجل
        </button>
      </div>
    </div>
  </div>
);

export default SettingsPage;
