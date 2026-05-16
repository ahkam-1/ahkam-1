-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- 001_initial_schema.sql — الهيكل الأولي لقاعدة البيانات
-- AHKAM Initial Database Schema
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- PostgreSQL 16+
-- التشفير: UTF-8
-- المنطقة الزمنية: Asia/Riyadh (AST, UTC+3)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- ── Enable Extensions ──────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── Schema ─────────────────────────────────────────────
CREATE SCHEMA IF NOT EXISTS public;

-- ── Timestamps Function ────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: العيادات (Clinics)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS clinics (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(200) NOT NULL,
    name_en         VARCHAR(200),
    license_number  VARCHAR(100) NOT NULL UNIQUE,
    cr_number       VARCHAR(50), -- السجل التجاري
    address         TEXT,
    city            VARCHAR(100) DEFAULT 'الرياض',
    phone           VARCHAR(20),
    email           VARCHAR(200),
    logo_url        TEXT,
    settings        JSONB DEFAULT '{}',
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    deleted_at      TIMESTAMPTZ NULL
);

CREATE TRIGGER clinics_updated_at
    BEFORE UPDATE ON clinics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: المستخدمون (Users)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clinic_id       UUID NOT NULL REFERENCES clinics(id),
    email           VARCHAR(200) NOT NULL,
    password_hash   TEXT NOT NULL,
    full_name       VARCHAR(200) NOT NULL,
    phone           VARCHAR(20),
    role            VARCHAR(50) NOT NULL DEFAULT 'BILLING_STAFF',
    is_active       BOOLEAN DEFAULT TRUE,
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    deleted_at      TIMESTAMPTZ NULL,

    UNIQUE(email, clinic_id)
);

CREATE TRIGGER users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: شركات التأمين (Insurers)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS insurers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(200) NOT NULL,
    name_en         VARCHAR(200),
    license_number  VARCHAR(100),
    cr_number       VARCHAR(50),
    website         VARCHAR(500),
    portal_url      VARCHAR(500),
    api_base_url    VARCHAR(500),
    settings        JSONB DEFAULT '{}',
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    deleted_at      TIMESTAMPTZ NULL
);

CREATE TRIGGER insurers_updated_at
    BEFORE UPDATE ON insurers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: المطالبات (Claims)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS claims (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    claim_number        VARCHAR(100) NOT NULL,
    insurer_reference   VARCHAR(100),
    clinic_id           UUID NOT NULL REFERENCES clinics(id),
    insurer_id          UUID NOT NULL REFERENCES insurers(id),

    -- بيانات المريض
    patient_id          VARCHAR(50) NOT NULL,
    patient_name        VARCHAR(200) NOT NULL,
    patient_phone       VARCHAR(20),

    -- بيانات الخدمة
    service_description TEXT NOT NULL,
    service_code        VARCHAR(50),
    icd10_codes         VARCHAR(20)[],

    -- البيانات المالية
    claimed_amount      DECIMAL(12,2) NOT NULL,
    approved_amount     DECIMAL(12,2) DEFAULT 0,
    rejected_amount     DECIMAL(12,2) DEFAULT 0,

    -- التواريخ
    service_date        DATE NOT NULL,
    submission_date     DATE,
    rejection_date      DATE,
    appeal_deadline     DATE,

    -- الحالة
    status              VARCHAR(50) DEFAULT 'NEW',

    -- سبب الرفض
    rejection_reason_text   TEXT,
    root_cause_analysis_id  UUID,

    -- بيانات مقدم الخدمة
    provider_name       VARCHAR(100),
    provider_license    VARCHAR(50),

    -- البيانات الوصفية
    source              VARCHAR(50) DEFAULT 'MANUAL',
    raw_data            JSONB,
    notes               TEXT,

    -- التوقيتات
    created_at          TIMESTAMPTZ DEFAULT NOW(),
    updated_at          TIMESTAMPTZ DEFAULT NOW(),
    deleted_at          TIMESTAMPTZ NULL
);

