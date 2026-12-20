import re
import uuid
from rest_framework import viewsets, status, filters, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    Department, Faculty, Announcement, Event, EventRegistration,
    AdmissionApplication, GalleryImage, PlacementStat, ContactMessage,
    Testimonial, InstituteStat
)
from .serializers import (
    DepartmentSerializer, FacultySerializer, AnnouncementSerializer,
    EventSerializer, EventRegistrationSerializer, AdmissionApplicationSerializer,
    AdmissionTrackSerializer, GalleryImageSerializer, PlacementStatSerializer,
    ContactMessageSerializer, TestimonialSerializer, InstituteStatSerializer
)


def _parse_package_value(package_str: str) -> float:
    match = re.search(r'(\d+(?:\.\d+)?)', package_str or '')
    return float(match.group(1)) if match else 0.0


class DepartmentViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Department.objects.all().order_by('name')
    serializer_class = DepartmentSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'code', 'courses_offered', 'description']


class FacultyViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Faculty.objects.all().select_related('department').order_by('name')
    serializer_class = FacultySerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['department', 'department__code']
    search_fields = ['name', 'designation', 'qualification', 'research_areas']


class AnnouncementViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Announcement.objects.filter(is_active=True).order_by('-date', '-id')
    serializer_class = AnnouncementSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['is_ticker', 'category']


class EventViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Event.objects.all().order_by('date')
    serializer_class = EventSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'is_registration_open']
    search_fields = ['title', 'speaker', 'location', 'description']

    def get_throttles(self):
        if self.action == 'register_participant':
            self.throttle_scope = 'submissions'
            return [ScopedRateThrottle()]
        return super().get_throttles()

    @action(
        detail=True,
        methods=['post'],
        url_path='register',
        permission_classes=[permissions.AllowAny],
    )
    def register_participant(self, request, pk=None):
        event = self.get_object()
        if not event.is_registration_open:
            return Response(
                {'error': 'Registrations for this event are closed.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if event.registrations.count() >= event.capacity:
            return Response(
                {'error': 'This event has reached full capacity.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = EventRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data.get('participant_email', '')
            if EventRegistration.objects.filter(event=event, participant_email__iexact=email).exists():
                return Response(
                    {'error': 'This email is already registered for this event.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            serializer.save(event=event)
            return Response({
                'message': f'Successfully registered for {event.title}!',
                'data': serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdmissionApplicationViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAdminUser]
    queryset = AdmissionApplication.objects.all().order_by('-created_at')
    serializer_class = AdmissionApplicationSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['application_id', 'student_name', 'email', 'phone']

    def get_throttles(self):
        if self.action == 'submit_application':
            self.throttle_scope = 'submissions'
            return [ScopedRateThrottle()]
        if self.action == 'track_application':
            self.throttle_scope = 'admissions_track'
            return [ScopedRateThrottle()]
        return super().get_throttles()

    @action(
        detail=False,
        methods=['post'],
        url_path='apply',
        permission_classes=[permissions.AllowAny],
    )
    def submit_application(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            application = serializer.save()
            return Response({
                'message': 'Admission application submitted successfully!',
                'application_id': str(application.application_id),
                'status': application.status,
                'data': AdmissionTrackSerializer(application).data,
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(
        detail=False,
        methods=['get'],
        url_path='track',
        permission_classes=[permissions.AllowAny],
    )
    def track_application(self, request):
        query = request.query_params.get('query', '').strip()
        application_id = request.query_params.get('application_id', '').strip() or query
        email = request.query_params.get('email', '').strip()

        if not application_id:
            return Response(
                {'error': 'Please provide your Application UUID.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            uuid.UUID(application_id)
        except ValueError:
            return Response(
                {'error': 'Please enter a valid Application UUID (email-only lookup is disabled for privacy).'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        apps = AdmissionApplication.objects.filter(application_id__iexact=application_id)
        if email:
            apps = apps.filter(email__iexact=email)

        if not apps.exists():
            return Response(
                {'message': 'No application found with the provided details.', 'found': False},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = AdmissionTrackSerializer(apps, many=True)
        return Response({'found': True, 'applications': serializer.data})


class GalleryImageViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = GalleryImage.objects.all().order_by('id')
    serializer_class = GalleryImageSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category']


class PlacementStatViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = PlacementStat.objects.all()
    serializer_class = PlacementStatSerializer

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        ordered = sorted(
            queryset,
            key=lambda item: (item.year, _parse_package_value(item.packages_offered)),
            reverse=True,
        )
        serializer = self.get_serializer(ordered, many=True)
        return Response(serializer.data)


class ContactMessageViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAdminUser]
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_throttles(self):
        if self.action == 'create':
            self.throttle_scope = 'submissions'
            return [ScopedRateThrottle()]
        return super().get_throttles()


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Testimonial.objects.all().order_by('-id')
    serializer_class = TestimonialSerializer


class InstituteStatViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = InstituteStat.objects.all().order_by('order')
    serializer_class = InstituteStatSerializer
