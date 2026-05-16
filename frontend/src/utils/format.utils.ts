/**
 * format.utils.ts - أدوات التنسيق
 * تنسيق الأرقام والتواريخ والمبالغ المالية والنسب
 */

import { format as formatDateFns } from "date-fns";
import { ar } from "date-fns/locale";

// الأرقام العربية (الشرقية)
const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

// الأرقام الإنجليزية
const ENGLISH_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * تحويل الأرقام الإنجليزية إلى عربية
 * @param num الرقم أو النص المراد تحويله
 * @returns النص بالأرقام العربية
 */
export const toArabicNumbers = (num: number | string): string => {
  const str = num.toString();
  return str
    .split("")
    .map((char) => {
      const index = ENGLISH_DIGITS.indexOf(char);
      return index !== -1 ? ARABIC_DIGITS[index] : char;
    })
    .join("");
};

/**
 * تحويل الأرقام العربية إلى إنجليزية
 * @param num النص بالأرقام العربية
 * @returns النص بالأرقام الإنجليزية
 */
export const toEnglishNumbers = (num: string): string => {
  return num
    .split("")
    .map((char) => {
      const index = ARABIC_DIGITS.indexOf(char);
      return index !== -1 ? ENGLISH_DIGITS[index] : char;
    })
    .join("");
};

/**
 * تنسيق التاريخ
 * @param date التاريخ
 * @param format النمط المطلوب
 * @returns التاريخ المنسق
 */
export const formatDate = (
  date: Date | string | number,
  format: string = "dd/MM/yyyy"
): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  try {
    return formatDateFns(d, format, { locale: ar });
  } catch {
    return d.toLocaleDateString("ar-SA");
  }
};

/**
 * تنسيق التاريخ والوقت
 * @param date التاريخ
 * @returns التاريخ والوقت المنسق
 */
export const formatDateTime = (
  date: Date | string | number
): string => {
  return formatDate(date, "dd/MM/yyyy HH:mm");
};

/**
 * تنسيق التاريخ النسبي (منذ X دقيقة)
 * @param date التاريخ
 * @returns النص النسبي
 */
export const formatRelativeDate = (date: Date | string | number): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - new Date(d).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "الآن";
  if (diffMins < 60) return `منذ ${toArabicNumbers(diffMins)} دقيقة`;
  if (diffHours < 24) return `منذ ${toArabicNumbers(diffHours)} ساعة`;
  if (diffDays < 30) return `منذ ${toArabicNumbers(diffDays)} يوم`;
  return formatDate(d);
};

/**
 * تنسيق المبلغ المالي
 * @param amount المبلغ
 * @param currency العملة (افتراضي: ريال)
 * @returns المبلغ المنسق
 */
export const formatCurrency = (
  amount: number,
  currency: string = "ر.س"
): string => {
  const formatted = new Intl.NumberFormat("ar-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${formatted} ${currency}`;
};

/**
 * تنسيق النسبة المئوية
 * @param value القيمة
 * @param decimals عدد المنازل العشرية
 * @returns النسبة المنسقة
 */
export const formatPercentage = (
  value: number,
  decimals: number = 1
): string => {
  const fixed = value.toFixed(decimals);
  return `${toArabicNumbers(fixed)}٪`;
};

/**
 * تنسيق الرقم مع الفواصل
 * @param num الرقم
 * @returns الرقم المنسق
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat("ar-SA").format(num);
};

/**
 * تنسيق حجم الملف
 * @param bytes الحجم بالبايت
 * @returns الحجم المنسق
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "٠ بايت";
  const k = 1024;
  const sizes = ["بايت", "كيلوبايت", "ميجابايت", "جيجابايت"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = (bytes / Math.pow(k, i)).toFixed(2);
  return `${toArabicNumbers(size)} ${sizes[i]}`;
};

/**
 * تنسيق المدة الزمنية
 * @param minutes الدقائق
 * @returns المدة المنسقة
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${toArabicNumbers(Math.round(minutes))} دقيقة`;
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (mins === 0) return `${toArabicNumbers(hours)} ساعة`;
  return `${toArabicNumbers(hours)} ساعة و ${toArabicNumbers(mins)} دقيقة`;
};

/**
 * تنسيق رقم الهاتف السعودي
 * @param phone رقم الهاتف
 * @returns الرقم المنسق
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10 && cleaned.startsWith("05")) {
    return cleaned.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
  }
  return phone;
};
