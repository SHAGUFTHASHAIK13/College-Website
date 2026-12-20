from django.core.management.base import BaseCommand
from api.models import (
    Department, Faculty, Announcement, Event, GalleryImage,
    PlacementStat, Testimonial, InstituteStat, AdmissionApplication
)
import datetime

class Command(BaseCommand):
    help = 'Seeds initial catalog college data into MySQL / SQLite database'

    def add_arguments(self, parser):
        parser.add_argument(
            '--with-sample-data',
            action='store_true',
            help='Also seed sample admission application PII (for local development only).',
        )

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Starting database seeding...'))

        # 1. Departments
        depts_data = [
            {
                'code': 'CSE',
                'name': 'Computer Science & Engineering',
                'hod_name': 'Dr. Aris Thorne',
                'hod_image': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                'established_year': 2005,
                'intake_capacity': 180,
                'courses_offered': 'B.Tech CSE, M.Tech Data Science, Ph.D AI & ML',
                'description': 'Pioneering cutting-edge advancements in Artificial Intelligence, Cloud Computing, Cybersecurity, and Software Engineering.',
                'icon_name': 'Cpu'
            },
            {
                'code': 'ECE',
                'name': 'Electronics & Communication',
                'hod_name': 'Dr. Elena Rostova',
                'hod_image': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
                'established_year': 2007,
                'intake_capacity': 120,
                'courses_offered': 'B.Tech ECE, M.Tech VLSI Design, M.Tech Embedded Systems',
                'description': 'Transforming modern communications with innovative signal processing, Robotics, micro-electronics, and IoT systems.',
                'icon_name': 'Radio'
            },
            {
                'code': 'ME',
                'name': 'Mechanical Engineering',
                'hod_name': 'Prof. Marcus Vance',
                'hod_image': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
                'established_year': 2005,
                'intake_capacity': 120,
                'courses_offered': 'B.Tech Mechanical, M.Tech Thermal Engineering, Ph.D Robotics',
                'description': 'Integrating classic thermodynamics, CAD modeling, mechatronics, and sustainable energy machinery design.',
                'icon_name': 'Wrench'
            },
            {
                'code': 'AI-DS',
                'name': 'Artificial Intelligence & Data Science',
                'hod_name': 'Dr. Priya Sharma',
                'hod_image': 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
                'established_year': 2020,
                'intake_capacity': 60,
                'courses_offered': 'B.Tech AI & Data Science, P.G. Diploma Big Data Analytics',
                'description': 'Empowering students to solve complex real-world challenges through Neural Networks, Deep Learning, and Predictive Analytics.',
                'icon_name': 'Brain'
            },
            {
                'code': 'MBA',
                'name': 'Department of Management Studies',
                'hod_name': 'Dr. Robert Sterling',
                'hod_image': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
                'established_year': 2010,
                'intake_capacity': 90,
                'courses_offered': 'MBA Finance, MBA Marketing, MBA Business Analytics',
                'description': 'Fostering visionary corporate leaders, ethical entrepreneurs, and agile managers for tomorrow’s global economy.',
                'icon_name': 'Briefcase'
            }
        ]

        dept_objs = {}
        for d in depts_data:
            obj, _ = Department.objects.get_or_create(code=d['code'], defaults=d)
            dept_objs[d['code']] = obj
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(dept_objs)} Departments.'))

        # 2. Faculty
        faculty_data = [
            {
                'name': 'Dr. Aris Thorne',
                'department': dept_objs['CSE'],
                'designation': 'Head of Department & Professor',
                'qualification': 'Ph.D in Computer Science (MIT)',
                'experience_years': 18,
                'email': 'aris.thorne@apex.edu',
                'phone': '+1 (555) 019-2831',
                'image_url': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Artificial Neural Networks, Distributed Systems, Quantum Computing'
            },
            {
                'name': 'Dr. Sophia Lin',
                'department': dept_objs['CSE'],
                'designation': 'Associate Professor',
                'qualification': 'Ph.D in Machine Learning (Stanford)',
                'experience_years': 12,
                'email': 'sophia.lin@apex.edu',
                'phone': '+1 (555) 019-8822',
                'image_url': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Natural Language Processing, Computer Vision'
            },
            {
                'name': 'Dr. Elena Rostova',
                'department': dept_objs['ECE'],
                'designation': 'Professor & HOD',
                'qualification': 'Ph.D in Microelectronics (Oxford)',
                'experience_years': 15,
                'email': 'elena.rostova@apex.edu',
                'phone': '+1 (555) 019-3344',
                'image_url': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'VLSI Architectures, 6G Wireless Telemetry'
            },
            {
                'name': 'Prof. David Miller',
                'department': dept_objs['ECE'],
                'designation': 'Assistant Professor',
                'qualification': 'M.Tech in Signal Processing',
                'experience_years': 7,
                'email': 'david.miller@apex.edu',
                'phone': '+1 (555) 019-4455',
                'image_url': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Embedded Systems, IoT Automation'
            },
            {
                'name': 'Prof. Marcus Vance',
                'department': dept_objs['ME'],
                'designation': 'Professor & HOD',
                'qualification': 'Ph.D in Thermal Engineering (ETH Zurich)',
                'experience_years': 20,
                'email': 'marcus.vance@apex.edu',
                'phone': '+1 (555) 019-5566',
                'image_url': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Aerodynamics, Renewable Clean Energy'
            },
            {
                'name': 'Dr. Priya Sharma',
                'department': dept_objs['AI-DS'],
                'designation': 'Associate Professor & HOD',
                'qualification': 'Ph.D in Data Science (IIT Delhi)',
                'experience_years': 10,
                'email': 'priya.sharma@apex.edu',
                'phone': '+1 (555) 019-6677',
                'image_url': 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Generative AI, Big Data Infrastructure'
            },
            {
                'name': 'Dr. Robert Sterling',
                'department': dept_objs['MBA'],
                'designation': 'Director & Professor',
                'qualification': 'Ph.D in Financial Economics (Harvard)',
                'experience_years': 22,
                'email': 'robert.sterling@apex.edu',
                'phone': '+1 (555) 019-7788',
                'image_url': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
                'research_areas': 'Capital Markets, Corporate Governance'
            }
        ]

        for f in faculty_data:
            Faculty.objects.get_or_create(email=f['email'], defaults=f)
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(faculty_data)} Faculty members.'))

        # 3. Announcements
        announcements_data = [
            {
                'title': '⚡ Admissions Open for Academic Session 2026-27! Apply Online Now.',
                'category': 'Admissions',
                'content': 'Applications for B.Tech, M.Tech, and MBA admissions for 2026-27 are now open. Apply before August 31st for early bird scholarships.',
                'is_ticker': True,
                'is_active': True
            },
            {
                'title': '🎉 Apex Institute Ranked #1 Top Emerging Tech University 2026',
                'category': 'Achievement',
                'content': 'Apex Institute of Technology has been awarded 1st rank among top emerging engineering colleges by Higher Education Review.',
                'is_ticker': True,
                'is_active': True
            },
            {
                'title': '🚀 Annual National Hackathon ApexHacks 2026 Announced!',
                'category': 'Event',
                'content': 'Join us for ApexHacks 2026 on Sept 15th with $25,000 cash pool prizes. Registration is free for all undergraduate tech students.',
                'is_ticker': True,
                'is_active': True
            },
            {
                'title': '📢 Semester Examination Timetable Released for All Departments',
                'category': 'Academic',
                'content': 'Students can view and download their upcoming semester examination schedule from the student portal.',
                'is_ticker': False,
                'is_active': True
            }
        ]

        for a in announcements_data:
            Announcement.objects.get_or_create(title=a['title'], defaults=a)

        # 4. Events
        events_data = [
            {
                'title': 'ApexHacks 2026: 36-Hour AI Hackathon',
                'category': 'Hackathon',
                'date': datetime.date(2026, 9, 15),
                'time': '09:00 AM - 09:00 PM (Next Day)',
                'location': 'Main Innovation Lab & Tech Center',
                'speaker': 'Tech Leaders from Google, Microsoft, NVIDIA',
                'capacity': 500,
                'image_url': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
                'is_registration_open': True,
                'description': 'Build groundbreaking generative AI prototypes and cloud services in an intensive 36-hour hackathon sponsored by top global tech companies.'
            },
            {
                'title': 'International Symposium on Quantum & Cloud Computing',
                'category': 'Seminar',
                'date': datetime.date(2026, 8, 25),
                'time': '10:00 AM - 04:30 PM',
                'location': 'Turing Grand Auditorium',
                'speaker': 'Dr. Aris Thorne & Industry Experts',
                'capacity': 300,
                'image_url': 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
                'is_registration_open': True,
                'description': 'Explore quantum algorithms, supercomputing clusters, and Next-Gen cloud networking in this full-day technical conference.'
            },
            {
                'title': 'Apex Cultural Fest: Technovanza 2026',
                'category': 'Cultural',
                'date': datetime.date(2026, 10, 10),
                'time': '04:00 PM - 10:00 PM',
                'location': 'Apex Open Air Campus Arena',
                'speaker': 'Celebrity Guests & Live Bands',
                'capacity': 2500,
                'image_url': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
                'is_registration_open': True,
                'description': 'Experience the grandest annual cultural extravaganza with music concert, robotics exhibition, dance battles, and food carnival.'
            }
        ]

        for e in events_data:
            Event.objects.get_or_create(title=e['title'], defaults=e)

        # 5. Gallery Images
        gallery_data = [
            {
                'title': 'Central Innovation Library',
                'category': 'Library',
                'image_url': 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
                'caption': 'State-of-the-art digital library with over 150,000 journals and quiet research pods.'
            },
            {
                'title': 'Advanced Robotics & AI Research Lab',
                'category': 'Labs',
                'image_url': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
                'caption': 'High performance GPU workstations and robotic arm automation testbeds.'
            },
            {
                'title': 'Main Quadrangle & Campus Greenery',
                'category': 'Campus',
                'image_url': 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
                'caption': 'Eco-friendly green campus spread across 45 acres with Wi-Fi coverage.'
            },
            {
                'title': 'Indoor Olympic Sports Complex',
                'category': 'Sports',
                'image_url': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
                'caption': 'Full size basketball courts, badminton stadium, and fitness center.'
            },
            {
                'title': 'Turing Auditorium & Lecture Hall',
                'category': 'Campus',
                'image_url': 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
                'caption': 'Air-conditioned acoustic auditorium seating 1,200 participants.'
            },
            {
                'title': 'VLSI & Chip Design Lab',
                'category': 'Labs',
                'image_url': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
                'caption': 'Oscilloscopes, FPGA synthesis tools, and cleanroom fabrication simulator.'
            }
        ]

        for g in gallery_data:
            GalleryImage.objects.get_or_create(title=g['title'], defaults=g)

        # 6. Placement Statistics
        placement_data = [
            {
                'company_name': 'Google',
                'logo_url': 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                'packages_offered': '44 LPA',
                'students_placed': 18,
                'year': 2025
            },
            {
                'company_name': 'Microsoft',
                'logo_url': 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
                'packages_offered': '42 LPA',
                'students_placed': 24,
                'year': 2025
            },
            {
                'company_name': 'Amazon',
                'logo_url': 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                'packages_offered': '38 LPA',
                'students_placed': 32,
                'year': 2025
            },
            {
                'company_name': 'NVIDIA',
                'logo_url': 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg',
                'packages_offered': '40 LPA',
                'students_placed': 14,
                'year': 2025
            },
            {
                'company_name': 'Goldman Sachs',
                'logo_url': 'https://upload.wikimedia.org/wikipedia/commons/6/61/Goldman_Sachs.svg',
                'packages_offered': '32 LPA',
                'students_placed': 16,
                'year': 2025
            }
        ]

        for p in placement_data:
            PlacementStat.objects.get_or_create(company_name=p['company_name'], defaults=p)

        # 7. Testimonials
        testimonials_data = [
            {
                'student_name': 'Alex Rivera',
                'course': 'B.Tech CSE',
                'batch': 'Class of 2024',
                'company': 'Software Engineer at Google',
                'message': 'Apex Institute gave me hands-on project exposure and mentorship from world-class faculty. The coding hackathons shaped my career!',
                'avatar_url': 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
                'rating': 5
            },
            {
                'student_name': 'Samantha Chen',
                'course': 'B.Tech ECE',
                'batch': 'Class of 2023',
                'company': 'VLSI Engineer at Intel',
                'message': 'The microelectronics lab facilities and industry-sponsored research grants helped me publish my first IEEE paper as an undergrad.',
                'avatar_url': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
                'rating': 5
            },
            {
                'student_name': 'Michael Sterling',
                'course': 'MBA Finance',
                'batch': 'Class of 2024',
                'company': 'Financial Analyst at Morgan Stanley',
                'message': 'Case study method, real-time trading room simulation, and corporate internships turned me into a confident business professional.',
                'avatar_url': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
                'rating': 5
            }
        ]

        for t in testimonials_data:
            Testimonial.objects.get_or_create(student_name=t['student_name'], defaults=t)

        # 8. Institute Stats
        stats_data = [
            {'key': 'students', 'label': 'Active Students', 'value': '4,800+', 'icon_name': 'Users', 'order': 1},
            {'key': 'faculty', 'label': 'Expert Faculty', 'value': '220+', 'icon_name': 'GraduationCap', 'order': 2},
            {'key': 'placement_rate', 'label': 'Placement Rate', 'value': '98.5%', 'icon_name': 'Briefcase', 'order': 3},
            {'key': 'highest_package', 'label': 'Highest Package', 'value': '44 LPA', 'icon_name': 'Award', 'order': 4},
            {'key': 'research_papers', 'label': 'Research Publications', 'value': '650+', 'icon_name': 'BookOpen', 'order': 5},
        ]

        for s in stats_data:
            InstituteStat.objects.get_or_create(key=s['key'], defaults=s)

        # 9. Sample Admission Application (local development only)
        if options['with_sample_data']:
            AdmissionApplication.objects.get_or_create(
                email='john.doe@example.com',
                defaults={
                    'student_name': 'John Doe',
                    'phone': '+1 (555) 987-6543',
                    'course_applied': 'B.Tech CSE',
                    'high_school_percentage': 94.5,
                    'status': 'Approved'
                }
            )
            self.stdout.write(self.style.WARNING('Seeded sample admission application (dev only).'))

        self.stdout.write(self.style.SUCCESS('Database seeding completed successfully!'))