CREATE TRIGGER claims_updated_at
    BEFORE UPDATE ON claims
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- فهارس للمطالبات
CREATE INDEX idx_claims_clinic_id ON claims(clinic_id);
CREATE INDEX idx_claims_insurer_id ON claims(insurer_id);
CREATE INDEX idx_claims_status ON claims(status);
CREATE INDEX idx_claims_patient_id ON claims(patient_id);
CREATE INDEX idx_claims_claim_number ON claims(claim_number);
CREATE INDEX idx_claims_rejection_date ON claims(rejection_date);
CREATE INDEX idx_claims_appeal_deadline ON claims(appeal_deadline);

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: تحليل أسباب الرفض (Root Cause Analysis)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS root_cause_analyses (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    claim_id            UUID NOT NULL REFERENCES claims(id),
    rejection_text      TEXT NOT NULL,
    root_cause          TEXT NOT NULL,
    category            VARCHAR(50) NOT NULL,
    severity            VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    appeal_potential    VARCHAR(30) NOT NULL DEFAULT 'MODERATE',
    confidence_score    DECIMAL(3,2) NOT NULL DEFAULT 0.0,
    ai_model_version    VARCHAR(50),
    recommended_actions TEXT[],
    is_manually_reviewed    BOOLEAN DEFAULT FALSE,
    reviewer_notes      TEXT,
    analyzed_by         VARCHAR(100) NOT NULL,
    analyzed_at         TIMESTAMPTZ DEFAULT NOW(),
    created_at          TIMESTAMPTZ DEFAULT NOW(),
    updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER root_cause_analyses_updated_at
    BEFORE UPDATE ON root_cause_analyses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_rca_claim_id ON root_cause_analyses(claim_id);
CREATE INDEX idx_rca_category ON root_cause_analyses(category);

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: الاستئنافات (Appeals)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS appeals (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    claim_id            UUID NOT NULL REFERENCES claims(id),
    root_cause_analysis_id  UUID NOT NULL REFERENCES root_cause_analyses(id),
    status              VARCHAR(50) DEFAULT 'DRAFT',
    priority            VARCHAR(20) DEFAULT 'NORMAL',
    appeal_letter_text  TEXT,
    letter_pdf_path     TEXT,
    required_documents  TEXT[],
    attached_document_ids   UUID[],
    deadline_date       DATE,
    submitted_at        TIMESTAMPTZ,
    submission_method   VARCHAR(20),
    expected_response_date  DATE,
    actual_response_date    DATE,
    outcome             VARCHAR(30),
    recovered_amount    DECIMAL(12,2),
    outcome_notes       TEXT,
    ai_reviewed         BOOLEAN DEFAULT FALSE,
    ai_review_notes     TEXT,
    created_by          UUID NOT NULL REFERENCES users(id),
    updated_by          UUID NOT NULL REFERENCES users(id),
    created_at          TIMESTAMPTZ DEFAULT NOW(),
    updated_at          TIMESTAMPTZ DEFAULT NOW(),
    deleted_at          TIMESTAMPTZ NULL
);

CREATE TRIGGER appeals_updated_at
    BEFORE UPDATE ON appeals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_appeals_claim_id ON appeals(claim_id);
CREATE INDEX idx_appeals_status ON appeals(status);
CREATE INDEX idx_appeals_created_by ON appeals(created_by);

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: Audit Trail (تتبع العمليات)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS audit_trail (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    action          VARCHAR(50) NOT NULL,
    scope           VARCHAR(50) NOT NULL,
    target_id       VARCHAR(100) NOT NULL,
    description     TEXT NOT NULL,
    performed_by    UUID NOT NULL REFERENCES users(id),
    performed_by_name   VARCHAR(200) NOT NULL,
    clinic_id       UUID REFERENCES clinics(id),
    before_data     JSONB,
    after_data      JSONB,
    ip_address      INET,
    user_agent      TEXT,
    session_id      VARCHAR(200),
    severity        VARCHAR(20) DEFAULT 'LOW',
    success         BOOLEAN DEFAULT TRUE,
    error_message   TEXT,
    performed_at    TIMESTAMPTZ DEFAULT NOW()
);

-- فهارس للـ Audit Trail (مهم للبحث السريع)
CREATE INDEX idx_audit_performed_by ON audit_trail(performed_by);
CREATE INDEX idx_audit_clinic_id ON audit_trail(clinic_id);
CREATE INDEX idx_audit_target_id ON audit_trail(target_id);
CREATE INDEX idx_audit_scope ON audit_trail(scope);
CREATE INDEX idx_audit_action ON audit_trail(action);
CREATE INDEX idx_audit_performed_at ON audit_trail(performed_at);

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: الملفات (Files)
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS files (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clinic_id       UUID NOT NULL REFERENCES clinics(id),
    file_name       VARCHAR(255) NOT NULL,
    original_name   VARCHAR(255) NOT NULL,
    mime_type       VARCHAR(100) NOT NULL,
    size_bytes      BIGINT NOT NULL,
    storage_path    TEXT NOT NULL,
    storage_provider    VARCHAR(50) DEFAULT 'minio',
    checksum_sha256 TEXT,
    metadata        JSONB DEFAULT '{}',
    uploaded_by     UUID NOT NULL REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    deleted_at      TIMESTAMPTZ NULL
);

CREATE INDEX idx_files_clinic_id ON files(clinic_id);
CREATE INDEX idx_files_uploaded_by ON files(uploaded_by);

-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- جدول: Migration History
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREATE TABLE IF NOT EXISTS migrations_history (
    id              SERIAL PRIMARY KEY,
    migration_name  VARCHAR(255) NOT NULL UNIQUE,
    executed_at     TIMESTAMPTZ DEFAULT NOW(),
    checksum        TEXT
);

-- ── تسجيل هذه الهجرة ────────────────────────────────
INSERT INTO migrations_history (migration_name, checksum)
VALUES ('001_initial_schema', md5(''))
ON CONFLICT DO NOTHING;
