from django.contrib import admin
from .models import (
    Department, Faculty, Announcement, Event, EventRegistration,
    AdmissionApplication, GalleryImage, PlacementStat, ContactMessage,
    Testimonial, InstituteStat
)

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'hod_name', 'established_year', 'intake_capacity')
    search_fields = ('name', 'code', 'hod_name')

@admin.register(Faculty)
class FacultyAdmin(admin.ModelAdmin):
    list_display = ('name', 'designation', 'department', 'email', 'experience_years')
    list_filter = ('department', 'designation')
    search_fields = ('name', 'email', 'qualification')

@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'is_active', 'is_ticker')
    list_filter = ('is_active', 'is_ticker', 'category')
    search_fields = ('title', 'content')

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'time', 'location', 'speaker', 'is_registration_open')
    list_filter = ('category', 'is_registration_open', 'date')
    search_fields = ('title', 'speaker', 'location')

@admin.register(EventRegistration)
class EventRegistrationAdmin(admin.ModelAdmin):
    list_display = ('participant_name', 'event', 'participant_email', 'phone', 'registered_at')
    list_filter = ('event', 'registered_at')
    search_fields = ('participant_name', 'participant_email', 'phone')

@admin.register(AdmissionApplication)
class AdmissionApplicationAdmin(admin.ModelAdmin):
    list_display = ('application_id', 'student_name', 'email', 'course_applied', 'high_school_percentage', 'status', 'created_at')
    list_editable = ('status',)
    list_filter = ('status', 'course_applied', 'created_at')
    search_fields = ('application_id', 'student_name', 'email', 'phone')
    readonly_fields = ('application_id', 'created_at')
    actions = ('approve_applications', 'mark_under_review', 'reject_applications')

    @admin.action(description='Approve selected applications')
    def approve_applications(self, request, queryset):
        updated = queryset.update(status='Approved')
        self.message_user(request, f'{updated} application(s) marked as Approved.')

    @admin.action(description='Mark selected applications as Under Review')
    def mark_under_review(self, request, queryset):
        updated = queryset.update(status='Under Review')
        self.message_user(request, f'{updated} application(s) marked as Under Review.')

    @admin.action(description='Reject selected applications')
    def reject_applications(self, request, queryset):
        updated = queryset.update(status='Rejected')
        self.message_user(request, f'{updated} application(s) marked as Rejected.')

@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'image_url')
    list_filter = ('category',)
    search_fields = ('title', 'caption')

@admin.register(PlacementStat)
class PlacementStatAdmin(admin.ModelAdmin):
    list_display = ('company_name', 'packages_offered', 'students_placed', 'year')
    list_filter = ('year',)

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_resolved')
    list_filter = ('is_resolved', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('student_name', 'course', 'batch', 'company', 'rating')
    search_fields = ('student_name', 'company', 'message')

@admin.register(InstituteStat)
class InstituteStatAdmin(admin.ModelAdmin):
    list_display = ('label', 'value', 'key', 'order')
