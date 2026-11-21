# ✨ NESTORA

<h1 align="center">NESTORA</h1>

<h3 align="center">Your Student World, Connected.</h3>

<p align="center">
  <strong>Academics. Communities. Opportunities. Marketplace. All Together.</strong>
</p>

<p align="center">
  A mobile-first, college-verified digital ecosystem designed to bring students, academic resources, communities, opportunities and campus life together.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Progressive%20Web%20App-4338CA?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Focus-Student%20Ecosystem-7C3AED?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Privacy-First-D6B56D?style=for-the-badge" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
</p>

---

## 🌟 About NESTORA

College life is spread across countless disconnected platforms.

Students use different applications for academic resources, communication, competitions, project collaboration, buying and selling, and campus announcements.

**NESTORA brings these experiences together in one connected student ecosystem.**

It is designed specifically for engineering and college students, helping them learn, collaborate, discover opportunities, contribute to their campus and build meaningful connections.

### 💡 Our Vision

To create a unified digital home for students — a platform where academic growth, campus communities, collaboration, opportunities and student entrepreneurship coexist.

---

## 📑 Table of Contents

- [About NESTORA](#-about-nestora)
- [Platform Architecture](#-platform-architecture)
- [Core Features](#-core-features)
- [How NESTORA Works](#-how-nestora-works)
- [Procedural Sound System](#-procedural-web-audio-system)
- [Security and Privacy](#-security-and-privacy)
- [Demo Credentials](#-demo-credentials)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Database Setup](#-database-setup)
- [Docker Setup](#-docker-setup)
- [Progress and Future Scope](#-progress-and-future-scope)

---

## 🏗️ Platform Architecture

NESTORA is organized around a central student experience with interconnected modules.

```mermaid
flowchart TD
    A(["🎓 NESTORA"]) --> B["Authentication & Verification"]

    B --> C["Student Dashboard"]

    C --> D["📚 Resource Library"]
    C --> E["💬 Campus HelpDesk"]
    C --> F["🏆 Hackathons & Opportunities"]
    C --> G["📅 Deadline Manager"]
    C --> H["👥 Communities"]
    C --> I["👤 Student Profile"]

    D --> J[("Supabase / PostgreSQL")]
    E --> J
    F --> J
    G --> J
    H --> J
    I --> J

    C --> K["🔔 Notifications"]
    C --> L["🔊 Sound Engine"]
    C --> M["🛡️ Safety & Moderation"]

    M --> N["Admin Dashboard"]

    style A fill:#4338CA,color:#fff,stroke:#7C3AED
    style C fill:#7C3AED,color:#fff,stroke:#A78BFA
    style J fill:#1E1B4B,color:#fff,stroke:#D6B56D
    style N fill:#D6B56D,color:#1E1B4B
```

### 🧭 Student Journey

```mermaid
flowchart TD
    A(["Visit NESTORA"]) --> B["Create Account / Login"]
    B --> C["Verify College Email"]
    C --> D["Complete Student Onboarding"]
    D --> E["Personalized Dashboard"]

    E --> F{"What do you want to do?"}

    F --> G["Explore Academic Resources"]
    F --> H["Join Communities"]
    F --> I["Find Hackathons"]
    F --> J["Ask Questions"]
    F --> K["Manage Deadlines"]
    F --> L["Build Student Profile"]

    G --> M["Learn & Contribute"]
    H --> M
    I --> M
    J --> M
    K --> M
    L --> M

    M --> N(["Connected Student Experience"])

    style A fill:#4338CA,color:#fff
    style E fill:#7C3AED,color:#fff
    style N fill:#1E1B4B,color:#fff
```

---

## 🚀 Core Features

### 1. 🔐 Authentication & Institutional Verification

A secure, student-focused onboarding experience.

- Three-step progressive registration.
- Allow-listed institutional email validation.
- Supported demo domains: `@bbditm.ac.in`, `@demo.nestora.dev`, `@iitd.ac.in`.
- Password strength indicator.
- Email verification cooldown.
- Password recovery.
- Student onboarding.
- One-click demo login panel with predefined roles.

### 2. 📚 Resource Library – Academic Knowledge Hub

A centralized archive for student learning materials.

**Available resources:**

- Handwritten notes.
- Five-year solved Previous Year Question Papers (PYQs).
- Laboratory manuals.
- Formula cheat sheets.
- Academic PDFs and images.

**Features:**

- PDF, PNG and JPG uploads up to 10 MB.
- Search by branch, semester, resource type and academic year.
- Multi-page PDF preview.
- Zoom and direct download.
- Verified Helpful upvotes.
- Personal bookmarks.
- Download tracking.
- Universal content reporting.
- Academic Resource Requests board.

### 3. 💬 Campus HelpDesk

A student-to-student question-and-answer platform.

- Ask academic and campus-related questions.
- Categories: Academics, Tech, Projects, Campus Info and Placements.
- Markdown-formatted answers.
- Code block support.
- Upvoting.
- Author-selected Accepted Answer.
- Champagne-gold Accepted Answer badge.
- Reporting and moderation actions.

### 4. 🏆 Hackathons & Opportunities Hub

Discover competitions, events and growth opportunities.

- Curated hackathon feed.
- Prize pool information.
- Online, Offline and Hybrid modes.
- Registration countdown.
- Eligibility information.
- Direct registration links.
- Add to My Deadlines functionality.
- Team recruitment board.
- WhatsApp and student email contact options.

### 5. 📅 Personal Deadline Manager

Keep academic and competition deadlines organized.

- Urgent, High, Medium and Low priorities.
- Responsive list view.
- Academic calendar grid.
- Interactive completion checkboxes.
- Synthesized audio completion chime.
- Integration with hackathon deadlines.

### 6. 👤 Student Profile

A digital identity for every student.

- Institutional verification shield.
- Branch and year of study.
- Skills and academic interests.
- Student contribution counters.
- Resources shared.
- Helpful upvotes received.
- Answers given.
- Hackathons tracked.

### 7. 👥 Communities-Lite

A connected environment for campus discussions.

**Campus Communities:**
- BBDITM Campus Hub.
- CSE Department.
- Other college communities.

**Technical Guilds:**
- Web Development.
- Data Structures & Algorithms.
- Artificial Intelligence & Machine Learning.

**Features:**
- Auto-enrollment in relevant campus communities.
- Official pinned announcements.
- Student posts.
- Comments drawer.
- Heart-based like counters.

### 8. 🛡️ Safety & Moderation Panel

A safer digital campus environment.

Available through `/admin`.

- Universal report dialog.
- Moderation queue.
- Review flagged content.
- Hide or delete inappropriate content.
- Ban student accounts.
- Rate-limiting guards.
- Account and privacy management.

**Privacy features:**
- Data processing consent.
- Download My Data (JSON export).
- Account erasure request.
- DPDP Act 2023-oriented privacy considerations.

---

## 🔊 Procedural Web Audio System

NESTORA uses the HTML5 Web Audio API to synthesize interface sounds dynamically.

**No external audio files or downloads are required.**

| Sound | Audio design | Purpose |
|---|---|---|
| 💧 Pop | 440 Hz → 880 Hz sine sweep | Buttons, links and interactions |
| 🎯 Tick | 8 ms bandpass-filtered noise transient | Subtle interface feedback |
| ✨ Success | C5 → G5 harmonic arpeggio | Signup, uploads and completion |
| ⚠️ Error | 85 Hz → 42 Hz soft sub-thud | Validation errors and moderation |

### Sound Preferences

- Speaker toggle in the navigation bar.
- Sound preference in Settings.
- User preference persisted through `localStorage`.
- Respects reduced-motion accessibility preferences.

---

## 🔐 Demo Credentials

Demo mode provides predefined accounts for testing different user roles.

Set:

```env
NEXT_PUBLIC_DEMO_MODE=true
```

| Role | Email | Password | Profile |
|---|---|---|---|
| Student 1 | `student@demo.nestora.dev` | `Demo@12345` | CSE, 3rd Year |
| Student 2 | `priya@demo.nestora.dev` | `Demo@12345` | ECE, 2nd Year |
| Club Organizer | `organizer@demo.nestora.dev` | `Demo@12345` | Lead Organizer |
| Admin | `admin@demo.nestora.dev` | `Demo@12345` | Campus Moderation Lead |

**Security note:** Demo helpers and credentials must not be exposed in production unless explicitly enabled through the intended configuration. Never use demo credentials for real student accounts.

---

## 🧰 Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase / PostgreSQL |
| Authentication | Supabase-oriented authentication |
| File Storage | Supabase Storage |
| Sound | HTML5 Web Audio API |
| PWA | Web App Manifest and Service Worker |
| Containerization | Docker and Docker Compose |
| Package Manager | npm |

---

## 📂 Project Structure

```text
NESTORA/
│
├── app/
│   ├── (app)/
│   │   └── Student-facing application routes
│   ├── (auth)/
│   │   └── Authentication routes
│   ├── (marketing)/
│   │   └── Public-facing pages
│   ├── api/
│   │   └── API endpoints
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── shared/
│   └── Reusable UI components
│
├── hooks/
│   └── Custom React hooks
│
├── lib/
│   └── Shared utilities and services
│
├── public/
│   ├── manifest.json
│   └── sw.js
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── types/
│   └── TypeScript definitions
│
├── .env.local
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── next.config.mjs
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

*Note: This is a high-level representation. Actual files and subdirectories may differ as development progresses.*

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended).
- npm.
- Git.
- A Supabase project or configured local PostgreSQL environment.

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd NESTORA
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_DEMO_MODE=true
```

Replace the placeholder values with your actual Supabase project credentials.

Never commit private keys or secrets to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open:

**http://localhost:3000**

### 6. Production Build

```bash
npm run build
```

### 7. Run Lint Checks

```bash
npm run lint
```

---

## 🗄️ Database Setup

NESTORA uses Supabase / PostgreSQL for its database architecture.

Execute the migration scripts in order using the Supabase SQL Editor or the configured PostgreSQL environment.

| File | Purpose |
|---|---|
| `001_initial_schema.sql` | Tables, constraints and GIN full-text search indexes |
| `002_rls_policies.sql` | Row Level Security policies |
| `seed.sql` | Initial demo colleges and communities |

### Database Architecture Overview

```mermaid
flowchart TD
    A["NESTORA Web Application"] --> B["Supabase Client"]
    B --> C["Authentication"]
    B --> D["PostgreSQL Database"]
    B --> E["File Storage"]

    D --> F["Student Profiles"]
    D --> G["Academic Resources"]
    D --> H["Communities"]
    D --> I["Questions & Answers"]
    D --> J["Hackathons & Deadlines"]
    D --> K["Reports & Moderation"]

    C --> L["Verified Student Access"]
    D --> M["Row Level Security"]

    style A fill:#4338CA,color:#fff
    style D fill:#1E1B4B,color:#fff
    style M fill:#7C3AED,color:#fff
```

---

## 🐳 Docker Setup

NESTORA also includes Docker configuration for containerized local development.

Run:

```bash
docker-compose up --build
```

Access the application:

**http://localhost:3000**

To stop the containers:

```bash
docker-compose down
```

---

## 📱 Progressive Web App (PWA)

NESTORA is designed as an installable web application.

Current PWA-related components:

- `public/manifest.json` – Application manifest.
- `public/sw.js` – Service worker.
- `components/shared/pwa-register.tsx` – Service worker registration.

Supported installation experiences:

- Android: Chrome Install.
- iOS: Safari → Add to Home Screen.
- Desktop: Supported Chromium-based browsers.

---

## 🛡️ Security & Privacy

NESTORA aims to provide a trustworthy environment for college students.

Security considerations include:

- Institutional email verification.
- Role-based authorization.
- Row Level Security.
- Rate limiting.
- Content reporting.
- Moderation workflows.
- Secure environment variable handling.
- Personal data export.
- Account erasure requests.

Privacy and data-handling decisions should be reviewed before production deployment.

---

## 🗺️ Development Roadmap

The platform can evolve through the following development stages.

```mermaid
flowchart LR
    A["Phase 1<br/>Foundation & MVP"] --> B["Phase 2<br/>Academic Ecosystem"]
    B --> C["Phase 3<br/>Collaboration & Marketplace"]
    C --> D["Phase 4<br/>Campus Opportunities"]
    D --> E["Phase 5<br/>Payments & Growth"]
    E --> F["Phase 6<br/>Multi-College Expansion"]

    style A fill:#4338CA,color:#fff
    style F fill:#D6B56D,color:#1E1B4B
```

### Future Expansion Possibilities

- Full student-to-student marketplace.
- Paid handwritten notes and academic services.
- Project collaboration marketplace.
- Advanced messaging.
- More campus communities.
- Institutional dashboards.
- Payment and commission management.
- Premium student membership.
- Multi-college discovery and networking.

These are potential expansion areas, not claims that every feature is already implemented.

---

## 🤝 Contributing

Suggestions, feedback and contributions are welcome.

If you want to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

Example:

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "feat: describe your change"
git push origin feature/your-feature-name
```

---

## 💜 The Idea Behind NESTORA

A student should not have to search through ten different platforms to find what they need for college life.

From academic resources to communities, from hackathons to collaboration, from campus discussions to student contributions — everything should feel connected.

**NESTORA is built around one simple belief:**

<h3 align="center">A better-connected campus creates better opportunities for every student.</h3>

<p align="center">
  <strong>NESTORA — Your Student World, Connected. ✨</strong>
</p>

<p align="center">
  Made with 💜 for the student community.
</p>
