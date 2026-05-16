/**
 * TopBar.tsx - الشريط العلوي
 * الإشعارات، البحث، تبديل الوضع، الملف الشخصي
 */

import React, { useState } from "react";
import {
  Bell,
  Moon,
  Sun,
  Search,
  LogOut,
  User,
  Keyboard,
  Settings,
  Shield,
} from "lucide-react";
import { useTheme } from "@context/ThemeContext";
import { useAuth } from "@hooks/useAuth";
import { useApp } from "@context/AppContext";

export function TopBar() {
  const { isDark, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { state } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur">
      {/* الشعار والعنوان */}
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Shield className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-sm font-bold leading-tight">أحكم</span>
          <span className="text-[10px] text-muted-foreground leading-tight">نظام الامتثال الذكي للمطالبات الطبية</span>
        </div>
      </div>

      {/* البحث */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="البحث في المطالبات... (Ctrl + K)"
            className="w-full rounded-lg border border-border bg-background py-2 pr-10 pl-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* الإجراءات */}
      <div className="flex items-center gap-2">
        {/* الاختصارات */}
        <button
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          title="اختصارات لوحة المفاتيح"
        >
          <Keyboard className="h-5 w-5" />
        </button>

        {/* تبديل الوضع */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          title={isDark ? "الوضع النهاري" : "الوضع الليلي"}
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* الإشعارات */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* قائمة الإشعارات */}
          {showNotifications && (
            <div className="absolute left-0 top-full z-50 mt-2 w-80 rounded-lg border border-border bg-card p-2 shadow-lg">
              <div className="mb-2 flex items-center justify-between border-b border-border pb-2 px-2">
                <span className="text-sm font-medium">الإشعارات</span>
                <span className="text-xs text-muted-foreground">
                  {unreadCount} غير مقروءة
                </span>
              </div>
              {state.notifications.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  لا توجد إشعارات
                </p>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-1">
                  {state.notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded px-3 py-2 text-sm ${
                        !n.read ? "bg-primary/5" : ""
                      }`}
                    >
                      <p className="font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {n.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* الملف الشخصي */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
          >
            <User className="h-4 w-4" />
          </button>

          {/* قائمة الملف الشخصي */}
          {showProfile && (
            <div className="absolute left-0 top-full z-50 mt-2 w-48 rounded-lg border border-border bg-card p-2 shadow-lg">
              <div className="border-b border-border px-3 py-2">
                <p className="text-sm font-medium">الملف الشخصي</p>
              </div>
              <button
                onClick={() => (window.location.href = "/settings")}
                className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Settings className="h-4 w-4" />
                الإعدادات
              </button>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-4 w-4" />
                تسجيل الخروج
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
