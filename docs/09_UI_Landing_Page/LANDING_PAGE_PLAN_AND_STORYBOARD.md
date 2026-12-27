# Learning Space — Landing Page Plan & Component Storyboard

| Field | Value |
| :--- | :--- |
| **Document Name** | Landing Page Plan & Component Storyboard |
| **Project Name** | Learning Space |
| **Document ID** | DOC-UI-001 |
| **Version** | 1.0.0 |
| **Status** | Active Implementation Blueprint |
| **Created Date** | 2026-12-27 |
| **Last Updated** | 2026-12-27 |
| **Design System** | Astryx (`@astryxdesign/core` 0.7.34) + Tailwind CSS + Lucide Icons |
| **Craft Standard** | Unslop 9-Pass Craft Direction (No AI-generated slop) |

---

## 1. Unslop Craft Direction

Before writing any UI code, every visual and copy decision follows these five anchor lines:

- **Product:** A structured public academic resource directory for MSBTE diploma engineering students to find branch-wise, scheme-wise, and semester-wise notes, syllabi, question papers, and model answers.
- **Character:** Calm, academic, exact, structured.
- **World:** Engineering reference library, bound lab manuals, printed examination papers, and quiet study desks.
- **Moments:**
  1. **Hero Resource Workspace Preview:** A crisp, code-built academic workspace card showing real MSBTE hierarchy (`Computer Engineering -> K-Scheme -> Semester 3 -> 313302 Database Management -> PYQ / Model Answer / Notes`) with subtle paper-like borders and tabular metadata.
  2. **Interactive Platform Preview (Section 10):** A realistic, structured interface preview of how students filter Branch, Semester, Subject, and PDF resources without claiming a live backend.
- **Signature Detail:** Thin `2px` left-edge academic index markers (`#2563EB` / `#38BDF8`) and tabular course-code badges (`313302`, `22412`) that echo real MSBTE curriculum codes.

---

## 2. Design Research Synthesis

Patterns distilled from reference platforms (without copying):
- **MIT OpenCourseWare:** Institutional navy/slate hierarchy, clear departmental/branch grid, metadata-rich resource-type labels (Syllabus, Exams, Notes).
- **Khan Academy:** Zero-friction entry—students can explore branches and subjects immediately without a mandatory login wall.
- **Coursera / Class Central:** Prominent search bar in the hero with clear placeholder, structured category cards, and clean multi-column footer.

---

## 3. Design System & Official Color Palette

- **Primary Font:** `Plus Jakarta Sans` (weights `400`, `500`, `600`; tabular-nums for codes/steps).
- **Official Palette (Strictly Enforced):**
  - Primary Navy: `#102A43` (brand identity, headings, dark CTA section, footer)
  - Accent Blue: `#2563EB` (primary buttons, active links, focus rings)
  - Sky Blue: `#38BDF8` (small highlights, subtle icon accents)
  - Light Blue: `#E0F2FE` (selected section backgrounds, subtle active pills)
  - Main Background: `#F8FAFC`
  - Card Background: `#FFFFFF`
  - Main Text: `#172033`
  - Secondary Text: `#64748B`
  - Border: `#E2E8F0`
- **Unslop Rules Applied:**
  - Zero purple/pink gradients, zero glowing blurs, zero floating orbs, zero emoji icons, zero fake student counts/testimonials, zero `animate-pulse` or `hover:scale` bounce.
  - All spacing on a 4px grid; consistent Lucide line icons (`18px`, `1.5` stroke).
  - **Astryx Integration:** Wrap the app in Astryx `Theme` configured with our Navy/Blue tokens, and use Astryx components (`TopNav`, `MobileNav`, `Section`, `Card`, `Button`, `Heading`, `Text`, `Badge`, `Link`, `Divider`, `Stepper`, `TextInput`, `Banner`, `VStack`, `HStack`, `Grid`) consistently.

---

## 4. Component Architecture (`frontend/src/`)

