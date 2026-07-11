import { Project, Experience, TechStackItem } from "./types";

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-addicor",
    company: "Addicor Technologies",
    role: "Front-end Developer",
    period: "JAN 2024 — PRESENT",
    tag: "FRONT-END DEVELOPER",
    description:
      "Building responsive and scalable web applications using React.js and Next.js, focusing on performance, accessibility, and seamless user experiences through close collaboration with design and backend teams.",
    bulletPoints: [
      "Developed responsive and user-friendly web interfaces by transforming UI/UX designs into production-ready applications.",
      "Built scalable front-end solutions using HTML, CSS, JavaScript, React.js, and Next.js.",
      "Optimized application performance and ensured cross-browser compatibility across desktop and mobile devices.",
      "Collaborated with designers and backend developers to deliver consistent, high-quality user experiences.",
      "Followed modern development best practices for code quality, accessibility, maintainability, and reusable component architecture.",
    ],
  },
  {
    id: "exp-addicor-intern",
    company: "Addicor Technologies",
    role: "Web Developer Intern",
    period: "AUG 2023 — NOV 2023",
    tag: "WEB DEVELOPER INTERN",
    description:
      "Contributed to front-end development projects while gaining practical experience with modern web technologies, version control, and responsive application development.",
    bulletPoints: [
      "Built responsive web pages using HTML, CSS, JavaScript, and React.js under the guidance of senior developers.",
      "Integrated REST APIs into front-end applications to display dynamic data efficiently.",
      "Worked with Git for version control and collaborated using an industry-standard development workflow.",
      "Applied responsive design principles to ensure consistent experiences across different screen sizes.",
      "Strengthened understanding of modern development practices, debugging techniques, and component-based architecture.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-pulse",
    title: "Pulse Analytics",
    description:
      "Real-time observability platform for distributed microservices with 50ms latency metrics.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZKnCblnfYd6dQZTnfZK5c2_4y3nYkdvbjj_ADrJW8ATiuCHZzBHGMH_GUgLolXgSyUd4gvHRu-lp5JXHIBYP8eozlOyHyiqWW2SOyd8wVljCaMpHjYxIC2-OymNIZzOF0UTGeu2YSClC1WSOeP52cutx4s5HOmxLhB1JvknXIZAQ6Y-D7mubWVTIFX65EMAOlWcxF575jCDD-r9KCFA6e46S6CEpRmstk01DVNwVsxjZaX-0fdyazUoE8_YpBJO7ZiT0-xFYT-HHp",
    tags: ["React", "D3.js", "WebSockets", "Go", "gRPC"],
    duration: "6 Months",
    role: "Lead Architect",
    features: [
      "Interactive microservice trace explorer with automated anomaly highlights.",
      "Streaming line-chart visualizations handling up to 50,000 data points per second.",
      "Custom filtering and aggregation engine running completely in a Web Worker.",
      "Dark mode UI with colorblind-safe observability palette and glowing status nodes.",
    ],
    challenges: [
      "Problem: Rendering incoming stream of millisecond-level metric spikes caused massive main-thread lag.",
      "Solution: Implemented double-buffered HTML5 Canvas overlays combined with off-the-main-thread data parsing in Web Workers.",
    ],
    metrics: [
      "50ms real-time metric-to-screen delay",
      "Under 1.5% CPU footprint during intense bursts",
      "Over 40k active servers monitored simultaneously",
    ],
    link: "#",
  },
  {
    id: "proj-aurora",
    title: "Aurora UI",
    description:
      "A high-fidelity React component library focused on accessibility and motion-first interactions.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC4SDIciw2cOjwA6AFtI1AoP-F7uYN7YcG7Tyice_1MGAjg0zg766PngPtyfn7zJwRdPC5gWBiSi-Y5xxFQbruRWM_QP9d8qIsdd_vtEZuqWZPhAkqjB4X5O4ib6X9wVMqcA9DcDcyp1C8WOfaPU9TClgomXv-M3DUJwMbCG3Gzkkzv8to5ZOyy9AVcu0dNl-s1sMpRrawPb16VIKA8kDG_ozN3ZfwU1q21MMZSazofTAbR4eyqlYq0EmZlTraiy0q_PE4LWtE1TaPN",
    tags: ["React", "TypeScript", "Tailwind", "Framer Motion", "Radix UI"],
    duration: "4 Months",
    role: "Principal UI Developer",
    features: [
      "Stunning translucent glass designs utilizing modern backdrop-filter utilities.",
      "Spring-physics layout transitions and gesture-driven bottom drawers.",
      "Fully keyboard accessible modal and dropdown primitives matching WAI-ARIA specs.",
      "Extremely light bundle size - under 8KB gzipped for core layout elements.",
    ],
    challenges: [
      "Problem: Framer Motion layout transitions stuttered on lower-end mobile devices due to repaints.",
      "Solution: Standardized on hardware-accelerated CSS transform-only animations (translate3d, scale) and passive event listeners.",
    ],
    metrics: [
      "100% accessibility score on Lighthouse audits",
      "3.2KB gzipped core layout overhead",
      "Over 12,000 developer stars on GitHub",
    ],
    link: "#",
  },
  {
    id: "proj-nexus",
    title: "Nexus Engine",
    description:
      "Low-level graphic rendering engine optimized for WebGPU and real-time raytraced shadows.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCkATlnCvI39Q2OiRd0U8QJki_ZpZ_qYrwtXa4Twce1lzwmEXfyWW7MZcn4nPv37ESdTkunMWl53u5HcBojjRbxwP7ApJ9PZ3nDY1ziU-YVRewEYtB_1xUPqD6ARrVwiAY3px270S8_DFzs4O_z48uP2k2rU-LYWiuAPgBf7hzXP1R9WFO3zNCoxvrdtZnLEj-7Gwdn9d4xuizYbRPfnaTJuO3SYM2hE_78umIFiKxKtrcCmsiQ2Z_yucUMLwh9At5XXI9HoU0CkU7",
    tags: ["WebGPU", "Rust", "WASM", "WGSL", "TypeScript"],
    duration: "9 Months",
    role: "Solo Developer & Researcher",
    features: [
      "Custom WebGPU pipeline rendering multi-million polygon models inside standard browser frames.",
      "GPU-driven cluster shading and real-time distance-field soft shadows.",
      "WASM binary compiled from Rust for ultra-fast geometry pre-processing.",
      "Interactive code node editor for live shader editing with hot-reloading.",
    ],
    challenges: [
      "Problem: Complex shadow rendering formulas severely degraded frame-rates on mobile GPUs.",
      "Solution: Engineered a dynamic Level of Detail (LOD) downsampler that scales rendering fidelity on the fly based on current frame timing.",
    ],
    metrics: [
      "Solid 60 FPS on integrated mobile GPUs",
      "94% faster geometry parsing than pure JS",
      "Used as standard teaching sandbox in 3 universities",
    ],
    link: "#",
  },
];

