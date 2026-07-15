-- =====================================================================
-- College Management System - MySQL Database Script
-- =====================================================================
-- This script is provided for reference / manual setup only.
-- Spring Boot + Hibernate (spring.jpa.hibernate.ddl-auto=update) will
-- auto-create/update these same tables on first application run.
-- Run this manually only if you prefer to provision the schema yourself
-- or want to seed sample data ahead of time.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS college_management_db;
USE college_management_db;

-- ---------------------------------------------------------------------
-- ROLES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20) NOT NULL UNIQUE
);

INSERT IGNORE INTO roles (id, name) VALUES (1, 'ADMIN'), (2, 'FACULTY'), (3, 'STUDENT');

-- ---------------------------------------------------------------------
-- USERS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role_id BIGINT NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles (id),
    INDEX idx_users_role (role_id)
);

-- Default admin: username=admin / password=Admin@123 (BCrypt hash below)
-- The Spring Boot app seeds this automatically at startup; included here for manual setups.
INSERT IGNORE INTO users (id, username, password, email, role_id, enabled)
VALUES (1, 'admin', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5JnpZFwLfsn3F4kX0F8k8xz8z7g8u', 'admin@college.local', 1, TRUE);

-- ---------------------------------------------------------------------
-- DEPARTMENTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(20) NOT NULL UNIQUE,
    hod_name VARCHAR(100)
);

-- ---------------------------------------------------------------------
-- STUDENTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    roll_number VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(10),
    address VARCHAR(255),
    phone VARCHAR(20),
    department_id BIGINT NOT NULL,
    admission_year INT,
    current_semester INT,
    photo_url VARCHAR(255),
    CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_students_department FOREIGN KEY (department_id) REFERENCES departments (id),
    INDEX idx_students_department (department_id),
    INDEX idx_students_name (name)
);

-- ---------------------------------------------------------------------
-- FACULTY
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS faculty (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    designation VARCHAR(50),
    department_id BIGINT NOT NULL,
    phone VARCHAR(20),
    joining_date DATE,
    CONSTRAINT fk_faculty_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_faculty_department FOREIGN KEY (department_id) REFERENCES departments (id),
    INDEX idx_faculty_department (department_id)
);

-- ---------------------------------------------------------------------
-- COURSES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) NOT NULL UNIQUE,
    credits INT NOT NULL,
    semester INT,
    department_id BIGINT NOT NULL,
    faculty_id BIGINT,
    CONSTRAINT fk_courses_department FOREIGN KEY (department_id) REFERENCES departments (id),
    CONSTRAINT fk_courses_faculty FOREIGN KEY (faculty_id) REFERENCES faculty (id),
    INDEX idx_courses_department (department_id),
    INDEX idx_courses_faculty (faculty_id)
);

-- ---------------------------------------------------------------------
-- ENROLLMENTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    enrollment_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    CONSTRAINT fk_enrollments_student FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE,
    CONSTRAINT fk_enrollments_course FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE CASCADE,
    CONSTRAINT uq_enrollment UNIQUE (student_id, course_id),
    INDEX idx_enrollments_student (student_id),
    INDEX idx_enrollments_course (course_id)
);

-- ---------------------------------------------------------------------
-- ATTENDANCE
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    status VARCHAR(10) NOT NULL,
    marked_by_faculty_id BIGINT,
    CONSTRAINT fk_attendance_student FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE,
    CONSTRAINT fk_attendance_course FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE CASCADE,
    CONSTRAINT fk_attendance_faculty FOREIGN KEY (marked_by_faculty_id) REFERENCES faculty (id),
    CONSTRAINT uq_attendance UNIQUE (student_id, course_id, attendance_date),
    INDEX idx_attendance_student_course (student_id, course_id),
    INDEX idx_attendance_date (attendance_date)
);

-- ---------------------------------------------------------------------
-- EXAMS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS exams (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course_id BIGINT NOT NULL,
    exam_date DATE NOT NULL,
    max_marks INT NOT NULL,
    semester INT,
    CONSTRAINT fk_exams_course FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE CASCADE,
    INDEX idx_exams_course (course_id)
);

-- ---------------------------------------------------------------------
-- MARKS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    exam_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    marks_obtained DOUBLE NOT NULL,
    grade VARCHAR(5),
    CONSTRAINT fk_marks_exam FOREIGN KEY (exam_id) REFERENCES exams (id) ON DELETE CASCADE,
    CONSTRAINT fk_marks_student FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE,
    CONSTRAINT uq_marks UNIQUE (exam_id, student_id),
    INDEX idx_marks_student (student_id)
);

-- ---------------------------------------------------------------------
-- FEES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS fees (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    semester INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    due_date DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    CONSTRAINT fk_fees_student FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE,
    INDEX idx_fees_student (student_id),
    INDEX idx_fees_status (status)
);

-- ---------------------------------------------------------------------
-- PAYMENTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    fee_id BIGINT NOT NULL,
    amount_paid DECIMAL(10,2) NOT NULL,
    payment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    mode VARCHAR(30),
    transaction_ref VARCHAR(100),
    CONSTRAINT fk_payments_fee FOREIGN KEY (fee_id) REFERENCES fees (id) ON DELETE CASCADE,
    INDEX idx_payments_fee (fee_id)
);

-- =====================================================================
-- Sample seed data (optional) — uncomment to try the system quickly
-- =====================================================================
-- INSERT INTO departments (name, code, hod_name) VALUES
--   ('Computer Science', 'CSE', 'Dr. Ramesh Kumar'),
--   ('Electronics & Communication', 'ECE', 'Dr. Priya Sharma');
