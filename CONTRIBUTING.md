# Contributing to Apex Institute Full-Stack Application

Thank you for your interest in contributing to the Apex Institute repository! We welcome open-source contributions from developers of all skill levels.

---

## 🛠️ Local Development Setup

1. **Fork & Clone**:
   ```bash
   git clone https://github.com/your-username/college-website.git
   cd college-website
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py seed_db
   python manage.py runserver 8000
   ```

3. **Setup Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 📏 Code Style Guidelines

- **Frontend (React/JS)**:
  - Follow Airbnb JavaScript style guide conventions.
  - Component names must use `PascalCase`.
  - Constants must be placed in `src/constants/` using `UPPER_SNAKE_CASE`.
- **Backend (Python/Django)**:
  - Follow PEP 8 style guidelines.
  - ViewSets and Serializers must follow Django REST Framework conventions.

---

## 🔀 Pull Request Process

1. Create a feature branch (`git checkout -b feature/amazing-feature`).
2. Verify all build tests pass (`npm run build` & `python manage.py check`).
3. Commit concise changes (`git commit -m 'feat: Add research grants portal'`).
4. Push to branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request on GitHub with detailed description.