```text
frontend/
├── index.html                  (Plus Jakarta Sans Google Font, SEO meta & OG tags)
├── package.json                (react, vite, tailwindcss, lucide-react, @astryxdesign/core, @astryxdesign/cli)
└── src/
    ├── main.tsx                (App entry + Astryx Theme wrapper)
    ├── index.css               (Tailwind + Astryx custom CSS variables for Navy/Sky Blue)
    ├── data/
    │   └── landingData.ts      (Honest, structured MSBTE branches, categories, FAQs, sample resources)
    └── components/
        ├── Navbar.tsx          (Section 01: Sticky TopNav + Mobile Hamburger Drawer)
        ├── HeroSection.tsx     (Section 02: Asymmetric 2-col Hero + Search + Academic Workspace Visual)
        ├── StatsStrip.tsx      (Section 03: Neutral, honest platform scope strip — no fake numbers)
        ├── BranchesSection.tsx (Section 04: 8 Engineering Branch cards — marked as proposed coverage)
        ├── MaterialsSection.tsx(Section 05: 8 Study Material category cards)
        ├── HowItWorksSection.tsx(Section 06: 4-step horizontal/vertical workflow)
        ├── WhyChooseSection.tsx(Section 07: 8 clean academic benefit items)
        ├── LatestResourcesSection.tsx (Section 08: Clearly labeled Sample/Preview resource cards)
        ├── PopularSubjectsSection.tsx (Section 09: Illustrative MSBTE subject cards)
        ├── ExperiencePreviewSection.tsx (Section 10: Interactive-style UI preview of resource browser)
        ├── FaqSection.tsx      (Section 11: Working accessible FAQ accordion — 10 questions)
        ├── FinalCtaSection.tsx (Section 12: Deep Navy `#102A43` high-contrast CTA band)
        ├── Footer.tsx          (Section 13: 5-column Navy footer + MSBTE independence disclaimer)
        └── CookieBanner.tsx    (Bottom cookie consent UI preview with Accept / Reject / Manage modal)
```

---

## 5. Detailed Section-by-Section Component Storyboard

### Section 01 — `Navbar.tsx`
- **Astryx / UI:** `TopNav` / semantic `<header>` + `Button` + `Link` + Lucide `BookOpen`, `Menu`, `X`.
- **Layout:** Sticky white bar (`#FFFFFF`), `1px solid #E2E8F0` bottom border, max-width `1240px` centered.
  - **Left:** Minimal geometric book/grid mark in `#102A43` + `"Learning Space"` wordmark.
  - **Center (Desktop):** `Home`, `Branches`, `Study Materials`, `Syllabus`, `Previous Papers`, `About Us` (smooth scroll to sections or clean placeholder indicator).
  - **Right:** Quiet `Login` text link + `Sign Up` secondary/primary button (marked clearly with tooltip/modal notice that accounts launch in a future phase—no broken dead links).
  - **Mobile:** Hamburger toggle opening a clean full-width dropdown drawer.

### Section 02 — `HeroSection.tsx`
- **Layout:** Asymmetric 2-column split (`lg:grid-cols-12`, 7 cols left text / 5 cols right visual) on `#F8FAFC` with subtle architectural grid hairline.
- **Left Column:**
  - Small subtle label: `Learning Space · MSBTE Diploma Resources`
  - **H1 (`48–56px`, `#102A43`):** `Learn Better. Grow Further.`
  - **Description (`#64748B`):** `Your academic journey, organized in one place. Explore engineering study materials, semester-wise notes, MSBTE syllabus, previous year question papers and more.`
  - **Search Bar:** Prominent white input (`#FFFFFF`, `#E2E8F0` border) with Lucide `Search` icon, placeholder `"Search subjects, notes, syllabus, question papers..."`, clear (`X`) button when typed, and `#2563EB` `Search` button (filters/scrolls to matching preview items or shows an honest search preview feedback).
  - **CTAs:** Primary `#2563EB` `"Explore Study Materials"` + Secondary `"Browse Branches"`.
