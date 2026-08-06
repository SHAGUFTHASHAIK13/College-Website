from rest_framework import serializers
from .models import (
    Department, Faculty, Announcement, Event, EventRegistration,
    AdmissionApplication, GalleryImage, PlacementStat, ContactMessage,
    Testimonial, InstituteStat
)

class DepartmentSerializer(serializers.ModelSerializer):
    faculty_count = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = '__all__'

    def get_faculty_count(self, obj):
        return obj.faculty_members.count()

class FacultySerializer(serializers.ModelSerializer):
    department_name = serializers.CharField(source='department.name', read_only=True)
    department_code = serializers.CharField(source='department.code', read_only=True)

    class Meta:
        model = Faculty
        fields = '__all__'

class AnnouncementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Announcement
        fields = '__all__'

class EventSerializer(serializers.ModelSerializer):
    registration_count = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = '__all__'

    def get_registration_count(self, obj):
        return obj.registrations.count()

class EventRegistrationSerializer(serializers.ModelSerializer):
    event_title = serializers.CharField(source='event.title', read_only=True)

    class Meta:
        model = EventRegistration
        fields = '__all__'

class AdmissionApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdmissionApplication
        fields = '__all__'
        read_only_fields = ('application_id', 'status', 'created_at')

class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = '__all__'

class PlacementStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlacementStat
        fields = '__all__'

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'
        read_only_fields = ('is_resolved', 'created_at')

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'

class InstituteStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = InstituteStat
        fields = '__all__'
