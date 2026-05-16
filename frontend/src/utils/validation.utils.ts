/**
 * validation.utils.ts - أدوات التحقق والمصادقة
 * التحقق من صحة المدخلات والبيانات
 */

import { z } from "zod";

/**
 * نمط رقم الهوية السعودية
 * @param id رقم الهوية
 * @returns true إذا كان صحيحًا
 */
export const isValidSaudiId = (id: string): boolean => {
  if (!id || id.length !== 10) return false;
  if (!/^\d{10}$/.test(id)) return false;
  // خوارزمية التحقق من رقم الهوية السعودية
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const digit = parseInt(id[i], 10);
    if (i % 2 === 0) {
      const doubled = digit * 2;
      sum += doubled > 9 ? doubled - 9 : doubled;
    } else {
      sum += digit;
    }
  }
  return sum % 10 === 0;
};

/**
 * التحقق من رقم الإقامة
 * @param iqama رقم الإقامة
 * @returns true إذا كان صحيحًا
 */
export const isValidIqama = (iqama: string): boolean => {
  return /^2\d{9}$/.test(iqama) && iqama.length === 10;
};

/**
 * التحقق من رقم الهاتف السعودي
 * @param phone رقم الهاتف
 * @returns true إذا كان صحيحًا
 */
export const isValidSaudiPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, "");
  return /^05\d{8}$/.test(cleaned);
};

/**
 * التحقق من البريد الإلكتروني
 * @param email البريد الإلكتروني
 * @returns true إذا كان صحيحًا
 */
export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * التحقق من رقم المطالبة
 * @param claimNumber رقم المطالبة
 * @returns true إذا كان صحيحًا
 */
export const isValidClaimNumber = (claimNumber: string): boolean => {
  return /^[A-Za-z0-9\-]{5,30}$/.test(claimNumber);
};

// ============================================
// Zod Schemas للتحقق
// ============================================

/**
 * Schema تسجيل الدخول
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("البريد الإلكتروني غير صالح"),
  password: z
    .string()
    .min(6, "كلمة المرور يجب أن تكون ٦ أحرف على الأقل"),
  rememberMe: z.boolean().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Schema رفع الملفات
 */
export const uploadSchema = z.object({
  files: z
    .array(z.instanceof(File))
    .min(1, "يجب اختيار ملف واحد على الأقل"),
  insurancePayer: z.string().min(1, "شركة التأمين مطلوبة"),
  claimType: z.enum(["inpatient", "outpatient", "pharmacy", "dental"]),
  notes: z.string().optional(),
});

export type UploadInput = z.infer<typeof uploadSchema>;

/**
 * Schema بيانات الاعتراض
 */
export const appealSchema = z.object({
  templateId: z.string().min(1, "القالب مطلوب"),
  customizations: z.object({
    introduction: z.string().optional(),
    justification: z.string().min(1, "التبرير مطلوب"),
    conclusion: z.string().optional(),
  }),
  attachments: z.array(z.string()).optional(),
});

export type AppealInput = z.infer<typeof appealSchema>;

/**
 * Schema الفحص المسبق
 */
export const precheckSchema = z.object({
  claimData: z.object({
    patientId: z.string().min(1, "رقم المريض مطلوب"),
    provider: z.string().min(1, "مقدم الخدمة مطلوب"),
    serviceDate: z.string().min(1, "تاريخ الخدمة مطلوب"),
    diagnosisCodes: z.array(z.string()).min(1, "كود التشخيص مطلوب"),
    procedureCodes: z.array(z.string()).min(1, "كود الإجراء مطلوب"),
    estimatedAmount: z.number().min(0, "المبلغ يجب أن يكون موجبًا"),
  }),
  documents: z.array(z.string()).optional(),
});

export type PrecheckInput = z.infer<typeof precheckSchema>;

/**
 * Schema إعدادات المستخدم
 */
export const settingsSchema = z.object({
  fullName: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  phone: z.string().regex(/^05\d{8}$/, "رقم الهاتف غير صالح"),
  language: z.enum(["ar", "en"]).default("ar"),
  theme: z.enum(["light", "dark", "system"]).default("light"),
  notifications: z.object({
    email: z.boolean().default(true),
    push: z.boolean().default(true),
    sms: z.boolean().default(false),
  }),
});

export type SettingsInput = z.infer<typeof settingsSchema>;
