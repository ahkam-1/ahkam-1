/**
 * Sidebar.tsx — الشريط الجانبي لنظام أحكم AHKAM
 * ============================================================
 * قائمة سيادية رسمية بألوان أحكم الموحدة:
 *   الخلفية:   bg-ahkam-primary  (#0F2B46)
 *   العنصر النشط: bg-ahkam-accent (#10B981)
 *   النص:      text-white
 *   الهوفر:    bg-ahkam-accent/20
 * ============================================================
 */

import React from "react";
import { NavLink } from "react-router-dom";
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
  { label: "تفاصيل المطالبة", path: "/claims/:id", icon: FileText },
  { label: "الفحص قبل الرفع", path: "/precheck", icon: ShieldCheck },
  { label: "الإعدادات", path: "/settings", icon: Settings },
];

// ─── Component ───────────────────────────────────────
export function Sidebar() {
  return (
    <aside
      className="fixed top-0 bottom-0 right-0 z-40 flex flex-col w-[260px] bg-ahkam-primary text-white"
      dir="rtl"
    >
      {/* ════════════════════════════════════════════════
          BRAND HEADER — شعار نصي سيادي
         ════════════════════════════════════════════════ */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
        {/* Shield Icon */}
        <div className="flex items-center justify-center rounded-lg w-9 h-9 bg-ahkam-accent">
          <Shield size={20} className="text-ahkam-primary" />
        </div>

        {/* Brand Text: أحكم + AHKAM + Tagline */}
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

      {/* ════════════════════════════════════════════════
          NAVIGATION — قائمة سيادية رسمية
         ════════════════════════════════════════════════ */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navLinks.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={
                "group flex items-center gap-3 rounded-md transition-all duration-200 py-3 px-4 text-sm " +
                "hover:bg-ahkam-accent/20"
              }
              style={({ isActive }: { isActive: boolean }) => ({
                backgroundColor: isActive ? "#10B981" : undefined,
                color: isActive ? "#FFFFFF" : undefined,
                fontWeight: isActive ? 600 : 400,
              })}
            >
              {({ isActive }: { isActive: boolean }) => (
                <>
                  <Icon
                    size={20}
                    className={isActive ? "text-white" : "text-white/70"}
                    style={{ flexShrink: 0 }}
                  />
                  <span
                    className="flex-1"
                    style={{
                      color: isActive ? "#FFFFFF" : undefined,
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* ════════════════════════════════════════════════
          LOGOUT BUTTON — تسجيل الخروج
         ════════════════════════════════════════════════ */}
      <div className="px-3 py-3 border-t border-white/10">
        <button
          className="flex items-center gap-3 rounded-md transition-all duration-200 w-full py-3 px-4 text-white/70 hover:text-white hover:bg-red-500/15 text-sm font-medium"
        >
          <LogOut size={20} style={{ flexShrink: 0 }} />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
