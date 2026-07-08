# Modern College Website - Apex Institute of Technology

A modern, responsive, and professional multi-page college website built using semantic HTML5, vanilla CSS3 custom design tokens, and modular vanilla JavaScript.

## 🚀 Features

- **🏠 Home Page**: 
  - Dynamic full-screen image slider with custom progress indicators and keyboard/mouse navigations.
  - Live admission open ticker.
  - Event countdown timer.
  - Statistics counter animating values from `0` to target statistics.
  - Recent announcements feed.
  - Student testimonial slider.
  - Interactive FAQ accordion.
- **🧭 Translucent Blur Sticky Header**: Glassmorphism navigation bar that drops shadows and blurs background on scroll, with compact size shift. Includes built-in custom SVG icons.
- **🌒 Dark Mode Theme Switcher**: Full site color scheme shift with custom HSL palette mapping. Preference is persisted across sessions in `localStorage`.
- **⚡ Preloader Screen**: Sleek loading screen with rotating spinner and institute emblem that fades out smoothly once content loads.
- **📝 Form Validation & Draft Persistence**:
  - Contact Us form & Admissions Application form validated using custom JavaScript (valid email patterns, 10-digit telephone structures, mandatory inputs).
  - Keeps draft input values saved in `localStorage` on-input to prevent data loss in case of accidental reloads or tabs switching.
- **🖼 Category Image Gallery & Custom Lightbox**:
  - Categorized media gallery (Campus, Labs, Library) with hover zoom-in scaling.
  - Custom JavaScript Lightbox showing full-screen previews with close buttons, next/previous buttons, and keyboard controls (Escape, ArrowRight, ArrowLeft).
- **👨‍🏫 Live Search Filter**: Dynamic input filtering in Faculty directory to search by name and drop-down filter by engineering/management departments.
- **💾 Last Viewed Department Memory**: When a user clicks 'Learn More' on a department card, the card's ID is stored in `localStorage`. Upon return, that card is automatically scrolled into view and highlighted with a pulsing brand border.
- **🔔 Toast Alert Systems**: Non-blocking minimalist notification popups for form submissions, brochure downloads, and event registrations.
- **👣 Clean Footer**: Structured bottom footer with quick navigation links, social networks SVG vectors, and office address contact blocks.

## 📂 Folder Structure

```text
college-website/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── assets/
│   ├── images/
│   │   ├── campus/        # Hero banner sliders & campus view photos
│   │   ├── departments/   # Technology department previews
│   │   ├── faculty/       # Faculty profiles
│   │   ├── events/        # Upcoming workshops & cultural fests
│   │   └── gallery/       # Sports, labs, library images
│   └── icons/
│
└── pages/
    ├── about.html         # Vision, mission, history, HOD message
    ├── admissions.html    # Courses, eligibility, fees accordion, apply form
    ├── departments.html   # Department grid
    ├── placements.html    # Placement statistics & recruiters
    ├── faculty.html       # Searchable faculty members directory
    ├── gallery.html       # Media grid with lightbox preview modal
    ├── events.html        # Upcoming workshops and fests list
    └── contact.html       # Google maps, office hours & Contact Us form
```

## 🛠 Tech Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS3 (Custom Properties, Flexbox, CSS Grid, Transitions, Keyframe Animations)
- **Logic**: Vanilla JavaScript ES6 (Intersection Observer API, Local Storage APIs, DOM manipulation)
- **Vectors**: SVG icons embedded directly for speed and offline compatibility.

## 💻 How to Run

1. Clone or download the repository directory.
2. Open `index.html` in any modern web browser directly, or serve it using local server extensions like Live Server in VS Code.
3. Switch between Light/Dark modes using the theme toggle in the header, submit forms to verify toast notifications, and explore the interactive image lightbox.
