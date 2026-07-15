# Entity Relationship Diagram

This is the Mermaid source for the College Management System's ER diagram.
View it rendered by pasting into https://mermaid.live, or it will render
automatically on GitHub when viewing this file.

```mermaid
erDiagram
    ROLES ||--o{ USERS : has
    USERS ||--o| STUDENTS : "linked to"
    USERS ||--o| FACULTY : "linked to"
    DEPARTMENTS ||--o{ STUDENTS : enrolls
    DEPARTMENTS ||--o{ FACULTY : employs
    DEPARTMENTS ||--o{ COURSES : offers
    FACULTY ||--o{ COURSES : teaches
    STUDENTS ||--o{ ENROLLMENTS : "enrolls in"
    COURSES ||--o{ ENROLLMENTS : "enrolled by"
    STUDENTS ||--o{ ATTENDANCE : has
    COURSES ||--o{ ATTENDANCE : tracks
    FACULTY ||--o{ ATTENDANCE : marks
    COURSES ||--o{ EXAMS : has
    EXAMS ||--o{ MARKS : records
    STUDENTS ||--o{ MARKS : receives
    STUDENTS ||--o{ FEES : owes
    FEES ||--o{ PAYMENTS : "paid via"

    ROLES {
        bigint id PK
        varchar name
    }
    USERS {
        bigint id PK
        varchar username
        varchar password
        varchar email
        bigint role_id FK
        boolean enabled
        datetime created_at
    }
    DEPARTMENTS {
        bigint id PK
        varchar name
        varchar code
        varchar hod_name
    }
    STUDENTS {
        bigint id PK
        bigint user_id FK
        varchar roll_number
        varchar name
        date date_of_birth
        varchar gender
        varchar address
        varchar phone
        bigint department_id FK
        int admission_year
        int current_semester
        varchar photo_url
    }
    FACULTY {
        bigint id PK
        bigint user_id FK
        varchar name
        varchar designation
        bigint department_id FK
        varchar phone
        date joining_date
    }
    COURSES {
        bigint id PK
        varchar name
        varchar code
        int credits
        int semester
        bigint department_id FK
        bigint faculty_id FK
    }
    ENROLLMENTS {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        date enrollment_date
        varchar status
    }
    ATTENDANCE {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        date attendance_date
        varchar status
        bigint marked_by_faculty_id FK
    }
    EXAMS {
        bigint id PK
        varchar name
        bigint course_id FK
        date exam_date
        int max_marks
        int semester
    }
    MARKS {
        bigint id PK
        bigint exam_id FK
        bigint student_id FK
        double marks_obtained
        varchar grade
    }
    FEES {
        bigint id PK
        bigint student_id FK
        int semester
        decimal total_amount
        date due_date
        varchar status
    }
    PAYMENTS {
        bigint id PK
        bigint fee_id FK
        decimal amount_paid
        datetime payment_date
        varchar mode
        varchar transaction_ref
    }
```