export const TECH_STACKS: TechStackItem[] = [
  // Frontend
  {
    name: "React 19",
    category: "frontend",
    proficiency: 5,
    description:
      "Core library for modular, stateful UI development with concurrent features.",
  },
  {
    name: "Next.js",
    category: "frontend",
    proficiency: 5,
    description:
      "Server-side rendering, hybrid static sites, and routing optimization.",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    proficiency: 5,
    description:
      "Utility-first CSS styling for rapid, highly responsive interface design.",
  },
  {
    name: "TypeScript",
    category: "frontend",
    proficiency: 5,
    description:
      "Strict typing for robust, scale-ready codebases and dev confidence.",
  },

  // Backend & APIs
  {
    name: "Node.js",
    category: "backend",
    proficiency: 5,
    description:
      "High-performance JavaScript runtime for scalable backend microservices.",
  },
  {
    name: "Express/ Next Js",
    category: "backend",
    proficiency: 5,
    description: "Lightweight API route design with middleware architectures.",
  },
  {
    name: "MongoDB",
    category: "backend",
    proficiency: 3,
    description:
      "Document-oriented NoSQL database for scalable, flexible data storage and high-performance queries.",
  },
  {
    name: "SQL",
    category: "backend",
    proficiency: 1,
    description:
      "Structured storage, complex query modeling, and transactional reliability.",
  },

  // Low Level & Graphics
  {
    name: "Photoshop and visual effects",
    category: "systems",
    proficiency: 4,
    description:
      "Hardware-accelerated parallel computation and high-perf web graphics.",
  },
  {
    name: "Chrome DevTools",
    category: "systems",
    proficiency: 4,
    description:
      "Debugging, profiling, and optimizing web applications using Performance, Lighthouse, and Core Web Vitals.",
  },
  {
    name: "Accessibility & SEO",
    category: "systems",
    proficiency: 4,
    description:
      "Implementing accessible, semantic, and search-engine-friendly web applications.",
  },
  {
    name: "GSAP",
    category: "systems",
    proficiency: 5,
    description:
      "High-performance animations and interactive motion design for smooth, engaging web experiences.",
  },

  // Build & Workflow
  {
    name: "Vite / esbuild",
    category: "tools",
    proficiency: 5,
    description:
      "Lightning-fast bundler orchestration and compilation tooling.",
  },
  {
    name: "Docker",
    category: "tools",
    proficiency: 4,
    description:
      "Containerization and deployment architecture for isolated cloud microservices.",
  },
  {
    name: "Git & CI/CD",
    category: "tools",
    proficiency: 5,
    description:
      "Automated test execution, quality lint gates, and continuous delivery.",
  },
  {
    name: "Framer Motion",
    category: "tools",
    proficiency: 5,
    description:
      "Orchestrating layout transitions, gesture controls, and spring animations.",
  },
];