- **Right Column (Hero Visual — Craft Moment #1):**
  - Custom CSS-crafted **Academic Resource Workspace Card** (not floating blobs): shows a clean folder/tree header (`Computer Engineering · K-Scheme · Sem 3`), active subject `313302 Database Management`, and 3 crisp document rows (`Syllabus PDF`, `Winter 2024 Question Paper`, `Model Answer Paper`) with subtle `#E0F2FE` highlight and `#2563EB` accent indicator.

### Section 03 — `StatsStrip.tsx`
- **Constraint Check:** No invented numbers! Uses honest, neutral scope indicators in a 4-column horizontal bar (`#FFFFFF` card strip with `#E2E8F0` border):
  1. `Engineering Branches` — `Multiple Diploma Streams`
  2. `Curriculum Schemes` — `K-Scheme & I-Scheme`
  3. `Resource Categories` — `Notes, PYQs, Syllabi & More`
  4. `Access Model` — `Open & Mobile-Friendly`

### Section 04 — `BranchesSection.tsx`
- **Heading:** `Explore Engineering Branches`
- **Subtext:** `Find academic resources organized according to your engineering branch and semester.` (Plus quiet note: *Proposed branch coverage — final catalog expanding progressively.*)
- **Grid:** 4-col desktop / 2-col tablet / 1-col mobile. 8 white cards (`#FFFFFF`, `1px solid #E2E8F0`, `12px` radius): Computer Engineering, Information Technology, Mechanical Engineering, Civil Engineering, Electrical Engineering, Electronics Engineering, Electronics and Telecommunication, Other Engineering Branches. Each has a single Lucide icon (`18px`), title, concise description, and `"Explore Branch"` action.

### Section 05 — `MaterialsSection.tsx`
- **Heading:** `Everything You Need to Learn`
- **Subtext:** `Explore organized academic resources designed to support your diploma engineering studies.`
- **Grid:** 4x2 grid of 8 clean library-style cards: Study Notes, MSBTE Syllabus, Previous Year Question Papers, Model Answer Papers, Practical Manuals, Assignments, MCQ Resources, Other Academic Resources.

### Section 06 — `HowItWorksSection.tsx`
- **Heading:** `Start Learning in Four Simple Steps`
- **Layout:** Horizontal 4-step connected timeline on desktop (`lg:grid-cols-4` with subtle `#E2E8F0` connecting line) and vertical stack on mobile.
- **Steps:** `01 Choose Your Branch`, `02 Select Your Semester`, `03 Choose Your Subject`, `04 Access Study Materials`.

### Section 07 — `WhyChooseSection.tsx`
- **Heading:** `Designed to Make Learning Simpler`
- **Layout:** 2x4 clean feature grid on `#FFFFFF` surface band with `#E2E8F0` hairlines (avoiding repetitive heavy cards) covering all 8 specified benefits.

### Section 08 — `LatestResourcesSection.tsx`
- **Heading:** `Recently Added Resources`
- **Honesty Rule:** Each card carries a quiet `Sample Preview` label and `Preview / Demo Entry` instead of fake upload timestamps, showing how real backend records (Title, Branch, Semester, Subject, Resource Type, View Resource button) will appear. Includes `"View All Resources"` CTA.

### Section 09 — `PopularSubjectsSection.tsx`
- **Heading:** `Explore Popular Subjects`
- **Content:** 6 illustrative subject cards (`Programming in C`, `Java Programming`, `Database Management System`, `Operating System`, `Computer Networks`, `Web Development`) clearly labeled as illustrative curriculum examples, with subject icon, short description, and `"Explore Subject"` CTA.

### Section 10 — `ExperiencePreviewSection.tsx`
- **Heading:** `Your Study Resources, Better Organized.`
- **Visual (Craft Moment #2):** A realistic, interactive **Resource Browser Preview** (labeled `Interface Preview`) where visitors can click between sample Branches (`Computer`, `Mechanical`, `Civil`), Semesters (`Sem 1`–`Sem 6`), and view a clean subject + PDF preview pane—demonstrating the structured browsing experience without pretending to be a live backend.

### Section 11 — `FaqSection.tsx`
- **Heading:** `Frequently Asked Questions`
- **Interaction:** Working accessible accordion (`aria-expanded`, keyboard Enter/Space support) with all 10 required questions, clearly stating Learning Space is an **independent educational platform** not officially affiliated with MSBTE.

### Section 12 — `FinalCtaSection.tsx`
- **Design:** Deep Navy `#102A43` band, crisp white typography, `#2563EB` primary CTA `"Explore Study Materials"` and subtle white-outlined `"Explore Branches"` button.

### Section 13 — `Footer.tsx` & `CookieBanner.tsx`
- **Footer:** Deep Navy `#102A43` 5-column layout (Brand, Explore, Resources, Support, Legal), dynamic copyright year (`new Date().getFullYear()`), and mandatory MSBTE independence disclaimer. No fake social links or fake emails.
- **Cookie Banner:** Fixed bottom-right/bottom bar (`#FFFFFF`, `#E2E8F0` border) with `"Your Privacy Matters"`, `Accept All`, `Reject Optional`, and `Manage Preferences` modal, clearly noted as a UI preview (zero tracking scripts loaded).
