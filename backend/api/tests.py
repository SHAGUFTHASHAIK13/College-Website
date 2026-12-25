import datetime
import os
from unittest.mock import patch
from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import TestCase, override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from .models import (
    AdmissionApplication,
    Announcement,
    ContactMessage,
    Department,
    Event,
    EventRegistration,
    Faculty,
    GalleryImage,
    InstituteStat,
    PlacementStat,
    Testimonial,
)


@override_settings(
    ALLOWED_HOSTS=['testserver', 'localhost', '127.0.0.1'],
    SECURE_SSL_REDIRECT=False,
)
class CollegeAPITests(APITestCase):
    def setUp(self):
        self.admin = get_user_model().objects.create_superuser(
            username='admin_test',
            email='admin@example.com',
            password='StrongTestPassword!123',
        )
        self.dept = Department.objects.create(
            code='CSE',
            name='Computer Science',
            hod_name='Dr. Test',
            courses_offered='B.Tech CSE',
            description='CS Dept',
        )
        Faculty.objects.create(
            name='Dr. Alice',
            department=self.dept,
            designation='Professor',
            qualification='Ph.D',
            email='alice@example.com',
        )
        Announcement.objects.create(
            title='Open House',
            category='General',
            content='Welcome',
            is_ticker=True,
            is_active=True,
        )
        self.event = Event.objects.create(
            title='AI Workshop',
            category='Workshop',
            date=datetime.date(2026, 12, 30),
            capacity=2,
            is_registration_open=True,
            description='Hands-on AI',
        )
        self.closed_event = Event.objects.create(
            title='Closed Seminar',
            category='Seminar',
            date=datetime.date(2026, 12, 31),
            capacity=10,
            is_registration_open=False,
            description='Closed',
        )
        GalleryImage.objects.create(
            title='Campus View',
            category='Campus',
            image_url='https://example.com/campus.jpg',
        )
        PlacementStat.objects.create(
            company_name='SmallCo',
            logo_url='https://example.com/small.svg',
            packages_offered='9 LPA',
            students_placed=5,
            year=2025,
        )
        PlacementStat.objects.create(
            company_name='BigCo',
            logo_url='https://example.com/big.svg',
            packages_offered='44 LPA',
            students_placed=10,
            year=2025,
        )
        Testimonial.objects.create(
            student_name='Bob',
            course='B.Tech CSE',
            message='Great college',
        )
        InstituteStat.objects.create(
            key='students',
            label='Students',
            value='4000+',
            order=1,
        )
        self.application = AdmissionApplication.objects.create(
            student_name='Jane Doe',
            email='jane@example.com',
            phone='5551234567',
            course_applied='B.Tech CSE',
            high_school_percentage=92.5,
        )
        ContactMessage.objects.create(
            name='Mark',
            email='mark@example.com',
            subject='Question',
            message='Hello',
        )

    def test_public_read_endpoints_allow_anonymous_access(self):
        endpoints = [
            '/api/health/',
            '/api/departments/',
            '/api/faculty/',
            '/api/announcements/?is_ticker=true',
            '/api/events/',
            '/api/gallery/',
            '/api/placements/',
            '/api/testimonials/',
            '/api/stats/',
        ]
        for url in endpoints:
            res = self.client.get(url)
            self.assertEqual(res.status_code, status.HTTP_200_OK, f'{url} failed')

    def test_placement_stats_sort_numerically_descending(self):
        res = self.client.get('/api/placements/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data[0]['company_name'], 'BigCo')
        self.assertEqual(res.data[1]['company_name'], 'SmallCo')

    def test_admissions_list_requires_admin(self):
        res = self.client.get('/api/admissions/')
        self.assertIn(res.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))

        self.client.force_authenticate(user=self.admin)
        admin_res = self.client.get('/api/admissions/')
        self.assertEqual(admin_res.status_code, status.HTTP_200_OK)

    def test_contact_list_requires_admin_but_create_is_public(self):
        res = self.client.get('/api/contact/')
        self.assertIn(res.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))

        create_res = self.client.post('/api/contact/', {
            'name': 'Visitor',
            'email': 'visitor@example.com',
            'subject': 'Info',
            'message': 'Need brochure',
        }, format='json')
        self.assertEqual(create_res.status_code, status.HTTP_201_CREATED)

        self.client.force_authenticate(user=self.admin)
        admin_res = self.client.get('/api/contact/')
        self.assertEqual(admin_res.status_code, status.HTTP_200_OK)

    def test_admission_apply_and_privacy_safe_track(self):
        apply_res = self.client.post('/api/admissions/apply/', {
            'student_name': 'Sam Student',
            'email': 'sam@example.com',
            'phone': '5559990000',
            'course_applied': 'B.Tech CSE',
            'high_school_percentage': 88.0,
        }, format='json')
        self.assertEqual(apply_res.status_code, status.HTTP_201_CREATED)
        app_id = apply_res.data['application_id']
        self.assertNotIn('email', apply_res.data['data'])
        self.assertNotIn('phone', apply_res.data['data'])

        # Reject invalid percentage
        bad_res = self.client.post('/api/admissions/apply/', {
            'student_name': 'Bad Score',
            'email': 'bad@example.com',
            'phone': '5559990001',
            'course_applied': 'B.Tech CSE',
            'high_school_percentage': 150.0,
        }, format='json')
        self.assertEqual(bad_res.status_code, status.HTTP_400_BAD_REQUEST)

        # Reject email-only lookup
        email_track = self.client.get('/api/admissions/track/?query=sam@example.com')
        self.assertEqual(email_track.status_code, status.HTTP_400_BAD_REQUEST)

        # Allow UUID lookup without exposing email or phone
        uuid_track = self.client.get(f'/api/admissions/track/?query={app_id}')
        self.assertEqual(uuid_track.status_code, status.HTTP_200_OK)
        self.assertTrue(uuid_track.data['found'])
        returned_app = uuid_track.data['applications'][0]
        self.assertNotIn('email', returned_app)
        self.assertNotIn('phone', returned_app)

    def test_event_registration_works_and_enforces_rules(self):
        url = f'/api/events/{self.event.id}/register/'
        payload = {
            'participant_name': 'First User',
            'participant_email': 'first@example.com',
            'phone': '5551112222',
            'college_name': 'Apex',
        }
        res = self.client.post(url, payload, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(EventRegistration.objects.filter(event=self.event).count(), 1)

        # Duplicate email rejected
        dup_res = self.client.post(url, payload, format='json')
        self.assertEqual(dup_res.status_code, status.HTTP_400_BAD_REQUEST)

        # Second registrant fills capacity (2)
        second_res = self.client.post(url, {
            **payload,
            'participant_name': 'Second User',
            'participant_email': 'second@example.com',
        }, format='json')
        self.assertEqual(second_res.status_code, status.HTTP_201_CREATED)

        # Third registrant rejected (full)
        full_res = self.client.post(url, {
            **payload,
            'participant_name': 'Third User',
            'participant_email': 'third@example.com',
        }, format='json')
        self.assertEqual(full_res.status_code, status.HTTP_400_BAD_REQUEST)

        # Closed event rejected
        closed_res = self.client.post(f'/api/events/{self.closed_event.id}/register/', payload, format='json')
        self.assertEqual(closed_res.status_code, status.HTTP_400_BAD_REQUEST)


class EnsureSuperuserCommandTests(TestCase):
    def test_skips_when_env_vars_missing(self):
        User = get_user_model()
        with patch.dict(os.environ, {
            'DJANGO_SUPERUSER_USERNAME': '',
            'DJANGO_SUPERUSER_EMAIL': '',
            'DJANGO_SUPERUSER_PASSWORD': '',
        }):
            call_command('ensure_superuser')
        self.assertEqual(User.objects.count(), 0)

    def test_creates_superuser_idempotently(self):
        User = get_user_model()
        env = {
            'DJANGO_SUPERUSER_USERNAME': 'ci_admin',
            'DJANGO_SUPERUSER_EMAIL': 'ci_admin@example.com',
            'DJANGO_SUPERUSER_PASSWORD': 'StrongUniqueTestPassword!987',
        }
        with patch.dict(os.environ, env):
            call_command('ensure_superuser')
            call_command('ensure_superuser')
        self.assertEqual(User.objects.filter(username='ci_admin', is_superuser=True, is_staff=True).count(), 1)


@override_settings(
    ALLOWED_HOSTS=['testserver', 'localhost', '127.0.0.1'],
    SECURE_SSL_REDIRECT=False,
)
class AdmissionAdminActionTests(TestCase):
    def setUp(self):
        self.admin = get_user_model().objects.create_superuser(
            username='admin_actions',
            email='admin_actions@example.com',
            password='StrongTestPassword!123',
        )
        self.app = AdmissionApplication.objects.create(
            student_name='Action Student',
            email='action@example.com',
            phone='5550001111',
            course_applied='B.Tech CSE',
            high_school_percentage=90.0,
        )
        self.client.force_login(self.admin)

    def test_bulk_approve_under_review_and_reject_actions(self):
        url = '/admin/api/admissionapplication/'
        for action_name, expected in [
            ('approve_applications', 'Approved'),
            ('mark_under_review', 'Under Review'),
            ('reject_applications', 'Rejected'),
        ]:
            res = self.client.post(url, {
                'action': action_name,
                '_selected_action': [self.app.pk],
            }, follow=True)
            self.assertEqual(res.status_code, 200)
            self.app.refresh_from_db()
            self.assertEqual(self.app.status, expected)

