/**
 * Footer.tsx - التذييل
 * حقوق النشر وإصدار التطبيق
 */

import React from "react";
import { APP_NAME, APP_VERSION } from "@utils/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-6 py-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {APP_NAME} — AHKAM. جميع الحقوق محفوظة.
        </p>
        <p>Ahkam.sa — الإصدار {APP_VERSION}</p>
      </div>
    </footer>
  );
}
