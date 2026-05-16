/**
 * ThemeContext.tsx - سياق الثيم
 * إدارة الوضع الليلي/النهاري والاتجاه RTL
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import { storageService } from "@services/storage.service";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  isRTL: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeProvider — يوفر إدارة الثيم والاتجاه RTL
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // قراءة الثيم المخزن
  const [theme, setThemeState] = useState<Theme>(() => {
    return storageService.getTheme();
  });

  // تحديد الوضع الداكن
  const [isDark, setIsDark] = useState(() => {
    const stored = storageService.getTheme();
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // الاتجاه دائمًا RTL للتطبيق العربي
  const isRTL = true;

  // تطبيق الوضع الداكن على الصفحة
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      setIsDark(mediaQuery.matches);

      const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    } else {
      setIsDark(theme === "dark");
    }
  }, [theme]);

  // تطبيق كلاس الوضع الداكن
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // ضبط الاتجاه RTL دائمًا
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("dir", "rtl");
    root.setAttribute("lang", "ar");
  }, []);

  /**
   * تبديل الوضع
   */
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      storageService.setTheme(next);
      return next;
    });
  }, []);

  /**
   * تعيين الوضع
   */
  const handleSetTheme = useCallback((newTheme: Theme) => {
    storageService.setTheme(newTheme);
    setThemeState(newTheme);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        isRTL,
        toggleTheme,
        setTheme: handleSetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook مخصص لاستخدام سياق الثيم
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme يجب استخدامه داخل ThemeProvider");
  }
  return context;
}
