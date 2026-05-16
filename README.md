<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Sans+Arabic&weight=700&size=32&duration=1&pause=1000&color=0F2B46&center=true&vCenter=true&width=400&lines=AHKAM+%E2%80%94+%D8%A3%D8%AD%D9%83%D9%85" alt="AHKAM">
</p>

<p align="center">
  <strong style="font-size: 18px; color: #475569;">نظام الامتثال الذكي للمطالبات الطبية</strong>
</p>

<p align="center">
  <a href="https://ahkam.sa">ahkam.sa</a> &nbsp;|&nbsp; 
  <a href="#%D9%88%D8%A7%D8%AC%D9%87%D8%A7%D8%AA-api">API Docs</a> &nbsp;|&nbsp;
  <a href="#%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%A7%D9%84%D8%AA%D8%B4%D8%BA%D9%8A%D9%84">Quickstart</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white" alt="NestJS">
  <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/MinIO-000000?logo=minio&logoColor=white" alt="MinIO">
  <img src="https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white" alt="Redis">
</p>

---

## فهرس المحتويات

- [مقدمة](#مقدمة)
- [لماذا أحكم؟](#لماذا-أحكم)
- [المزايا الأساسية](#المزايا-الأساسية)
- [المحركات الثلاثة](#المحركات-الثلاثة)
- [البنية الهندسية](#البنية-الهندسية)
- [واجهات API](#واجهات-api)
- [طريقة التشغيل](#طريقة-التشغيل)
- [خارطة الطريق](#خارطة-الطريق)
- [الترخيص](#الترخيص)

---

## مقدمة

**أحكم (AHKAM)** هو نظام امتثال ذكي سيادي، مصمم خصيصًا للعيادات والمجمعات الطبية في المملكة العربية السعودية. يعالج النظام تحديًا حرجًا تواجهه المنشآت الطبية يوميًا: **رفض المطالبات التأمينية**.

بنسبة رفض تتراوح بين 15% و25% من إجمالي المطالبات المقدمة، تمثل المبالغ المرفوضة خسارة مباشرة في إيرادات العيادة. هنا يأتي دور أحكم: من خلال تحليل أسباب الرفض بذكاء، وتوليد خطابات الاعتراض، والفحص المسبق قبل الرفع، يحول أحكم المطالبات المرفوضة من خسارة إلى فرصة استرداد.

> **الاسم "أحكم"** يعني اتخاذ القرار الصائب والحكيم — تمامًا كما يفعل النظام عند تحليل كل مطالبة واتخاذ قرار مدروس بشأنها.

---

## لماذا أحكم؟

### المشكلة

| التحدي | التأثير |
|--------|---------|
| رفض المطالبات بنسبة 15-25% | خسارة مباشرة في الإيرادات |
| نقص المستندات | سبب 40% من الرفضات |
| أخطاء في أكواد ICD/CDT | سبب 25% من الرفضات |
| عدم توافق الإجراء مع التشخيص | سبب 20% من الرفضات |
| تأخير الاعتراض | فقدان حق الاسترداد |

### الحل

أحكم يقدم منهجية **"الوقاية قبل العلاج"**:

1. **قبل الرفع** — يفحص المطالبة بالكامل ويكشف الأخطاء قبل أن ترسل لنفيس أو NPHIES
2. **بعد الرفض** — يحلل السبب الجذري بدقة ويحدد المستندات الناقصة
3. **الاعتراض** — يولد خطاب اعتراض احترافي ومخصص لكل شركة تأمين

---

## المزايا الأساسية

### 1. فحص قبل الرفع (Pre-Submission Check)

```
CDT Code    → ✅ صالح
ICD Code    → ✅ صالح
Compatibility → ✅ مطابق
Coverage    → ✅ مغطى
Documents   → ⚠️  مستندان ناقصان
NPHIES      → ✅ متوافق
──────────────────────────────
النتيجة: المطالبة غير جاهزة — أصلح قبل الرفع
```

### 2. تحليل الرفض (Root Cause Analysis)

```
الرفض: "نقص مستندات"
  ↓
السبب الجذري: "التقرير الطبي + الأشعة"
  ↓
الحل: أرفق المستندين وأعد التقديم
  ↓
نسبة النجاح المتوقعة: 92%
```

### 3. خطاب الاعتراض (Appeal Letter)

```
تحليل أحكم + قالب شركة التأمين + بيانات المطالبة
  ↓
خطاب اعتراض مخصص وجاهز للإرسال
```

### 4. حماية الإيرادات (Revenue Protection)

لوحة تحكم تفاعلية تُظهر:
- إجمالي المبالغ المرفوضة
- المبالغ القابلة للاسترداد
- المبالغ المستردة فعليًا
- نسبة الاسترداد
- أكثر شركات التأمين رفضًا
- توصيات ذكية لتقليل الرفض مستقبلًا

---

## المحركات الثلاثة

### AHKAM Root Cause Engine

**الوظيفة:** تحليل أسباب رفض المطالبات

| المدخلات | المخرجات |
|----------|----------|
| نص الرفض من شركة التأمين | السبب الجذري للرفض |
| أكواد CDT/ICD | المستندات الناقصة |
| بيانات المطالبة | اقتراحات الإصلاح |
| المستندات المرفقة | نسبة نجاح الاعتراض المتوقعة |

**الموقع:** `backend/src/modules/root-cause/`

### AHKAM Appeal Engine

**الوظيفة:** توليد خطابات الاعتراض

| الميزة | الوصف |
|--------|-------|
| قوالب مخصصة | قالب لكل شركة تأمين |
| تحليل مدمج | يستورد نتائج Root Cause تلقائيًا |
| لغة عربية فصحى | خطابات رسمية ومهنية |
| قابلية التعديل | معاينة وتحرير قبل الإرسال |

**الموقع:** `backend/src/modules/appeal/`

### AHKAM Gatekeeper Engine

**الوظيفة:** الفحص المسبق قبل رفع المطالبة

| نوع الفحص | ما يتحقق منه |
|-----------|-------------|
| Code Validation | صحة أكواد CDT/ICD |
| Compatibility | توافق الإجراء مع التشخيص |
| Coverage Check | تغطية التأمين للإجراء |
| Document Check | اكتمال المستندات المطلوبة |
| NPHIES Mapping | توافق الأكواد مع NPHIES |

**الموقع:** `backend/src/modules/gatekeeper/`

---

## البنية الهندسية

```
ahkam-blueprint/
│
├── backend/                          # NestJS API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── root-cause/           # Root Cause Engine
│   │   │   ├── appeal/               # Appeal Engine
│   │   │   ├── gatekeeper/           # Gatekeeper Engine
│   │   │   ├── claims/               # Claims Module
│   │   │   ├── clinics/              # Clinics Module
│   │   │   ├── insurers/             # Insurers Module
│   │   │   ├── auth/                 # Authentication
│   │   │   └── files/                # File Upload/OCR
│   │   ├── workflows/                # Business Workflows
│   │   ├── common/                   # Interfaces, Guards, Filters
│   │   ├── config/                   # App/DB/Storage Config
│   │   └── main.ts                   # Entry Point
│   ├── .env.example                  # Environment Variables
│   ├── package.json                  # Dependencies
│   └── tsconfig.json
│
├── frontend/                         # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/               # UI Components
│   │   │   ├── layout/               # AppLayout, Sidebar, TopBar, Footer
│   │   │   ├── claims/               # Claims Components
│   │   │   ├── root-cause/           # Root Cause Components
│   │   │   ├── appeal/               # Appeal Components
│   │   │   ├── gatekeeper/           # Gatekeeper Components
│   │   │   ├── dashboard/            # Dashboard Widgets
│   │   │   ├── upload/               # Upload Zone
│   │   │   └── recovery/             # Recovery Report
│   │   ├── pages/                    # Route Pages
│   │   ├── hooks/                    # Custom Hooks
│   │   ├── services/                 # API Services
│   │   ├── types/                    # TypeScript Types
│   │   ├── context/                  # React Context
│   │   └── utils/                    # RTL, Format, Constants
│   ├── index.html                    # SEO + Meta Tags
│   ├── public/
│   │   ├── manifest.json             # PWA Manifest
│   │   ├── robots.txt                # SEO
│   │   └── sitemap.xml               # Sitemap
│   ├── tailwind.config.js            # Brand Colors
│   ├── .env.example                  # Frontend Env
│   └── vite.config.ts
│
├── database/
│   └── migrations/
│       └── 001_initial_schema.sql    # PostgreSQL Schema (13 Tables)
│
├── infra/
│   ├── docker-compose.yml            # Full Stack Docker
│   ├── postgresql.stub.yml           # STC Cloud PostgreSQL
│   ├── object-storage.stub.yml       # STC Cloud Object Storage
│   ├── logging.stub.yml              # ELK Stack
│   └── secrets.stub.yml              # Secrets Management
│
├── README.md
├── package.json                      # Monorepo Config
└── tsconfig.json
```

### قاعدة البيانات (PostgreSQL)

| # | الجدول | الغرض |
|---|--------|-------|
| 1 | `clinics` | بيانات العيادات |
| 2 | `users` | المستخدمون والصلاحيات |
| 3 | `insurers` | شركات التأمين |
| 4 | `claims` | المطالبات |
| 5 | `claim_files` | ملفات المطالبات |
| 6 | `claim_root_cause` | نتائج تحليل الرفض |
| 7 | `claim_appeals` | خطابات الاعتراض |
| 8 | `precheck_results` | نتائج الفحص المسبق |
| 9 | `coverage_rules` | قواعد التغطية |
| 10 | `document_matrix` | مصفوفة المستندات |
| 11 | `nphies_codes` | أكواد NPHIES |
| 12 | `audit_logs` | سجل العمليات |
| 13 | `anonymization_mappings` | إخفاء الهوية |

---

## واجهات API

### المطالبات المرفوضة

| الطريقة | المسار | الوصف |
|---------|--------|-------|
| `POST` | `/api/v1/claims/rejected/upload` | رفع ملفات المطالبات المرفوضة |
| `GET` | `/api/v1/claims/rejected` | قائمة المطالبات المرفوضة |
| `GET` | `/api/v1/claims/rejected/:id` | تفاصيل مطالبة مرفوضة |
| `GET` | `/api/v1/claims/rejected/:id/root-cause` | تحليل سبب الرفض |
| `POST` | `/api/v1/claims/rejected/:id/appeal` | توليد خطاب اعتراض |
| `GET` | `/api/v1/claims/rejected/:id/appeal` | استعراض خطاب الاعتراض |

### الفحص المسبق

| الطريقة | المسار | الوصف |
|---------|--------|-------|
| `POST` | `/api/v1/claims/precheck` | فحص مطالبة واحدة |
| `POST` | `/api/v1/claims/precheck/bulk` | فحص مجموعة مطالبات |
| `GET` | `/api/v1/claims/precheck/:id` | استعراض نتيجة فحص |

### توثيق API

يُعرض توثيق Swagger التفاعلي عند تشغيل الخادم:

```
http://localhost:3000/api/docs
```

---

## طريقة التشغيل

### المتطلبات

- Node.js ≥ 20
- PostgreSQL ≥ 15
- Docker & Docker Compose (اختياري)

### 1. استنساخ المشروع

```bash
git clone https://github.com/ahkam/ahkam.git
cd ahkam
```

### 2. إعداد البيئة

```bash
# Backend
cp backend/.env.example backend/.env
# عدل backend/.env بقيمك

# Frontend
cp frontend/.env.example frontend/.env
# عدل frontend/.env بقيمك
```

### 3. تشغيل بـ Docker (الأسهل)

```bash
docker-compose -f infra/docker-compose.yml up -d
```

يُشغل:
- PostgreSQL على `:5432`
- MinIO (Object Storage) على `:9000`
- Redis على `:6379`

### 4. تشغيل Backend

```bash
cd backend
npm install
npm run dev
# يعمل على http://localhost:3000
```

### 5. تشغيل Frontend

```bash
cd frontend
npm install
npm run dev
# يعمل على http://localhost:5173
```

### 6. إعداد قاعدة البيانات

```bash
psql -h localhost -U ahkam_user -d ahkam_db \
  -f database/migrations/001_initial_schema.sql
```

---

## خارطة الطريق

### المرحلة 1: البنية الأساسية ✅

- [x] تصميم قاعدة البيانات
- [x] بنية Backend (NestJS)
- [x] بنية Frontend (React + Tailwind)
- [x] Docker Compose
- [x] RTL Support كامل
- [x] هوية بصرية سيادية

### المرحلة 2: المحركات الأساسية

- [ ] Root Cause Engine — منطق التحليل + AI Integration
- [ ] Appeal Engine — توليد الخطابات + القوالب
- [ ] Gatekeeper Engine — قواعد الفحص + NPHIES Mapping
- [ ] OCR Service — استخراج النصوص من الملفات

### المرحلة 3: التكامل

- [ ] تكامل NPHIES
- [ ] تكامل نفيس (الموحد)
- [ ] تكامل STC Cloud
- [ ] نظام الإشعارات
- [ ] لوحة التحكم التفاعلية

### المرحلة 4: الإنتاج

- [ ] Anonymization Layer
- [ ] Audit Trail
- [ ] اختبارات E2E
- [ ] نشر على STC Cloud (مستوى 4)
- [ ] إطلاق Ahkam.sa 🚀

---

## الترخيص

هذا المشروع مملوك لـ **أحكم (AHKAM)** — جميع الحقوق محفوظة © 2025.

- **الاستخدام:** مخصص للعيادات والمجمعات الطبية المرخصة
- **الاستضافة:** STC Cloud (مستوى 4) — بيئة سيادية
- **البيانات:** لا تغادر حدود المملكة العربية السعودية

---

<p align="center">
  <strong>أحكم AHKAM</strong><br>
  <a href="https://ahkam.sa">ahkam.sa</a><br><br>
  <sub>نظام الامتثال الذكي للمطالبات الطبية — سيادي — آمن — ذكي</sub>
</p>
