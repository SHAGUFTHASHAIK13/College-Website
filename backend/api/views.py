from rest_framework import viewsets, status, filters
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    Department, Faculty, Announcement, Event, EventRegistration,
    AdmissionApplication, GalleryImage, PlacementStat, ContactMessage,
    Testimonial, InstituteStat
)
from .serializers import (
    DepartmentSerializer, FacultySerializer, AnnouncementSerializer,
    EventSerializer, EventRegistrationSerializer, AdmissionApplicationSerializer,
    GalleryImageSerializer, PlacementStatSerializer, ContactMessageSerializer,
    TestimonialSerializer, InstituteStatSerializer
)

class DepartmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Department.objects.all().order_by('name')
    serializer_class = DepartmentSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'code', 'courses_offered', 'description']

class FacultyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Faculty.objects.all().select_related('department').order_by('name')
    serializer_class = FacultySerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['department', 'department__code']
    search_fields = ['name', 'designation', 'qualification', 'research_areas']

class AnnouncementViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Announcement.objects.filter(is_active=True).order_by('-date', '-id')
    serializer_class = AnnouncementSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['is_ticker', 'category']

class EventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Event.objects.all().order_by('date')
    serializer_class = EventSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'is_registration_open']
    search_fields = ['title', 'speaker', 'location', 'description']

    @action(detail=True, methods=['post'], url_path='register')
    def register_participant(self, request, pk=None):
        event = self.get_object()
        if not event.is_registration_open:
            return Response({'error': 'Registrations for this event are closed.'}, status=status.HTTP_400_BAD_REQUEST)
        
        serializer = EventRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(event=event)
            return Response({
                'message': f'Successfully registered for {event.title}!',
                'data': serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdmissionApplicationViewSet(viewsets.ModelViewSet):
    queryset = AdmissionApplication.objects.all().order_by('-created_at')
    serializer_class = AdmissionApplicationSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['application_id', 'student_name', 'email', 'phone']

    @action(detail=False, methods=['post'], url_path='apply')
    def submit_application(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            application = serializer.save()
            return Response({
                'message': 'Admission application submitted successfully!',
                'application_id': str(application.application_id),
                'status': application.status,
                'data': serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'], url_path='track')
    def track_application(self, request):
        query = request.query_params.get('query', '').strip()
        if not query:
            return Response({'error': 'Please provide an Email or Application ID.'}, status=status.HTTP_400_BAD_REQUEST)
        
        apps = AdmissionApplication.objects.filter(
            email__iexact=query
        ) | AdmissionApplication.objects.filter(
            application_id__iexact=query
        )

        if not apps.exists():
            return Response({'message': 'No application found with the provided details.', 'found': False}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = self.get_serializer(apps, many=True)
        return Response({'found': True, 'applications': serializer.data})

class GalleryImageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GalleryImage.objects.all().order_by('id')
    serializer_class = GalleryImageSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category']

class PlacementStatViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PlacementStat.objects.all().order_by('-year', '-packages_offered')
    serializer_class = PlacementStatSerializer

class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer

class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.all().order_by('-id')
    serializer_class = TestimonialSerializer

class InstituteStatViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = InstituteStat.objects.all().order_by('order')
    serializer_class = InstituteStatSerializer
