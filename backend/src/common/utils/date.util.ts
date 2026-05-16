/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف date.util.ts — أدوات التاريخ والوقت
 * Date & Time Utilities
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * دوال مساعدة للتعامل مع التواريخ:
 *   • التنسيق بالمعيار السعودي (هجري وميلادي)
 *   • تحويل المناطق الزمنية (AST — Arabia Standard Time)
 *   • حساب الفروقات الزمنية
 *   • التحقق من صلاحية التواريخ
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/**
 * المنطقة الزمنية السعودية
 */
export const SAUDI_TIMEZONE = 'Asia/Riyadh';

/**
 * تنسيق التاريخ السعودي الميلادي
 * مثال: "15/03/2025"
 */
export const SAUDI_DATE_FORMAT = 'DD/MM/YYYY';

/**
 * تنسيق التاريخ السعودي الميلادي مع الوقت
 * مثال: "15/03/2025 02:30 م"
 */
export const SAUDI_DATETIME_FORMAT = 'DD/MM/YYYY hh:mm a';

/**
 * يُرجع التاريخ الحالي بالمنطقة الزمنية السعودية
 */
export function nowInRiyadh(): Date {
  return new Date(
    new Date().toLocaleString('en-US', { timeZone: SAUDI_TIMEZONE }),
  );
}

/**
 * يُنسق تاريخاً بالتنسيق السعودي الميلادي
 * @param date — التاريخ
 * @param includeTime — تضمين الوقت
 * @returns النص المنسق
 *
 * @example
 * formatSaudiDate(new Date('2025-03-15')) // "15/03/2025"
 * formatSaudiDate(new Date(), true)        // "15/03/2025 02:30 م"
 */
export function formatSaudiDate(date: Date, includeTime = false): string {
  const d = new Date(date.toLocaleString('en-US', { timeZone: SAUDI_TIMEZONE }));

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  let result = `${day}/${month}/${year}`;

  if (includeTime) {
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const period = hours >= 12 ? 'م' : 'ص';
    hours = hours % 12 || 12;
    result += ` ${String(hours).padStart(2, '0')}:${minutes} ${period}`;
  }

  return result;
}

/**
 * يُرجع بداية اليوم (00:00:00) بتوقيت السعودية
 */
export function startOfDayInRiyadh(date: Date = new Date()): Date {
  const d = new Date(date.toLocaleString('en-US', { timeZone: SAUDI_TIMEZONE }));
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * يُرجع نهاية اليوم (23:59:59) بتوقيت السعودية
 */
export function endOfDayInRiyadh(date: Date = new Date()): Date {
  const d = new Date(date.toLocaleString('en-US', { timeZone: SAUDI_TIMEZONE }));
  d.setHours(23, 59, 59, 999);
  return d;
}

/**
 * يحسب الفرق بالأيام بين تاريخين
 */
export function daysBetween(start: Date, end: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((end.getTime() - start.getTime()) / msPerDay);
}

/**
 * يتحقق مما إذا كان التاريخ ضمن فترة زمنية معينة
 * @param date — التاريخ المراد التحقق منه
 * @param days — عدد الأيام المسموح بها
 * @returns true إذا كان التاريخ ضمن الفترة
 */
export function isWithinDays(date: Date, days: number): boolean {
  const diffMs = Date.now() - date.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays <= days;
}

/**
 * يُرجع التاريخ بصيغة ISO مع المنطقة الزمنية السعودية
 * مُفيد لتخزين التواريخ في PostgreSQL
 */
export function toISOSaudi(date: Date): string {
  return new Date(
    date.toLocaleString('en-US', { timeZone: SAUDI_TIMEZONE }),
  ).toISOString();
}

/**
 * يُرجع رقم الربع السنوي (1-4) لتاريخ معين
 * مُفيد للتقارير الفصلية
 */
export function getQuarter(date: Date = new Date()): number {
  return Math.floor(date.getMonth() / 3) + 1;
}

/**
 * يُرجع سنة التاريخ الهجري (تقريب)
 * TODO: استبدال بحساب هجري دقيق عبر مكتبة moment-hijri أو similar
 */
export function getHijriYearApproximate(gregorianDate: Date = new Date()): number {
  // تقريب بسيط: الفرق ~579 سنوات
  return gregorianDate.getFullYear() - 579;
}
