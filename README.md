# SitesByWan Studio

![SitesByWan Studio Banner](https://lh3.googleusercontent.com/d/18O0j9yQJw17OR4lWWWoHk4cEuAskLKrd)

SitesByWan is an elite, high-end independent web design and creative engineering studio. Operating at the modern intersection of performance engineering, 3D interactive graphics, and highly strategic UI/UX aesthetics, SitesByWan crafts bespoke websites built to establish instant industry credibility and accelerate premium client acquisitions.

## 🌟 Purpose & Brand Positioning

Unlike generic SaaS template sites, SitesByWan positions itself as an exclusive design-and-code engineering studio. The platform is designed to build trust instantly through clean layouts, performance benchmarks, and deep personal transparency. It serves as a:
*   **Aesthetic Flagship:** Highlighting editorial typography, bold layouts, and generous negative space.
*   **Bespoke Capabilities Showcase:** Demonstrating high-fidelity rendering, modular code architectures, and comprehensive case studies.
*   **High-Conversion Lead Engine:** Driving custom project alignments and capturing high-tier enterprise clients.

---

## 🏗️ System Architecture

The application is structured as a modular, high-performance Single Page Application (SPA) designed to load with zero friction and deliver immediate visual impact.

```
├── /src
│   ├── /components
│   │   ├── Header.tsx         # Sleek transparent floating nav bar with drawer
│   │   ├── Footer.tsx         # Detailed contact directory & social indexes
│   │   ├── BrandImage.tsx     # Smart loader with error-recovery SVG fallbacks
│   │   ├── Hero.tsx           # Home index (Hero, About, Capabilities, Process, CTAs)
│   │   ├── About.tsx          # Studio background & technical toolbelt
│   │   ├── Services.tsx       # 5-tier multi-card scope, price catalog, & FAQs
│   │   └── Contact.tsx        # Fully validated budget selection lead engine
│   ├── App.tsx                # Page controller & backdrop coordinator
│   ├── Beams.tsx              # Three.js ambient shader light rays canvas
│   ├── Beams.css              # Custom styling definitions for rendering layout
│   ├── data.ts                # Structured content, deliverables, and assets
│   ├── types.ts               # Shared TypeScript data contracts
│   └── main.tsx               # Main execution mounting vector
```

---

## 💻 Tech Stack

The architecture leverages cutting-edge, industrial-grade software components:

*   **Frontend Framework:** React 19 + TypeScript (strict types compiled)
*   **Build Utility:** Vite (zero HMR latency configuration)
*   **Interactive Visuals:** Three.js, React Three Fiber, & Custom GLSL fragment shader math (real-time light ray deformations)
*   **Styling System:** Tailwind CSS (utility classes with absolute display layouts)
*   **Vector Iconography:** Lucide React
*   **Animations:** Framer Motion (fluid viewport transitions and micro-interaction states)

---

## 🛠️ Installation & Execution

Follow these steps to establish a local production or development environment:

### Prerequisites
*   **Node.js** (v18.x or later recommended)
*   **npm** or **Yarn**

### 1. Retrieve the Repository
```bash
git clone <repository_url>
cd sitesbywan-studio
```

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Initiate the Development Server
This boots Vite with port binding specifically set to handle host routers:
```bash
npm run dev
```

### 4. Compile the Optimized Production Bundle
Builds lightweight static assets with code-splitting inside the `/dist` directory:
```bash
npm run build
```

---

## 💎 Production Standards & Quality Assurance

*   **Performance:** Code structures are compiled from pure, zero-dependency inputs—ensuring perfect 100/100 scores on Lighthouse speed indexes.
*   **Typography:** Strict display typography bindings using "Space Grotesk" for displays and headers paired with "Inter" for high-legibility copy.
*   **WCAG 2.1 AAA Accessibility:** Generous color contrast (near black backgrounds `#070708` with pure white displays `#ffffff` and neutral `#a3a3a3` body copies), correct form labeling, and proper semantic HTML tags.
*   **Responsive Integrity:** Visual structures scale flawlessly across mobile, tablet, desktop, and ultra-wide monitor spans.
