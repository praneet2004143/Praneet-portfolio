# Praneet R — Professional Developer Portfolio

A fast, responsive, and modern React + Tailwind CSS portfolio for **Praneet R** (Full Stack Developer), featuring modular architecture, accessible dialogs, active scroll navigation, and downloadable resume support.

---

## 🛠️ Tech Stack
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom Glassmorphism CSS design system in `src/styles.css`
- **Typography**: Plus Jakarta Sans & Inter (Google Fonts)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Run Locally
```bash
npm install
npm run dev
```
Open the local URL (typically `http://localhost:5173`) printed by Vite.

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```text
praneet-portfolio/
├── public/
│   ├── certificates/           # Certificate images & PDFs
│   ├── projects/               # High-res project screenshots
│   ├── Praneet_Resume.pdf      # Downloadable resume file
│   └── praneet.jpg             # Profile avatar image
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Header & slide-out navigation drawer
│   │   ├── Hero.jsx                # Introduction, call to action & avatar card
│   │   ├── About.jsx               # Bio narrative & statistics cards
│   │   ├── PersonalInfo.jsx        # Quick details cards (Location, Role, Degree, Email)
│   │   ├── Education.jsx           # Degree, college details & final year project
│   │   ├── Skills.jsx              # 4-column competencies cards & pill badges
│   │   ├── TechStack.jsx           # Tech stack cards with brand icons
│   │   ├── TechIcons.jsx           # Authentic brand SVG vector logos & TechIcon component
│   │   ├── Projects.jsx            # Filterable carousel of featured engineering projects
│   │   ├── ProjectCard.jsx         # Individual project card with image preview & GitHub link
│   │   ├── ProjectPreviewModal.jsx # High-resolution screenshot zoom dialog
│   │   ├── Experience.jsx          # Internship experience & milestone timeline
│   │   ├── Certifications.jsx      # Verified credential cards triggering certificate dialog
│   │   ├── CertificateModal.jsx    # Accessible certificate modal with full PDF/image view
│   │   ├── Contact.jsx             # Direct contact channels & message form
│   │   ├── Footer.jsx              # Back-to-top button & copyright footer
│   │   └── SectionHeading.jsx      # Standardized section title with eyebrow badge
│   ├── data/
│   │   └── portfolioData.js        # Centralized static portfolio records & content
│   ├── hooks/
│   │   └── useScrollSpy.js         # Custom hook for active navigation tracking
│   ├── App.jsx                     # Main layout coordinator
│   ├── main.jsx                    # React entry point
│   └── styles.css                  # Consolidated design tokens, animations & utilities
├── index.html                      # SEO metadata, preconnected fonts & SVG favicon
├── tailwind.config.js              # Theme customization (brand colors, fonts, shadows)
├── vite.config.js                  # Vite build configuration
└── package.json
```

---

## ✏️ Personalization Checklist
1. **Update Content**: Edit [`src/data/portfolioData.js`](src/data/portfolioData.js) to customize your bio, stats, project links, or credentials.
2. **Resume**: Replace `public/Praneet_Resume.pdf` whenever you update your CV.
3. **Contact Form**: Connect the form in [`src/components/Contact.jsx`](src/components/Contact.jsx) to Formspree, EmailJS, or your backend API.
