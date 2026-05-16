/**
 * RTLWrapper.tsx - غلاف الاتجاه من اليمين لليسار
 * يطبق الاتجاه RTL على جميع الأبناء ويوفر سياق الاتجاه
 */

import React, { createContext, useContext, type ReactNode } from "react";
import "@styles/rtl.css";

interface RTLContextType {
  isRTL: boolean;
}

const RTLContext = createContext<RTLContextType>({ isRTL: true });

export function useRTL() {
  return useContext(RTLContext);
}

/**
 * RTLWrapper — غلاف يطبق الاتجاه RTL
 * جميع المكونات داخل هذا الغلاف ستكون باتجاه RTL
 */
export function RTLWrapper({ children }: { children: ReactNode }) {
  return (
    <RTLContext.Provider value={{ isRTL: true }}>
      <div dir="rtl" lang="ar" className="min-h-screen bg-background text-foreground">
        {children}
      </div>
    </RTLContext.Provider>
  );
}
