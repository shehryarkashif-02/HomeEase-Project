-- ============================================================================
-- HomeEase Complete PostgreSQL Schema (Idempotent — Safe for Railway Postgres)
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'employer' CHECK (role IN ('employer', 'employee', 'admin')),
  admin_role VARCHAR(40) NULL CHECK (admin_role IN ('super_admin', 'operations_admin', 'verification_admin', 'finance_admin', 'support_admin')),
  phone VARCHAR(30) NULL,
  city VARCHAR(60) NOT NULL DEFAULT 'Islamabad',
  address VARCHAR(255) NULL,
  bio TEXT NULL,
  employment_type VARCHAR(50) NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  cnic VARCHAR(30) NULL,
  cnic_verified VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (cnic_verified IN ('pending', 'verified', 'rejected')),
  cnic_verified_at TIMESTAMP NULL,
  cnic_verifier_id INT NULL,
  employee_of_the_month BOOLEAN NOT NULL DEFAULT FALSE,
  profile_pic VARCHAR(255) NULL,
  last_active_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT NULL,
  category VARCHAR(100) DEFAULT 'General',
  hourly_rate NUMERIC(10, 2) DEFAULT 0,
  monthly_rate NUMERIC(10, 2) DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS employee_services (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  UNIQUE (user_id, service_id)
);

CREATE TABLE IF NOT EXISTS employee_profiles (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  employment_type VARCHAR(30) DEFAULT 'full_time',
  monthly_salary NUMERIC(10, 2) NULL,
  experience_years INT DEFAULT 0,
  skills TEXT NULL,
  locality VARCHAR(150) NULL,
  availability VARCHAR(30) DEFAULT 'available',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  employer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  city VARCHAR(60) NOT NULL DEFAULT 'Islamabad',
  description TEXT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  job_id INT NULL REFERENCES jobs(id) ON DELETE SET NULL,
  employee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  employer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contracts (
  id SERIAL PRIMARY KEY,
  employer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  employee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  employer_name VARCHAR(150) NULL,
  employee_name VARCHAR(150) NULL,
  employer_cnic VARCHAR(30) NULL,
  employee_cnic VARCHAR(30) NULL,
  service VARCHAR(120) NOT NULL,
  salary NUMERIC(10, 2) NOT NULL,
  job_type VARCHAR(60) NULL,
  location VARCHAR(255) NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendance (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'leave')),
  check_in TIME NULL,
  check_out TIME NULL,
  latitude NUMERIC(10, 7) NULL,
  longitude NUMERIC(10, 7) NULL,
  notes VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leave_requests (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by INT NULL,
  review_notes TEXT NULL,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  booking_id INT NULL REFERENCES bookings(id) ON DELETE SET NULL,
  contract_id INT NULL REFERENCES contracts(id) ON DELETE SET NULL,
  payer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  payee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL,
  admin_fee_total NUMERIC(10, 2) DEFAULT 0,
  employer_fee NUMERIC(10, 2) DEFAULT 0,
  employee_fee NUMERIC(10, 2) DEFAULT 0,
  method VARCHAR(50) DEFAULT 'bank_transfer',
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'overdue')),
  payment_type VARCHAR(30) NOT NULL DEFAULT 'monthly',
  reference_no VARCHAR(100) NULL,
  due_date DATE NULL,
  paid_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS salary_logs (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  employer_id INT NULL,
  payment_id INT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  admin_fee_total NUMERIC(10, 2) DEFAULT 0,
  status VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_documents (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  doc_type VARCHAR(40) NOT NULL DEFAULT 'cnic',
  doc_number VARCHAR(100) NULL,
  doc_image VARCHAR(255) NOT NULL,
  ocr_extracted_text TEXT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
  rejection_reason TEXT NULL,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS document_audit (
  id SERIAL PRIMARY KEY,
  document_id INT NOT NULL,
  admin_id INT NOT NULL,
  action VARCHAR(50) NOT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feedback (
  id SERIAL PRIMARY KEY,
  booking_id INT NULL REFERENCES bookings(id) ON DELETE SET NULL,
  employer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  employee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comments TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS waiting_list (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('employer', 'employee')),
  service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  city VARCHAR(60) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(150) NULL,
  message TEXT NOT NULL,
  type VARCHAR(40) DEFAULT 'info',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS complaints (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  booking_id INT NULL,
  category VARCHAR(40) NOT NULL DEFAULT 'other',
  subject VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  priority VARCHAR(20) NOT NULL DEFAULT 'medium',
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  assigned_admin_id INT NULL,
  internal_notes TEXT NULL,
  resolution_summary TEXT NULL,
  resolved_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id SERIAL PRIMARY KEY,
  admin_id INT NOT NULL,
  admin_email VARCHAR(150) NULL,
  action VARCHAR(120) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(80) NULL,
  previous_value JSONB NULL,
  updated_value JSONB NULL,
  metadata JSONB NULL,
  ip_address VARCHAR(64) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS platform_settings (
  setting_key VARCHAR(100) PRIMARY KEY,
  setting_value TEXT NOT NULL,
  category VARCHAR(60) NOT NULL DEFAULT 'general',
  updated_by INT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Default Platform Settings (Idempotent)
INSERT INTO platform_settings (setting_key, setting_value, category) VALUES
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
  ('socket_notifications_enabled', 'true', 'notifications')
ON CONFLICT (setting_key) DO NOTHING;

-- Default Core Services (Idempotent)
INSERT INTO services (name, description, category, hourly_rate, monthly_rate) VALUES
  ('House Cleaning & Maid', 'Daily household cleaning, laundry, and home organization.', 'Cleaning', 1500, 25000),
  ('Home Chef & Cooking', 'Fresh hygienic Pakistani, continental, and diet meal preparation.', 'Cooking', 2500, 40000),
  ('Personal & Family Driver', 'Licensed, punctual personal and family drivers.', 'Drivers', 1800, 35000),
  ('24/7 Security Guard', 'Trained residential and gate security personnel.', 'Security', 2000, 38000)
ON CONFLICT (name) DO NOTHING;
