from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DepartmentViewSet, FacultyViewSet, AnnouncementViewSet, EventViewSet,
    AdmissionApplicationViewSet, GalleryImageViewSet, PlacementStatViewSet,
    ContactMessageViewSet, TestimonialViewSet, InstituteStatViewSet
)

router = DefaultRouter()
router.register(r'departments', DepartmentViewSet, basename='department')
router.register(r'faculty', FacultyViewSet, basename='faculty')
router.register(r'announcements', AnnouncementViewSet, basename='announcement')
router.register(r'events', EventViewSet, basename='event')
router.register(r'admissions', AdmissionApplicationViewSet, basename='admission')
router.register(r'gallery', GalleryImageViewSet, basename='gallery')
router.register(r'placements', PlacementStatViewSet, basename='placement')
router.register(r'contact', ContactMessageViewSet, basename='contact')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'stats', InstituteStatViewSet, basename='stat')

urlpatterns = [
    path('', include(router.urls)),
]
