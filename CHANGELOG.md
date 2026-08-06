# Changelog

All notable changes to the Apex Institute Full-Stack Application will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-31

### Added
- **Full-Stack Architecture**: React.js 18 (Vite) single-page frontend integrated with Django 5.x & Django REST Framework backend.
- **REST APIs**: Full CRUD & REST endpoints for Departments, Faculty, Events, Admissions, Gallery, Placements, Testimonials, and Announcements.
- **Database Integration**: MySQL ORM models with SQLite local fallback and automated seeding CLI (`python manage.py seed_db`).
- **Real-Time Features**: Interactive admission draft saving, event registration modal, application status tracking portal, and category lightbox preview.
- **Design System**: Glassmorphism aesthetic, HSL dark/light theme switcher with `localStorage` persistence, and live announcement ticker.
- **Enterprise Structure**: Reorganized repository according to Google/Microsoft & Clean Architecture 10/10 standards.
