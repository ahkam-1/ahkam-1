/**
 * LoginPage.tsx
 * صفحة تسجيل الدخول
 * RTL مع تصميم منقسم (صورة/نموذج)
 */

import React, { useState } from 'react';
import { Shield, Eye, EyeOff, LogIn } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    // TODO: ربط بـ auth.service
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen flex" dir="rtl">
      {/* الجانب الأيمن - الشعار والمعلومات */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 items-center justify-center text-white p-12">
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">أحكم AHKAM</h1>
          <p className="text-lg text-primary-100 mb-8">
            نظام الامتثال الذكي للمطالبات الطبية — فحص قبل الرفع، تحليل الرفض، وحماية الإيرادات
          </p>
          <div className="space-y-3 text-right text-primary-100">
            <p>✓ تحليل أسباب الرفض تلقائيًا</p>
            <p>✓ توليد خطابات الاعتراض</p>
            <p>✓ فحص المطالبات قبل الرفع</p>
          </div>
        </div>
      </div>

      {/* الجانب الأيسر - نموذج تسجيل الدخول */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* الشعار للشاشات الصغيرة */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">أحكم AHKAM</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-1">تسجيل الدخول</h2>
            <p className="text-sm text-gray-500 mb-6">أدخل بيانات حسابك للوصول للمنصة</p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@clinic.sa"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent pl-12"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                  تذكرني
                </label>
                <a href="#" className="text-sm text-primary-600 hover:text-primary-700">
                  نسيت كلمة المرور؟
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn size={18} />
                    تسجيل الدخول
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            منصة سيادية آمنة - جميع البيانات محمية
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
