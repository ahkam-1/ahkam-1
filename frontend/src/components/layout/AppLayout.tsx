/**
 * AppLayout.tsx — التخطيط الرئيسي لنظام أحكم AHKAM
 * ============================================================
 * هيدر رسمي + شريط جانبي سيادي + منطقة محتوى بيضاء
 * كل الألوان عبر Tailwind classes (bg-ahkam-*)
 *
 * الهوية السيادية:
 *   primary:   #0F2B46 (Navy Blue)
 *   accent:    #10B981 (Emerald Green)
 *   background:#FFFFFF (White)
 * ============================================================
 */

import React, { type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileX,
  FileText,
  ShieldCheck,
  Settings,
  LogOut,
  Shield,
} from "lucide-react";

// ─── Navigation Links ────────────────────────────────
const navLinks = [
  { label: "لوحة التحكم", path: "/dashboard", icon: LayoutDashboard },
  { label: "المطالبات المرفوضة", path: "/claims/rejected", icon: FileX },
  { label: "تفاصيل المطالبة", path: "/claims/detail", icon: FileText },
  { label: "الفحص قبل الرفع", path: "/claims/precheck", icon: ShieldCheck },
  { label: "الإعدادات", path: "/settings", icon: Settings },
];

// ─── Props ───────────────────────────────────────────
interface AppLayoutProps {
  children: ReactNode;
}

// ─── Component ───────────────────────────────────────
export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();

  return (
    <div
      className="flex min-h-screen font-sans"
      dir="rtl"
    >
      {/* ════════════════════════════════════════════════
          SIDEBAR — شريط جانبي سيادي
         ════════════════════════════════════════════════ */}
      <aside
        className="fixed top-0 bottom-0 right-0 z-40 flex flex-col w-[260px] bg-ahkam-primary text-white"
      >
        {/* ── Brand Header ── */}
        <div
          className="flex items-center gap-3 px-5 h-16 border-b border-white/10"
        >
          {/* Shield Icon */}
          <div className="flex items-center justify-center rounded-lg w-9 h-9 bg-ahkam-accent">
            <Shield size={20} className="text-ahkam-primary" />
          </div>

          {/* Brand Text */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold leading-tight text-white">
                أحكم
              </span>
              <span className="text-[10px] font-bold leading-tight tracking-widest text-white/70">
                AHKAM
              </span>
            </div>
            <span className="text-[10px] leading-tight truncate text-white/70">
              نظام الامتثال الذكي للمطالبات الطبية
            </span>
          </div>
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={
                  "group flex items-center gap-3 rounded-lg transition-all duration-200 py-2.5 px-3.5 text-sm font-medium " +
                  (isActive
                    ? "bg-ahkam-accent text-white"
                    : "text-white/70 hover:text-white hover:bg-white/[0.08]")
                }
              >
                <Icon
                  size={20}
                  className={isActive ? "text-white" : "text-white/70"}
                  style={{ flexShrink: 0 }}
                />
                <span className="flex-1">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* ── Logout Button ── */}
        <div className="px-3 py-3 border-t border-white/10">
          <button
            className="flex items-center gap-3 rounded-lg transition-all duration-200 w-full py-2.5 px-3.5 text-white/70 hover:bg-red-500/15 hover:text-red-300"
          >
            <LogOut size={20} style={{ flexShrink: 0 }} />
            <span className="text-sm font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* ════════════════════════════════════════════════
          MAIN CONTENT AREA
         ════════════════════════════════════════════════ */}
      <div className="flex flex-col flex-1 min-h-screen mr-[260px]">
        {/* ── Top Header (64px) ── */}
        <header className="flex items-center justify-between px-6 h-16 bg-ahkam-primary text-white border-b border-white/10 shrink-0">
          {/* Right: Brand */}
          <div className="flex items-center gap-4">
            <h1 className="text-base font-bold text-white">أحكم</h1>
            <span className="text-sm text-white/70">
              نظام الامتثال الذكي للمطالبات الطبية
            </span>
          </div>

          {/* Left: User Avatar */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-full w-9 h-9 text-sm font-bold bg-ahkam-accent text-ahkam-primary">
              أ
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">مدير النظام</span>
              <span className="text-[10px] text-white/70">Ahkam.sa</span>
            </div>
          </div>
        </header>

        {/* ── Content Area ── */}
        <main className="flex-1 bg-ahkam-background p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
