from django.db import models
import uuid

class Department(models.Model):
    code = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=150)
    hod_name = models.CharField(max_length=100)
    hod_image = models.URLField(blank=True, default='')
    established_year = models.IntegerField(default=2005)
    intake_capacity = models.IntegerField(default=120)
    courses_offered = models.TextField(help_text="Comma-separated list of courses")
    description = models.TextField()
    icon_name = models.CharField(max_length=50, default='Cpu')

    def __str__(self):
        return f"{self.name} ({self.code})"

class Faculty(models.Model):
    name = models.CharField(max_length=120)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='faculty_members')
    designation = models.CharField(max_length=100)
    qualification = models.CharField(max_length=150)
    experience_years = models.IntegerField(default=5)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, default='')
    image_url = models.URLField(blank=True, default='')
    research_areas = models.CharField(max_length=255, blank=True, default='')

    def __str__(self):
        return f"{self.name} - {self.designation} ({self.department.code})"

class Announcement(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50, default='General')
    content = models.TextField()
    date = models.DateField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    is_ticker = models.BooleanField(default=False, help_text="Show in marquee header ticker")

    def __str__(self):
        return self.title

class Event(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50, default='Workshop') # Workshop, Fest, Seminar, Cultural
    date = models.DateField()
    time = models.CharField(max_length=50, default="10:00 AM - 04:00 PM")
    location = models.CharField(max_length=150, default="Main Auditorium")
    speaker = models.CharField(max_length=150, blank=True, default='')
    capacity = models.IntegerField(default=200)
    image_url = models.URLField(blank=True, default='')
    is_registration_open = models.BooleanField(default=True)
    description = models.TextField()

    def __str__(self):
        return f"{self.title} ({self.date})"

class EventRegistration(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='registrations')
    participant_name = models.CharField(max_length=120)
    participant_email = models.EmailField()
    phone = models.CharField(max_length=20)
    college_name = models.CharField(max_length=150, default='Apex Institute of Technology')
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.participant_name} -> {self.event.title}"

class AdmissionApplication(models.Model):
    STATUS_CHOICES = (
        ('Pending', 'Pending'),
        ('Under Review', 'Under Review'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    )
    application_id = models.CharField(max_length=36, unique=True, default=uuid.uuid4, editable=False)
    student_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    course_applied = models.CharField(max_length=100)
    high_school_percentage = models.FloatField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.application_id} - {self.student_name} ({self.course_applied})"

class GalleryImage(models.Model):
    CATEGORY_CHOICES = (
        ('Campus', 'Campus'),
        ('Labs', 'Labs'),
        ('Library', 'Library'),
        ('Sports', 'Sports'),
    )
    title = models.CharField(max_length=150)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='Campus')
    image_url = models.URLField()
    caption = models.CharField(max_length=255, blank=True, default='')

    def __str__(self):
        return f"{self.title} ({self.category})"

class PlacementStat(models.Model):
    company_name = models.CharField(max_length=100)
    logo_url = models.URLField()
    packages_offered = models.CharField(max_length=50, help_text="e.g. 18 LPA")
    students_placed = models.IntegerField(default=10)
    year = models.IntegerField(default=2025)

    def __str__(self):
        return f"{self.company_name} - {self.packages_offered}"

class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_resolved = models.BooleanField(default=False)

    def __str__(self):
        return f"Message from {self.name} - {self.subject}"

class Testimonial(models.Model):
    student_name = models.CharField(max_length=120)
    course = models.CharField(max_length=100)
    batch = models.CharField(max_length=20, default='Class of 2024')
    company = models.CharField(max_length=100, blank=True, default='')
    message = models.TextField()
    avatar_url = models.URLField(blank=True, default='')
    rating = models.IntegerField(default=5)

    def __str__(self):
        return f"{self.student_name} ({self.course})"

class InstituteStat(models.Model):
    key = models.CharField(max_length=50, unique=True)
    label = models.CharField(max_length=100)
    value = models.CharField(max_length=50) # e.g. "5,000+"
    icon_name = models.CharField(max_length=50, default='Users')
    order = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.label}: {self.value}"
