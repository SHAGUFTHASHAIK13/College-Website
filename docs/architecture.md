# Apex Institute Technical Architecture

This document details the system design, communication flow, state management, and separation of concerns implemented in the Apex Institute Full-Stack Application.

---

## 🏛️ High-Level System Architecture

```text
┌─────────────────────────────────────────────────────────┐
│              React 18 Single Page App                   │
│  (UI Components, Theme Context, Router, Axios Client)   │
└────────────────────────────┬────────────────────────────┘
                             │
                      HTTP / REST APIs
                             │
┌────────────────────────────▼────────────────────────────┐
│          Django REST Framework (DRF) Service            │
│  (DefaultRouter, ViewSets, ModelSerializers, CORS)      │
└────────────────────────────┬────────────────────────────┘
                             │
                     Django ORM Layer
                             │
┌────────────────────────────▼────────────────────────────┐
│           MySQL / SQLite Database Storage               │
│  (Departments, Faculty, Events, Admissions, Gallery)    │
└─────────────────────────────────────────────────────────┘
```

---

## 🔁 Data Flow Pipeline

1. **Client Request**: User interacts with a React component (e.g. searching faculty in `Faculty.jsx` or applying for admission in `Admissions.jsx`).
2. **API Service Call**: `src/services/api.js` dispatches an HTTP request via Axios targeting `/api/<endpoint>/`.
3. **Django URL Dispatcher**: `config/urls.py` routes request to `api/urls.py` router.
4. **ViewSet & Filtering**: `api/views.py` processes query filters (department ID, search keywords, categories).
5. **Serializer Transformation**: `api/serializers.py` validates inputs or serializes ORM models to JSON.
6. **Response Rendering**: React updates state and triggers micro-animations with toast notifications.

---

## 🔒 Security & CORS

- **CORS Management**: Configured via `django-cors-headers` middleware allowing React Vite frontend requests.
- **CSRF & Permissions**: API endpoints utilize DRF `AllowAny` permissions for public access with input sanitization.
