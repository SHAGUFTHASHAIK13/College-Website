# 🎓 Apex Institute of Technology | Full-Stack Enterprise Platform

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Django](https://img.shields.io/badge/Django-5.0-092E20?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Django REST Framework](https://img.shields.io/badge/DRF-3.16-red?logo=django&logoColor=white)](https://www.django-rest-framework.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![MySQL](https://img.shields.io/badge/MySQL-Supported-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An enterprise-grade, high-performance **Full-Stack Web Application** built for **Apex Institute of Technology** using **React.js 18**, **Django 5.x**, **Django REST Framework (DRF)**, **MySQL / Django ORM**, and modern **CSS3 Glassmorphism**.

---

## 🌟 Key Features

- **🏛️ Academic & Faculty Directory**: Dynamic search and department filtering powered by Django REST ViewSets.
- **📝 Admission Portal & Application Tracker**: Online application submission with instant UUID generation, draft auto-saving in `localStorage`, and status lookup by Email or Application ID.
- **📅 Events & Workshop Hub**: Comprehensive event calendar with online participant registration.
- **🖼️ Category Photo Lightbox**: Filterable campus gallery (Campus, Labs, Library, Sports) with keyboard-navigable full-screen Lightbox viewer.
- **🌒 Dynamic Theme Switcher**: Glassmorphic UI with HSL design tokens and light/dark theme preference persisted across browser sessions.
- **⚡ Live Ticker Marquee**: Real-time announcement marquee header fed directly from backend REST APIs.

---

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────┐
│              React 18 Single Page App                   │
│  (UI Components, Theme Context, Router, Axios Client)   │
└────────────────────────────┬────────────────────────────┘
                             │  HTTP / REST APIs
┌────────────────────────────▼────────────────────────────┐
│          Django REST Framework (DRF) Service            │
│  (DefaultRouter, ViewSets, ModelSerializers, CORS)      │
└────────────────────────────┬────────────────────────────┘
                             │  Django ORM
┌────────────────────────────▼────────────────────────────┐
│           MySQL / SQLite Database Storage               │
└─────────────────────────────────────────────────────────┘
```

---

## 📂 Repository Folder Structure

```text
college-website/
│
├── docs/                            # Architectural & Database Documentation
│   ├── architecture.md
│   └── database.md
│
├── postman/                         # Postman REST API Collection
│   └── apex_college_api.json
│
├── backend/                         # Django REST Framework Backend Service
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/                      # Settings & Core Configuration
│   └── api/                         # ORM Models, Serializers, ViewSets, URLs
│
└── frontend/                        # React 18 & Vite Frontend Service
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── constants/               # Nav links, FAQs, and slide constants
        ├── services/                # Axios API Client
        ├── context/                 # Theme Provider
        ├── components/              # Layout, UI Primitives, Feature Cards
        ├── pages/                   # Application Page Views
        └── styles/                  # HSL Theme Design System
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python**: 3.10+
- **Node.js**: 18+ (npm 9+)

### 1. Backend Setup (Django + DRF)

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Copy .env.example to .env and set DJANGO_DEBUG=True for local development
python manage.py migrate
python manage.py seed_db  # add --with-sample-data for local dev sample applicant

# Start Django Development Server
python manage.py runserver 8000
```
*Backend API active at `http://localhost:8000/api/`*

### 2. Frontend Setup (React + Vite)

```bash
cd frontend

# Install Node dependencies
npm install

# Start Vite Development Server
npm run dev
```
*Frontend active at `http://localhost:3000/`*

---

## 🔌 REST API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/departments/` | List all academic departments & faculty count |
| `GET` | `/api/faculty/?department={id}&search={query}` | Filterable & searchable faculty directory |
| `GET` | `/api/announcements/?is_ticker=true` | Fetch active marquee ticker announcements |
| `GET` | `/api/events/` | List upcoming workshops, hackathons & symposiums |
| `POST` | `/api/events/{id}/register/` | Register participant for an event |
| `POST` | `/api/admissions/apply/` | Submit online admission application |
| `GET` | `/api/admissions/track/?query={application_uuid}` | Search admission application status by UUID (optional `&email={email}`) |
| `GET` | `/api/gallery/?category={Campus|Labs|Library}`| Filter campus photo gallery |
| `GET` | `/api/placements/` | Placement stats & corporate recruiter data |
| `POST` | `/api/contact/` | Submit Contact Us inquiry message |
| `GET` | `/api/stats/` | Institute statistics counters |

---

## 📄 License & Contributing

- Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.
- Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for pull request conventions and code style rules.
