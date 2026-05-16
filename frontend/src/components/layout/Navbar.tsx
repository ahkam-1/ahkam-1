/**
 * Navbar.tsx — الشريط العلوي لنظام أحكم AHKAM
 * ============================================================
 * تصميم سيادي رسمي:
 *   خلفية:     #0F2B46 (Navy Blue)
 *   نص:        #FFFFFF (White)
 *   ارتفاع:    64px
 * ============================================================
 */

import React from "react";
import { LogOut, Shield } from "lucide-react";

// ─── Brand Colors ────────────────────────────────────
const NAVY = "#0F2B46";
const EMERALD = "#10B981";
const WHITE = "#FFFFFF";
const WHITE_70 = "rgba(255,255,255,0.70)";
const WHITE_10 = "rgba(255,255,255,0.10)";

// ─── Props ───────────────────────────────────────────
interface NavbarProps {
  onLogout?: () => void;
}

// ─── Component ───────────────────────────────────────
export function Navbar({ onLogout }: NavbarProps) {
  return (
    <header
      className="flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-50"
      style={{
        height: 64,
        backgroundColor: NAVY,
        borderBottom: `1px solid ${WHITE_10}`,
        fontFamily: "'IBM Plex Sans Arabic', sans-serif",
      }}
    >
      {/* ═══ Right: Brand Identity ═══ */}
      <div className="flex items-center gap-3">
        {/* Shield Icon */}
        <div
          className="flex items-center justify-center rounded-lg"
          style={{
            width: 36,
            height: 36,
            backgroundColor: EMERALD,
          }}
        >
          <Shield size={20} style={{ color: NAVY }} />
        </div>

        {/* Text: AHKAM + أحكم + Tagline */}
        <div className="flex items-center gap-3">
          <span className="text-base font-bold leading-tight" style={{ color: WHITE }}>
            أحكم
          </span>
          <span
            className="text-[10px] font-bold leading-tight tracking-widest"
            style={{ color: WHITE_70 }}
          >
            AHKAM
          </span>
          <span
            className="text-[10px] leading-tight hidden sm:inline"
            style={{ color: WHITE_70 }}
          >
            نظام الامتثال الذكي للمطالبات الطبية
          </span>
        </div>
      </div>

      {/* ═══ Left: Logout Button ═══ */}
      <button
        onClick={onLogout}
        className="flex items-center gap-2 rounded-lg transition-all duration-200"
        style={{
          padding: "8px 16px",
          color: WHITE_70,
          backgroundColor: "transparent",
          cursor: "pointer",
          fontFamily: "'IBM Plex Sans Arabic', sans-serif",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.15)";
          e.currentTarget.style.color = "#FCA5A5";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.color = WHITE_70;
        }}
      >
        <span className="text-sm font-medium">تسجيل الخروج</span>
        <LogOut size={18} style={{ flexShrink: 0 }} />
      </button>
    </header>
  );
}

export default Navbar;
