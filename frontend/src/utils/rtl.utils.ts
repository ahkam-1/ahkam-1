/**
 * rtl.utils.ts - أدوات دعم الاتجاه من اليمين لليسار (RTL)
 * التطبيق عربي بالكامل، لذا هذه الأدوات تضمن اتساق الاتجاه
 */

/**
 * التحقق مما إذا كان الاتجاه RTL
 * @returns true دائمًا لأن التطبيق عربي
 */
export const isRTL = (): boolean => true;

/**
 * الحصول على اتجاه النص
 * @returns 'rtl' دائمًا
 */
export const getDirection = (): "rtl" | "ltr" => "rtl" as const;

/**
 * الحصول على محاور المحاذاة للاتجاه RTL
 * @returns كائن يحتوي على نقاط البداية والنهاية
 */
export const getAlign = (): { start: "right"; end: "left" } => ({
  start: "right" as const,
  end: "left" as const,
});

/**
 * الحصول على خصائص الاتجاه للتنسيقات
 * @returns كائن يحتوي على خصائص CSS للاتجاه RTL
 */
export const getRTLStyles = () => ({
  direction: "rtl" as const,
  textAlign: "right" as const,
});

/**
 * عكس الموضع الأفقي للعناصر
 * تُستخدم لعكس المواقع عند الانتقال من LTR إلى RTL
 * @param value قيمة الموضع
 * @returns القيمة المعكوسة
 */
export const flipPosition = (value: "left" | "right"): "left" | "right" =>
  value === "left" ? "right" : "left";

/**
 * تطبيق فئة الانعكاس على الأيقونات التي تحتاج للانعكاس في RTL
 * @param needsFlip هل الأيقونة تحتاج انعكاس؟
 * @returns اسم الفئة
 */
export const getFlipClass = (needsFlip: boolean = true): string =>
  needsFlip ? "icon-flip-rtl" : "";

/**
 * تنسيق السهم في RTL
 * @param direction اتجاه السهم
 * @returns الاتجاه المنسق
 */
export const getArrowDirection = (
  direction: "prev" | "next"
): "right" | "left" => {
  return direction === "prev" ? "right" : "left";
};

/**
 * الحصول على خصائص Flexbox للاتجاه RTL
 * @returns خصائص الاتجاه
 */
export const getFlexDirection = (): {
  row: "row-reverse";
  rowReverse: "row";
} => ({
  row: "row-reverse",
  rowReverse: "row",
});

/**
 * تحويل هوامش CSS للاتجاه RTL
 * @param marginStart الهامش البدائي
 * @param marginEnd الهامش النهائي
 * @returns كائن الهوامش
 */
export const getLogicalMargins = (
  marginStart?: string,
  marginEnd?: string
): { marginRight?: string; marginLeft?: string } => ({
  ...(marginStart ? { marginRight: marginStart } : {}),
  ...(marginEnd ? { marginLeft: marginEnd } : {}),
});
