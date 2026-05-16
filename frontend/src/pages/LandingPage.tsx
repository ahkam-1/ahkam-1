/**
 * LandingPage.tsx
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * صفحة الهبوط — Ahkam.sa
 * أحكم — نظام الامتثال الذكي للمطالبات الطبية
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * ألوان الهوية السيادية:
 *   Navy:       #0F2B46
 *   Emerald:    #10B981
 *   White:      #FFFFFF
 *   Slate-50:   #F8FAFC
 *   Slate-100:  #F1F5F9
 *   Slate-200:  #E2E8F0
 *   Slate-400:  #94A3B8
 *   Slate-600:  #475569
 *   Slate-900:  #0F172A
 */

import React, { useState } from "react";
import {
  ShieldCheck,
  FileSearch,
  MessageSquare,
  Shield,
  Wallet,
  Play,
  Check,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";

// ─── Colors ──────────────────────────────────────────
const NAVY = "#0F2B46";
const EMERALD = "#10B981";
const EMERALD_HOVER = "#059669";
const WHITE = "#FFFFFF";
const SLATE_50 = "#F8FAFC";
const SLATE_100 = "#F1F5F9";
const SLATE_200 = "#E2E8F0";
const SLATE_300 = "#CBD5E1";
const SLATE_400 = "#94A3B8";
const SLATE_500 = "#64748B";
const SLATE_600 = "#475569";
const SLATE_700 = "#334155";
const SLATE_800 = "#1E293B";
const SLATE_900 = "#0F172A";

// ─── Navigation ──────────────────────────────────────
const navLinks = [
  { label: "الميزات", href: "#features" },
  { label: "كيف يعمل", href: "#how-it-works" },
  { label: "الأسعار", href: "#pricing" },
];

// ─── Features ────────────────────────────────────────
const features = [
  {
    icon: FileSearch,
    title: "تحليل الرفض",
    description:
      "تحليل ذكي لأسباب رفض المطالبات باستخدام الذكاء الاصطناعي. حدد السبب الجذري في ثوانٍ بدلاً من ساعات.",
  },
  {
    icon: MessageSquare,
    title: "خطاب الاعتراض",
    description:
      "توليد خطابات اعتراض احترافية ومخصصة لكل شركة تأمين. احصل على أفضل فرصة للموافقة.",
  },
  {
    icon: Shield,
    title: "الفحص قبل الرفع",
    description:
      "تحقق من صحة الأكواد والمستندات قبل رفع المطالبة لنفيس وNPHIES. تجنب الرفض قبل حدوثه.",
  },
  {
    icon: Wallet,
    title: "حماية الإيرادات",
    description:
      "راقب أداء المطالبات وتحليل الشركات الأكثر رفضًا. حافظ على إيرادات عيادتك.",
  },
];

// ─── How It Works ────────────────────────────────────
const steps = [
  { num: "١", title: "ارفع المطالبة", desc: "PDF, Excel, أو صور — يدعم جميع الصيغ" },
  { num: "٢", title: "تحليل ذكي", desc: "تحديد السبب الجذري والمستندات الناقصة" },
  { num: "٣", title: "تصحيح ورفع", desc: "إصلاح الأخطاء والرفع بثقة عالية" },
];

// ─── Pricing ─────────────────────────────────────────
const plans = [
  {
    name: "المجانية",
    price: "٠",
    period: "ريال/شهر",
    description: "للعيادات الصغيرة",
    features: ["٥٠ مطالبة/شهر", "تحليل الرفض الأساسي", "فحص قبل الرفع", "دعم عبر البريد"],
    cta: "ابدأ مجانًا",
    highlighted: false,
  },
  {
    name: "الاحترافية",
    price: "٢٩٩",
    period: "ريال/شهر",
    description: "للعيادات المتوسطة",
    features: [
      "مطالبات غير محدودة",
      "تحليل AI متقدم",
      "خطابات اعتراض مخصصة",
      "فحص قبل الرفع",
      "تقارير وتحليلات",
      "دعم فني مباشر",
    ],
    cta: "اشترك الآن",
    highlighted: true,
  },
  {
    name: "المؤسسات",
    price: "تواصل معنا",
    period: "",
    description: "للمجمعات الطبية",
    features: [
      "كل ما في الاحترافية",
      "عدة فروع",
      "تكامل مع أنظمة ERP",
      "API كامل",
      "مدير حساب مخصص",
      "تدريب فريق",
    ],
    cta: "اطلب عرض",
    highlighted: false,
  },
];

// ─── Component ───────────────────────────────────────
export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  // ── Reusable Styles ──
  const btnPrimary: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "14px 32px",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    backgroundColor: EMERALD,
    color: WHITE,
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const btnSecondary: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "14px 32px",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    backgroundColor: "transparent",
    color: NAVY,
    border: `2px solid ${NAVY}`,
    cursor: "pointer",
    transition: "all 0.2s",
  };

  return (
    <div dir="rtl" style={{ fontFamily: "IBM Plex Sans Arabic, sans-serif" }}>
      {/* ═══════════════════════════════════════════
          HEADER
         ═══════════════════════════════════════════ */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: WHITE,
          borderBottom: `1px solid ${SLATE_200}`,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: EMERALD,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldCheck size={22} style={{ color: NAVY }} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: NAVY }}>
                  أحكم
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: SLATE_400,
                    letterSpacing: 2,
                  }}
                >
                  AHKAM
                </span>
              </div>
              <span style={{ fontSize: 10, color: SLATE_400 }}>
                نظام الامتثال الذكي للمطالبات الطبية
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
            className="hidden md:flex"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: SLATE_600,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.15s",
                  padding: 0,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = NAVY)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = SLATE_600)
                }
              >
                {link.label}
              </button>
            ))}
            <button
              style={{
                ...btnPrimary,
                padding: "10px 24px",
                fontSize: 14,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = EMERALD_HOVER)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = EMERALD)
              }
            >
              اطلب تجربة مجانية
              <ArrowLeft size={16} />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              color: NAVY,
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden"
            style={{
              padding: "16px 24px",
              borderTop: `1px solid ${SLATE_200}`,
              backgroundColor: WHITE,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: SLATE_600,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "right",
                  padding: "8px 0",
                }}
              >
                {link.label}
              </button>
            ))}
            <button style={{ ...btnPrimary, justifyContent: "center" }}>
              اطلب تجربة مجانية
              <ArrowLeft size={16} />
            </button>
          </div>
        )}
      </header>

      {/* ═══════════════════════════════════════════
          HERO SECTION
         ═══════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: SLATE_50,
          padding: "100px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 20,
              backgroundColor: "#D1FAE5",
              color: "#15803D",
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 28,
            }}
          >
            <ShieldCheck size={14} />
            منصة سيادية معتمدة — STC Cloud
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              color: NAVY,
              lineHeight: 1.3,
              marginBottom: 20,
            }}
          >
            حل سيادي لامتثال
            <br />
            المطالبات الطبية
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: SLATE_500,
              lineHeight: 1.8,
              maxWidth: 640,
              margin: "0 auto 40px",
            }}
          >
            أحكم يساعد العيادات على تحليل الرفض ومنع الأخطاء قبل الرفع لنفيس
            وNPHIES. حافظ على إيراداتك مع نظام امتثال ذكي سيادي.
          </p>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <button
              style={btnPrimary}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = EMERALD_HOVER)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = EMERALD)
              }
            >
              اطلب تجربة مجانية
              <ArrowLeft size={16} />
            </button>
            <button
              style={btnSecondary}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = NAVY;
                e.currentTarget.style.color = WHITE;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = NAVY;
              }}
              onClick={() => scrollTo("#how-it-works")}
            >
              <Play size={16} />
              شاهد كيف يعمل
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES SECTION
         ═══════════════════════════════════════════ */}
      <section
        id="features"
        style={{
          backgroundColor: WHITE,
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: EMERALD,
                letterSpacing: 1,
              }}
            >
              الميزات
            </span>
            <h2
              style={{
                fontSize: "clamp(24px, 4vw, 36px)",
                fontWeight: 800,
                color: NAVY,
                marginTop: 12,
                marginBottom: 16,
              }}
            >
              كل ما تحتاجه لإدارة المطالبات
            </h2>
            <p
              style={{
                fontSize: 16,
                color: SLATE_500,
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              أدوات متكاملة تغطي كامل دورة حياة المطالبة من الفحص قبل الرفع حتى
              الاعتراض على الرفض
            </p>
          </div>

          {/* Features Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {features.map((feature) => (
              <div
                key={feature.title}
                style={{
                  padding: 32,
                  borderRadius: 12,
                  backgroundColor: SLATE_50,
                  border: `1px solid ${SLATE_200}`,
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = EMERALD;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 24px rgba(15, 43, 70, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = SLATE_200;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: EMERALD,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  <feature.icon size={24} style={{ color: WHITE }} />
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: NAVY,
                    marginBottom: 10,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: SLATE_500,
                    lineHeight: 1.7,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS + VIDEO
         ═══════════════════════════════════════════ */}
      <section
        id="how-it-works"
        style={{
          backgroundColor: SLATE_50,
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: EMERALD,
                letterSpacing: 1,
              }}
            >
              كيف يعمل
            </span>
            <h2
              style={{
                fontSize: "clamp(24px, 4vw, 36px)",
                fontWeight: 800,
                color: NAVY,
                marginTop: 12,
              }}
            >
              ثلاث خطوات للامتثال
            </h2>
          </div>

          {/* Steps */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 32,
              marginBottom: 80,
            }}
          >
            {steps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    backgroundColor: NAVY,
                    color: WHITE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 800,
                    margin: "0 auto 20px",
                    fontFamily: "IBM Plex Sans Arabic",
                  }}
                >
                  {step.num}
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: NAVY,
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: SLATE_500,
                    lineHeight: 1.6,
                  }}
                >
                  {step.desc}
                </p>
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:block"
                    style={{
                      position: "absolute",
                      top: 32,
                      left: -16,
                      width: 32,
                      height: 2,
                      backgroundColor: SLATE_300,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Video Placeholder */}
          <div
            style={{
              maxWidth: 800,
              margin: "0 auto",
              aspectRatio: "16/9",
              backgroundColor: SLATE_200,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              cursor: "pointer",
              border: `2px dashed ${SLATE_300}`,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = EMERALD;
              e.currentTarget.style.backgroundColor = SLATE_100;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = SLATE_300;
              e.currentTarget.style.backgroundColor = SLATE_200;
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                backgroundColor: WHITE,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <Play size={28} style={{ color: NAVY, marginRight: -2 }} />
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: SLATE_700,
                }}
              >
                شاهد أحكم في عمله
              </p>
              <p style={{ fontSize: 13, color: SLATE_400, marginTop: 4 }}>
                فيديو توضيحي — ٢ دقيقة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PRICING SECTION
         ═══════════════════════════════════════════ */}
      <section
        id="pricing"
        style={{
          backgroundColor: WHITE,
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: EMERALD,
                letterSpacing: 1,
              }}
            >
              الأسعار
            </span>
            <h2
              style={{
                fontSize: "clamp(24px, 4vw, 36px)",
                fontWeight: 800,
                color: NAVY,
                marginTop: 12,
                marginBottom: 16,
              }}
            >
              اختر الخطة المناسبة
            </h2>
            <p
              style={{
                fontSize: 16,
                color: SLATE_500,
                maxWidth: 440,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              خطط مرنة تناسب كل حجم عيادة. قم بالترقية أو الإلغاء في أي وقت.
            </p>
          </div>

          {/* Plans Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
              alignItems: "start",
            }}
          >
            {plans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  padding: "32px 28px",
                  borderRadius: 16,
                  backgroundColor: plan.highlighted ? NAVY : WHITE,
                  border: `2px solid ${plan.highlighted ? NAVY : SLATE_200}`,
                  position: "relative",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (!plan.highlighted) {
                    e.currentTarget.style.borderColor = SLATE_300;
                    e.currentTarget.style.boxShadow =
                      "0 8px 24px rgba(0,0,0,0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!plan.highlighted) {
                    e.currentTarget.style.borderColor = SLATE_200;
                    e.currentTarget.style.boxShadow = "none";
                  }
                }}
              >
                {/* Popular Badge */}
                {plan.highlighted && (
                  <div
                    style={{
                      position: "absolute",
                      top: -13,
                      left: "50%",
                      transform: "translateX(-50%)",
                      padding: "4px 16px",
                      borderRadius: 20,
                      backgroundColor: EMERALD,
                      color: WHITE,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    الأكثر شيوعًا
                  </div>
                )}

                {/* Plan Name */}
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: plan.highlighted ? WHITE : NAVY,
                    marginBottom: 4,
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: plan.highlighted ? "rgba(255,255,255,0.6)" : SLATE_400,
                    marginBottom: 20,
                  }}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 6,
                    marginBottom: 24,
                  }}
                >
                  <span
                    style={{
                      fontSize: 36,
                      fontWeight: 800,
                      color: plan.highlighted ? WHITE : NAVY,
                    }}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      style={{
                        fontSize: 14,
                        color: plan.highlighted
                          ? "rgba(255,255,255,0.5)"
                          : SLATE_400,
                      }}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontSize: 14,
                        color: plan.highlighted
                          ? "rgba(255,255,255,0.85)"
                          : SLATE_600,
                      }}
                    >
                      <Check
                        size={16}
                        style={{
                          color: plan.highlighted ? EMERALD : "#22C55E",
                          flexShrink: 0,
                        }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  style={{
                    width: "100%",
                    padding: "12px 24px",
                    borderRadius: 10,
                    fontSize: 15,
                    fontWeight: 700,
                    backgroundColor: plan.highlighted ? EMERALD : WHITE,
                    color: plan.highlighted ? WHITE : NAVY,
                    border: plan.highlighted
                      ? "none"
                      : `2px solid ${SLATE_200}`,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (plan.highlighted) {
                      e.currentTarget.style.backgroundColor = EMERALD_HOVER;
                    } else {
                      e.currentTarget.style.backgroundColor = NAVY;
                      e.currentTarget.style.color = WHITE;
                      e.currentTarget.style.borderColor = NAVY;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (plan.highlighted) {
                      e.currentTarget.style.backgroundColor = EMERALD;
                    } else {
                      e.currentTarget.style.backgroundColor = WHITE;
                      e.currentTarget.style.color = NAVY;
                      e.currentTarget.style.borderColor = SLATE_200;
                    }
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA BANNER
         ═══════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: NAVY,
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 4vw, 32px)",
              fontWeight: 800,
              color: WHITE,
              marginBottom: 16,
              lineHeight: 1.4,
            }}
          >
            ابدأ بحماية إيرادات عيادتك اليوم
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            انضم لأكثر من 200 عيادة تستخدم أحكم لإدارة مطالباتها بذكاء واحترافية
          </p>
          <button
            style={{
              ...btnPrimary,
              padding: "16px 40px",
              fontSize: 16,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = EMERALD_HOVER)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = EMERALD)
            }
          >
            اطلب تجربة مجانية — ١٤ يوم
            <ArrowLeft size={18} />
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
         ═══════════════════════════════════════════ */}
      <footer
        style={{
          backgroundColor: SLATE_900,
          padding: "48px 24px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 40,
              marginBottom: 40,
            }}
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    backgroundColor: EMERALD,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShieldCheck size={18} style={{ color: NAVY }} />
                </div>
                <div>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: WHITE,
                    }}
                  >
                    أحكم
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      color: SLATE_500,
                      marginRight: 6,
                      letterSpacing: 1,
                    }}
                  >
                    AHKAM
                  </span>
                </div>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: SLATE_400,
                  lineHeight: 1.7,
                }}
              >
                نظام الامتثال الذكي للمطالبات الطبية. فحص قبل الرفع، تحليل
                الرفض، وحماية الإيرادات.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: WHITE,
                  marginBottom: 16,
                }}
              >
                المنتج
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {["تحليل الرفض", "خطاب الاعتراض", "الفحص قبل الرفع", "حماية الإيرادات"].map(
                  (item) => (
                    <li key={item}>
                      <span
                        style={{
                          fontSize: 13,
                          color: SLATE_400,
                          cursor: "pointer",
                          transition: "color 0.15s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = WHITE)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = SLATE_400)
                        }
                      >
                        {item}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: WHITE,
                  marginBottom: 16,
                }}
              >
                الشركة
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {["من نحن", "المدونة", "الوظائف", "اتصل بنا"].map((item) => (
                  <li key={item}>
                    <span
                      style={{
                        fontSize: 13,
                        color: SLATE_400,
                        cursor: "pointer",
                        transition: "color 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = WHITE)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = SLATE_400)
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: WHITE,
                  marginBottom: 16,
                }}
              >
                قانوني
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {[
                  "شروط الاستخدام",
                  "سياسة الخصوصية",
                  "الامتثال السيادي",
                ].map((item) => (
                  <li key={item}>
                    <span
                      style={{
                        fontSize: 13,
                        color: SLATE_400,
                        cursor: "pointer",
                        transition: "color 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = WHITE)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = SLATE_400)
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div
            style={{
              borderTop: `1px solid ${SLATE_800}`,
              paddingTop: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <p style={{ fontSize: 12, color: SLATE_500 }}>
              &copy; {new Date().getFullYear()} أحكم AHKAM. جميع الحقوق محفوظة.
            </p>
            <p style={{ fontSize: 12, color: SLATE_600 }}>
              Ahkam.sa — منصة سيادية على STC Cloud
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
