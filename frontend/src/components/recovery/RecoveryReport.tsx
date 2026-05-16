/**
 * RecoveryReport.tsx
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * مكون تقرير الاسترداد — Recovery Report
 * أحكم AHKAM — نظام الامتثال الذكي للمطالبات الطبية
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * يعرض:
 *   • عدد المطالبات المرفوضة
 *   • إجمالي المبالغ
 *   • المبالغ القابلة للاسترداد
 *   • المبالغ المستردة
 *   • أكثر أسباب الرفض
 *   • توصيات أحكم
 *
 * ألوان الهوية:
 *   Navy:    #0F2B46
 *   Emerald: #10B981
 *   White:   #FFFFFF
 */

import React, { useState } from "react";
import {
  AlertTriangle,
  Wallet,
  Coins,
  TrendingUp,
  BarChart3,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ─── Colors ──────────────────────────────────────────
const NAVY = "#0F2B46";
const EMERALD = "#10B981";
const WHITE = "#FFFFFF";
const GRAY_50 = "#F8FAFC";
const GRAY_100 = "#F1F5F9";
const GRAY_200 = "#E2E8F0";
const GRAY_300 = "#CBD5E1";
const GRAY_400 = "#94A3B8";
const GRAY_500 = "#64748B";
const GRAY_600 = "#475569";
const GRAY_900 = "#0F172A";
const AMBER_500 = "#F59E0B";
const RED_500 = "#EF4444";
const RED_50 = "#FEF2F2";
const GREEN_50 = "#ECFDF5";
const GREEN_500 = "#22C55E";
const BLUE_50 = "#EFF6FF";
const BLUE_500 = "#3B82F6";

// ─── Types ───────────────────────────────────────────
interface RecoveryData {
  totalRejected: number;
  totalAmount: number;
  recoverableAmount: number;
  recoveredAmount: number;
  recoveryRate: number;
  topReasons: Array<{ reason: string; count: number; amount: number }>;
  ahkamRecommendations: string[];
}

// ─── Mock Data ───────────────────────────────────────
const mockData: RecoveryData = {
  totalRejected: 186,
  totalAmount: 482_350,
  recoverableAmount: 325_680,
  recoveredAmount: 198_420,
  recoveryRate: 60.9,
  topReasons: [
    { reason: "نقص مستندات داعمة", count: 68, amount: 156_400 },
    { reason: "كود إجراء غير صحيح", count: 45, amount: 98_700 },
    { reason: "تغطية غير متاحة", count: 38, amount: 112_500 },
    { reason: "تكرار مطالبة", count: 21, amount: 67_200 },
    { reason: "أخرى", count: 14, amount: 47_550 },
  ],
  ahkamRecommendations: [
    "إرفاق التقرير الطبي المفصل مع كل مطالبة — يقلل الرفض بنسبة 70%",
    "التحقق من صحة أكواد ICD قبل الرفع باستخدام فحص أحكم المسبق",
    "متابعة حالة الاعتراضات كل ٧ أيام لتجنب التأخير في الاسترداد",
    "تدريب موظفي الاستقبال على قائمة المستندات المطلوبة لكل شركة تأمين",
    "تفعيل تنبيهات الرفض الفورية لمعالجة المطالبات في أسرع وقت",
  ],
};

// ─── Stat Card ───────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  color,
  bg,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  suffix?: string;
  color: string;
  bg: string;
}): JSX.Element {
  return (
    <div
      style={{
        padding: "24px 20px",
        borderRadius: 12,
        backgroundColor: WHITE,
        border: `1px solid ${GRAY_200}`,
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(15, 43, 70, 0.06)";
        e.currentTarget.style.borderColor = GRAY_300;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = GRAY_200;
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: GRAY_500,
          }}
        >
          {label}
        </span>
      </div>
      <p
        style={{
          fontSize: 24,
          fontWeight: 800,
          color: NAVY,
          fontFamily: "IBM Plex Mono, monospace",
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      {suffix && (
        <p
          style={{
            fontSize: 12,
            color: GRAY_400,
            marginTop: 6,
          }}
        >
          {suffix}
        </p>
      )}
    </div>
  );
}

// ─── Component ───────────────────────────────────────
export function RecoveryReport(): JSX.Element {
  const [data] = useState<RecoveryData>(mockData);
  const [reasonsOpen, setReasonsOpen] = useState(true);
  const [recommendationsOpen, setRecommendationsOpen] = useState(true);

  const formatAmount = (amount: number): string => {
    return amount.toLocaleString("ar-SA") + " ريال";
  };

  const maxReasonCount = Math.max(...data.topReasons.map((r) => r.count));

  return (
    <div dir="rtl" style={{ backgroundColor: WHITE }}>
      {/* ═══ Title ═══ */}
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: NAVY,
            marginBottom: 6,
            lineHeight: 1.3,
          }}
        >
          تقرير الاسترداد
        </h1>
        <p style={{ fontSize: 14, color: GRAY_400 }}>
          تحليل شامل لمطالباتك المرفوضة والمبالغ القابلة للاسترداد
        </p>
      </div>

      {/* ═══ Stats Grid ═══ */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 28,
        }}
      >
        <StatCard
          icon={AlertTriangle}
          label="عدد المطالبات المرفوضة"
          value={data.totalRejected.toLocaleString("ar-SA")}
          suffix="مطالبة"
          color={AMBER_500}
          bg="#FEF3C7"
        />
        <StatCard
          icon={Wallet}
          label="إجمالي المبالغ"
          value={formatAmount(data.totalAmount)}
          color={RED_500}
          bg={RED_50}
        />
        <StatCard
          icon={Coins}
          label="المبالغ القابلة للاسترداد"
          value={formatAmount(data.recoverableAmount)}
          color={BLUE_500}
          bg={BLUE_50}
        />
        <StatCard
          icon={TrendingUp}
          label="المبالغ المستردة"
          value={formatAmount(data.recoveredAmount)}
          suffix={`نسبة الاسترداد: ${data.recoveryRate}%`}
          color={EMERALD}
          bg={GREEN_50}
        />
      </div>

      {/* ═══ Recovery Progress ═══ */}
      <div
        style={{
          padding: "20px 24px",
          borderRadius: 12,
          backgroundColor: WHITE,
          border: `1px solid ${GRAY_200}`,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <BarChart3 size={18} style={{ color: NAVY }} />
            <span
              style={{ fontSize: 14, fontWeight: 700, color: NAVY }}
            >
              مؤشر الاسترداد
            </span>
          </div>
          <span
            style={{
              fontSize: 14,
              fontWeight: 800,
              color: EMERALD,
              fontFamily: "IBM Plex Mono, monospace",
            }}
          >
            {data.recoveryRate}%
          </span>
        </div>

        {/* Progress Track */}
        <div
          style={{
            width: "100%",
            height: 10,
            backgroundColor: GRAY_100,
            borderRadius: 5,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${data.recoveryRate}%`,
              height: "100%",
              backgroundColor: EMERALD,
              borderRadius: 5,
              transition: "width 0.8s ease",
            }}
          />
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            gap: 24,
            marginTop: 14,
            fontSize: 12,
            color: GRAY_500,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                backgroundColor: EMERALD,
              }}
            />
            مسترد: {formatAmount(data.recoveredAmount)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                backgroundColor: BLUE_500,
              }}
            />
            قابل: {formatAmount(data.recoverableAmount - data.recoveredAmount)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                backgroundColor: GRAY_300,
              }}
            />
            صعب: {formatAmount(data.totalAmount - data.recoverableAmount)}
          </div>
        </div>
      </div>

      {/* ═══ Two Column Layout ═══ */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {/* ── Top Rejection Reasons ── */}
        <div
          style={{
            padding: "24px 24px",
            borderRadius: 12,
            backgroundColor: WHITE,
            border: `1px solid ${GRAY_200}`,
          }}
        >
          {/* Header */}
          <button
            onClick={() => setReasonsOpen(!reasonsOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              marginBottom: reasonsOpen ? 20 : 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AlertTriangle size={18} style={{ color: AMBER_500 }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>
                أكثر أسباب الرفض
              </span>
            </div>
            {reasonsOpen ? (
              <ChevronUp size={16} style={{ color: GRAY_400 }} />
            ) : (
              <ChevronDown size={16} style={{ color: GRAY_400 }} />
            )}
          </button>

          {reasonsOpen && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              {data.topReasons.map((reason) => {
                const barWidth = (reason.count / maxReasonCount) * 100;
                return (
                  <div key={reason.reason}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: GRAY_900,
                        }}
                      >
                        {reason.reason}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span
                          style={{
                            fontSize: 12,
                            color: GRAY_400,
                            fontFamily: "IBM Plex Mono, monospace",
                          }}
                        >
                          {reason.count} مطالبة
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: NAVY,
                            fontFamily: "IBM Plex Mono, monospace",
                          }}
                        >
                          {formatAmount(reason.amount)}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: 6,
                        backgroundColor: GRAY_100,
                        borderRadius: 3,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: "100%",
                          backgroundColor: AMBER_500,
                          borderRadius: 3,
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── AHKAM Recommendations ── */}
        <div
          style={{
            padding: "24px 24px",
            borderRadius: 12,
            backgroundColor: WHITE,
            border: `1px solid ${GRAY_200}`,
          }}
        >
          {/* Header */}
          <button
            onClick={() => setRecommendationsOpen(!recommendationsOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              marginBottom: recommendationsOpen ? 20 : 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Lightbulb size={18} style={{ color: NAVY }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>
                توصيات أحكم
              </span>
            </div>
            {recommendationsOpen ? (
              <ChevronUp size={16} style={{ color: GRAY_400 }} />
            ) : (
              <ChevronDown size={16} style={{ color: GRAY_400 }} />
            )}
          </button>

          {recommendationsOpen && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              {data.ahkamRecommendations.map((rec, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "start",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 8,
                    backgroundColor: i === 0 ? GREEN_50 : GRAY_50,
                    border: `1px solid ${i === 0 ? "#A7F3D0" : GRAY_200}`,
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: i === 0 ? EMERALD : NAVY,
                      color: WHITE,
                      fontSize: 11,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {i + 1}
                  </span>
                  <p
                    style={{
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: i === 0 ? "#15803D" : GRAY_600,
                    }}
                  >
                    {rec}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ═══ Last Updated ═══ */}
      <p
        style={{
          marginTop: 20,
          fontSize: 12,
          color: GRAY_400,
          textAlign: "center",
        }}
      >
        تم إنشاء التقرير بواسطة أحكم AHKAM —{" "}
        {new Date().toLocaleDateString("ar-SA", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
    </div>
  );
}

export default RecoveryReport;
