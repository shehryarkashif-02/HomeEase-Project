-- ============================================================================
-- HomeEase Admin Control System — Idempotent Non-Destructive Migration (001)
-- ============================================================================
-- IMPORTANT:
-- 1. Review and back up your database before applying to any live environment.
-- 2. Test against a separate local development database first.
-- 3. This script NEVER drops tables or deletes/modifies existing user,
--    payment, salary, or CNIC records.
-- 4. Compatible with MySQL 8+ and TiDB Cloud.
-- ============================================================================

-- 1. Ensure users table has admin RBAC, status, and verification columns
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS admin_role ENUM('super_admin', 'operations_admin', 'verification_admin', 'finance_admin', 'support_admin') NULL DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS employment_type VARCHAR(50) NULL,
  ADD COLUMN IF NOT EXISTS address VARCHAR(255) NULL,
  ADD COLUMN IF NOT EXISTS cnic VARCHAR(30) NULL,
  ADD COLUMN IF NOT EXISTS cnic_verified ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS cnic_verified_at TIMESTAMP NULL,
  ADD COLUMN IF NOT EXISTS cnic_verifier_id INT NULL,
  ADD COLUMN IF NOT EXISTS employee_of_the_month TINYINT(1) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS profile_pic VARCHAR(255) NULL,
  ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMP NULL;

-- 2. Ensure services table supports category, pricing, and active toggle
ALTER TABLE services
  ADD COLUMN IF NOT EXISTS category VARCHAR(100) NULL,
  ADD COLUMN IF NOT EXISTS hourly_rate DECIMAL(10, 2) NULL,
  ADD COLUMN IF NOT EXISTS monthly_rate DECIMAL(10, 2) NULL,
  ADD COLUMN IF NOT EXISTS is_active TINYINT(1) NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- 3. Operational tables referenced by backend controllers/schedulers (IF NOT EXISTS)
CREATE TABLE IF NOT EXISTS employee_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  employment_type ENUM('part_time', 'full_time', 'live_in') DEFAULT 'full_time',
  monthly_salary DECIMAL(10, 2) NULL,
  experience_years INT DEFAULT 0,
  skills TEXT NULL,
  locality VARCHAR(150) NULL,
  availability ENUM('available', 'on_booking', 'unavailable') DEFAULT 'available',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_emp_profile_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  status ENUM('present', 'absent', 'late', 'leave') NOT NULL DEFAULT 'present',
  check_in TIME NULL,
  check_out TIME NULL,
  latitude DECIMAL(10, 7) NULL,
  longitude DECIMAL(10, 7) NULL,
  notes VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_attendance_user_date (user_id, created_at),
  CONSTRAINT fk_attendance_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS leave_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  reviewed_by INT NULL,
  review_notes TEXT NULL,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_leave_user_status (user_id, status),
  CONSTRAINT fk_leave_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS contracts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employer_id INT NOT NULL,
  employee_id INT NOT NULL,
  employer_name VARCHAR(150) NULL,
  employee_name VARCHAR(150) NULL,
  employer_cnic VARCHAR(30) NULL,
  employee_cnic VARCHAR(30) NULL,
  service VARCHAR(120) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  job_type VARCHAR(60) NULL,
  location VARCHAR(255) NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status ENUM('pending', 'active', 'approved', 'completed', 'expired', 'cancelled', 'rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_contracts_status_end (status, end_date),
  CONSTRAINT fk_contract_employer FOREIGN KEY (employer_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_contract_employee FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NULL,
  contract_id INT NULL,
  payer_id INT NOT NULL,
  payee_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  admin_fee_total DECIMAL(10, 2) DEFAULT 0.00,
  employer_fee DECIMAL(10, 2) DEFAULT 0.00,
  employee_fee DECIMAL(10, 2) DEFAULT 0.00,
  method VARCHAR(50) DEFAULT 'cash',
  status ENUM('pending', 'completed', 'failed', 'overdue') NOT NULL DEFAULT 'pending',
  payment_type ENUM('booking', 'monthly', 'adjustment') NOT NULL DEFAULT 'monthly',
  reference_no VARCHAR(100) NULL,
  due_date DATE NULL,
  paid_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_payments_status_date (status, created_at),
  CONSTRAINT fk_payments_payer FOREIGN KEY (payer_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_payments_payee FOREIGN KEY (payee_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS salary_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  employer_id INT NULL,
  payment_id INT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  admin_fee_total DECIMAL(10, 2) DEFAULT 0.00,
  status VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_salary_logs_user (user_id, created_at)
);

CREATE TABLE IF NOT EXISTS user_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  doc_type ENUM('cnic', 'police_clearance', 'driving_license', 'certificate', 'other') NOT NULL DEFAULT 'cnic',
  doc_number VARCHAR(100) NULL,
  doc_image VARCHAR(255) NOT NULL,
  ocr_extracted_text TEXT NULL,
  status ENUM('pending', 'verified', 'rejected') NOT NULL DEFAULT 'pending',
  rejection_reason TEXT NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_docs_user_status (user_id, status),
  CONSTRAINT fk_docs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS document_audit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  document_id INT NOT NULL,
  admin_id INT NOT NULL,
  action VARCHAR(50) NOT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_doc_audit_doc (document_id)
);

-- 4. Enterprise Admin Tables (Complaints, Audit Logs, Platform Settings)
CREATE TABLE IF NOT EXISTS complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  booking_id INT NULL,
  category ENUM('service_quality', 'payment', 'behavior', 'attendance', 'verification', 'other') NOT NULL DEFAULT 'other',
  subject VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  priority ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
  status ENUM('open', 'in_progress', 'resolved', 'closed') NOT NULL DEFAULT 'open',
  assigned_admin_id INT NULL,
  internal_notes TEXT NULL,
  resolution_summary TEXT NULL,
  resolved_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_complaints_status (status, priority),
  CONSTRAINT fk_complaints_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT NOT NULL,
  admin_email VARCHAR(150) NULL,
  action VARCHAR(120) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(80) NULL,
  previous_value JSON NULL,
  updated_value JSON NULL,
  metadata JSON NULL,
  ip_address VARCHAR(64) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_admin_date (admin_id, created_at),
  INDEX idx_audit_entity (entity_type, entity_id)
);

CREATE TABLE IF NOT EXISTS platform_settings (
  setting_key VARCHAR(100) PRIMARY KEY,
  setting_value TEXT NOT NULL,
  category VARCHAR(60) NOT NULL DEFAULT 'general',
  updated_by INT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Default non-sensitive platform settings (idempotent)
INSERT IGNORE INTO platform_settings (setting_key, setting_value, category) VALUES
  ('platform_name', 'HomeEase', 'general'),
  ('support_email', 'support@homeease.pk', 'general'),
  ('support_phone', '0301-5294310', 'general'),
  ('active_cities', '["Islamabad","Rawalpindi"]', 'general'),
  ('platform_fee_percent', '5.0', 'finance'),
  ('employer_fee_percent', '2.5', 'finance'),
  ('employee_fee_percent', '2.5', 'finance'),
  ('payroll_day_of_month', '1', 'payroll'),
  ('require_cnic_before_booking', 'true', 'business_rules'),
  ('free_replacement_window_days', '14', 'business_rules'),
  ('email_notifications_enabled', 'true', 'notifications'),
  ('socket_notifications_enabled', 'true', 'notifications');
