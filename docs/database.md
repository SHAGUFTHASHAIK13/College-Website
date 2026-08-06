# Database Schema & Entity-Relationship Documentation

The database layer utilizes Django ORM configured with MySQL backend support (`django.db.backends.mysql`) and SQLite local fallback.

---

## 🗄️ Database Tables & Schemas

### 1. `api_department`
| Field Name | Type | Key | Description |
| :--- | :--- | :--- | :--- |
| `id` | BigAutoField | PRIMARY KEY | Unique department integer ID |
| `code` | CharField(20) | UNIQUE | Department code (e.g. CSE, ECE, ME) |
| `name` | CharField(150) | - | Department full name |
| `hod_name` | CharField(100) | - | Head of Department name |
| `hod_image` | URLField | - | HOD photo image URL |
| `established_year`| IntegerField | - | Foundation year |
| `intake_capacity` | IntegerField | - | Total student capacity |
| `courses_offered` | TextField | - | Offered courses list |
| `description` | TextField | - | Department description |
| `icon_name` | CharField(50) | - | Lucide icon symbol key |

### 2. `api_faculty`
| Field Name | Type | Key | Description |
| :--- | :--- | :--- | :--- |
| `id` | BigAutoField | PRIMARY KEY | Unique faculty ID |
| `name` | CharField(120) | - | Professor full name |
| `department_id` | Foreign Key | FK -> `api_department.id` | Department relationship |
| `designation` | CharField(100) | - | Academic designation |
| `qualification` | CharField(150) | - | Highest degree & university |
| `experience_years`| IntegerField | - | Years of teaching experience |
| `email` | EmailField | UNIQUE | Official email address |
| `phone` | CharField(20) | - | Phone contact |
| `image_url` | URLField | - | Profile avatar URL |
| `research_areas` | CharField(255) | - | Research domain topics |

### 3. `api_admissionapplication`
| Field Name | Type | Key | Description |
| :--- | :--- | :--- | :--- |
| `id` | BigAutoField | PRIMARY KEY | Unique primary key |
| `application_id` | CharField(36) | UNIQUE | UUID for application tracking |
| `student_name` | CharField(120) | - | Applicant name |
| `email` | EmailField | - | Applicant email |
| `phone` | CharField(20) | - | Contact number |
| `course_applied` | CharField(100) | - | Target degree program |
| `high_school_percentage`| FloatField | - | 10+2 board percentage |
| `status` | CharField(20) | - | Pending / Under Review / Approved / Rejected |
| `created_at` | DateTimeField | - | Submission timestamp |

### 4. `api_event`
| Field Name | Type | Key | Description |
| :--- | :--- | :--- | :--- |
| `id` | BigAutoField | PRIMARY KEY | Event ID |
| `title` | CharField(200) | - | Event title |
| `category` | CharField(50) | - | Hackathon, Seminar, Cultural, Workshop |
| `date` | DateField | - | Event date |
| `time` | CharField(50) | - | Event timings |
| `location` | CharField(150) | - | Campus location |
| `speaker` | CharField(150) | - | Keynote speaker |
| `capacity` | IntegerField | - | Seat capacity |
| `image_url` | URLField | - | Event banner URL |
| `is_registration_open`| BooleanField | - | Active registration toggle |

---

## 🔗 Relationships
- **Department 1 : N Faculty** (`Faculty.department` references `Department.id` with `on_delete=CASCADE`).
- **Event 1 : N EventRegistration** (`EventRegistration.event` references `Event.id` with `on_delete=CASCADE`).
