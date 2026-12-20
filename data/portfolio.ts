export type LocalizedText = { en: string; id: string };
const text = (en: string, id: string): LocalizedText => ({ en, id });

export const profile = {
  name: 'Farid Satria',
  title: 'Senior Full-Stack, Back-End & AI-Native Software Engineer',
  location: 'Surabaya, Indonesia',
  email: 'faridsatria24@gmail.com',
  phone: '+62 895-3584-96255',
  url: 'https://www.difast.my.id/',
  cvUrl: '/assets/cv/CV_Farid_Satria_2026.docx',
  cvUrlId: '/assets/cv/CV_Farid_Satria_2026_ID.docx',
  cvPdfUrl: '/assets/cv/CV_Farid_Satria_2026.pdf',
  cvPdfUrlId: '/assets/cv/CV_Farid_Satria_2026_ID.pdf',
  years: 6,
  summary: 'Senior Full-Stack & Back-End Software Engineer with 6+ years of experience developing and modernizing enterprise-grade financial ERP, budgeting (RAB), general ledger accounting, and student billing systems. Experienced in building event-driven Java microservices, offline-first mobile POS applications, and AI-assisted engineering workflows. Proficient in Java (Spring Boot, Quarkus), Next.js / React (TypeScript), Flutter (Dart), PostgreSQL, Redis, Kubernetes / Argo CD, and AI Engineering (AI Gateway & Token Optimization, Local MLX Inference, MCP, Multi-Agent Orchestration, Markdown Context Governance). Proven track record of leading technical execution and code architecture across backend microservices and back-office portals, managing 35+ microservice configurations across multi-cluster GitOps pipelines, and enforcing strict CI/CD quality gates (1,500+ unit tests, zero SonarQube issues).',
};

export const experience = [
  {
    role: 'Full-Stack & Back-End Software Engineer (Technical Lead)',
    company: 'PT Buana Varia Komputama (PT Harmonix Teknologi Peentar)',
    period: text('January 2025 – December 2026', 'Januari 2025 – Desember 2026'),
    bullets: [
      text('Led end-to-end technical execution, architecture standards, and legacy modernization into 35+ domain-separated Spring Boot / Java microservices for the Institutional Financial Support System (Universitas Mercu Buana) with REST APIs, OpenAPI/Swagger, and OAuth 2.0 / JWT.', 'Memimpin eksekusi teknis end-to-end, standar arsitektur, dan modernisasi modul legacy menjadi 35+ microservice Spring Boot / Java berbasis domain untuk Institutional Financial Support System (Universitas Mercu Buana) dengan REST API, OpenAPI/Swagger, dan OAuth 2.0 / JWT.'),
      text('Directed delivery of the Institutional Financial Support System’s three core financial pillars—RAB Budgeting & Ceiling Control, Treasury & Student Billing, and Double-Entry General Ledger with non-destructive Monthly Closing (technical breakdown in Projects).', 'Mengarahkan delivery tiga pilar keuangan inti Institutional Financial Support System—Penganggaran RAB & Pagu Anggaran, Treasury & Tagihan Mahasiswa, serta General Ledger Double-Entry dengan Tutup Buku Bulanan non-destruktif (rincian pada bagian Proyek).'),
      text('Standardized enterprise ERP back-office portals in Next.js App Router / TypeScript (React Hook Form, Zod, Zustand, PrimeReact, Tailwind CSS) with MinIO storage, Redis caching, and JasperReports / Apache POI exports.', 'Menstandarisasi portal back-office ERP menggunakan Next.js App Router / TypeScript (React Hook Form, Zod, Zustand, PrimeReact, Tailwind CSS) terintegrasi MinIO, Redis cache, serta ekspor JasperReports / Apache POI.'),
      text('Managed GitLab CI/CD and Argo CD GitOps for 36+ services across Mercubuana, Aori, and Kimia Farma clusters—sustaining 1,500+ backend tests, 865+ frontend tests, Playwright E2E tests, and passing SonarQube Quality Gates with zero issues.', 'Mengelola GitLab CI/CD dan Argo CD GitOps untuk 36+ service di cluster Mercubuana, Aori, dan Kimia Farma—menjaga 1.500+ test backend, 865+ test frontend, test E2E Playwright, serta lolos SonarQube Quality Gate dengan nol isu.'),
      text('Operated as an AI Agent Manager orchestrating multi-agent workflows and an AI Gateway across 11+ LLM providers (9Router, OpenCode, Claude Code, Codex, Hermes, Pi)—optimizing token efficiency, quota pools, fallback chains, semantic caching, and Markdown context governance (AGENTS.md / manage.md).', 'Berperan sebagai AI Agent Manager yang mengorkestrasi alur multi-agent dan AI Gateway di 11+ provider LLM (9Router, OpenCode, Claude Code, Codex, Hermes, Pi)—mengoptimalkan efisiensi token, quota pool, fallback chain, semantic caching, serta tata kelola konteks Markdown (AGENTS.md / manage.md).'),
    ],
  },
  {
    role: 'Full-Stack Web & Mobile Developer',
    company: 'PT Sarana Integrasi Informatika Nusantara',
    period: text('September 2023 – December 2024', 'September 2023 – Desember 2024'),
    bullets: [text('Built Notulensia & Back-Office CRM with React.js, TypeScript, Google Meet API, WhatsApp/Email reminders, and automated PDF recaps; developed cross-platform Android/iOS Mobile POS with Flutter, Dart, SQLite, Supabase, Firebase Auth, barcode scanning, and Shorebird OTA.', 'Membangun Notulensia & Back-Office CRM dengan React.js, TypeScript, Google Meet API, pengingat WhatsApp/Email, dan rekap PDF otomatis; mengembangkan Mobile POS Android/iOS dengan Flutter, Dart, SQLite, Supabase, Firebase Auth, barcode scanning, dan Shorebird OTA.'),
      text('Maintained legacy Java / WildFly services behind Kong API Gateway with Spring Security OAuth 2.0 (JWT) and containerized Docker deployments.', 'Memelihara layanan legacy Java / WildFly di belakang Kong API Gateway dengan Spring Security OAuth 2.0 (JWT) serta deployment kontainer Docker.'),
    ],
  },
  {
    role: 'Back-End Developer', company: 'Ismaya Group',
    period: text('October 2022 – August 2023', 'Oktober 2022 – Agustus 2023'),
    bullets: [
      text('Built Back-Office & Customer Group segmentation systems for ISMAYA+ (formerly FOOMA, 500K+ Downloads, 4.4★) powering coin rewards, vouchers, surveys, and mission widgets with per-group configuration.', 'Membangun sistem Back-Office & segmentasi Customer Group untuk ISMAYA+ (sebelumnya FOOMA, 500K+ unduhan, rating 4.4★) yang mengaktifkan reward koin, voucher, survei, dan widget misi dengan konfigurasi per kelompok pengguna.'),
      text('Designed discount voucher validation and checkout integration, contributed to mission voucher rewards, built a user survey feedback system, and engineered live event digital token payments and self-service refunds.', 'Merancang validasi voucher diskon dan integrasinya ke alur transaksi, berkontribusi pada sistem misi berhadiah voucher, membangun sistem survei feedback pengguna, serta mengembangkan pembayaran token digital dan refund mandiri untuk live event.'),
      text('Delivered event-driven microservices in Java Quarkus, Apache Kafka, and PostgreSQL with standardized Swagger/OpenAPI documentation.', 'Mengembangkan microservice event-driven menggunakan Java Quarkus, Apache Kafka, dan PostgreSQL lengkap dengan dokumentasi Swagger/OpenAPI.'),
    ],
  },
  {
    role: 'Back-End Developer (Intern)', company: 'MyRepublic Indonesia',
    period: text('August 2022 – October 2022', 'Agustus 2022 – Oktober 2022'),
    bullets: [text('Built secure OTP generation and verification APIs for mobile login (Stella Project MVP 2) using Java and Apache Kafka.', 'Membangun API pembuatan dan verifikasi OTP yang aman untuk login mobile (Stella Project MVP 2) menggunakan Java dan Apache Kafka.')],
  },
  {
    role: 'Full-Stack Web Developer', company: 'Freelance',
    period: text('January 2020 – July 2022', 'Januari 2020 – Juli 2022'),
    bullets: [text('Built a Supply Chain & Sales Monitoring web application using PHP MVC, MySQL, JavaScript, and Bootstrap with barcode-based inventory tracking.', 'Membangun aplikasi web Supply Chain & Sales Monitoring menggunakan PHP MVC, MySQL, JavaScript, dan Bootstrap dengan pelacakan inventori berbasis barcode.')],
  },
];

export const projects = [
  {
    id: 'ifss-2', shortTitle: 'Institutional Financial Support System — Mercu Buana', title: 'Institutional Financial Support System — Universitas Mercu Buana',
    image: '/images/job-5.webp', period: text('2025 – 2026', '2025 – 2026'),
    attribution: text('Technical Project Lead', 'Technical Project Lead'),
    description: text('RAB Budgeting & Ceiling Control; Financial Disbursement, Treasury & Student Billing; General Ledger & Double-Entry Accounting Engine.', 'RAB Budgeting & Kontrol Pagu Anggaran; Pencairan Keuangan, Treasury & Tagihan Mahasiswa; General Ledger & Mesin Akuntansi Double-Entry.'),
    stack: ['Java', 'Spring Boot', 'Next.js App Router', 'PrimeReact', 'Zustand', 'MinIO', 'JasperReports', 'Apache POI', 'Argo CD'],
  },
  {
    id: 'ano-pos', shortTitle: 'Ano POS', title: 'Ano POS — Offline-First Multi-Tenant Mobile Point-of-Sale',
    image: '/images/job-4.webp', period: text('March 2024 – Present', 'Maret 2024 – Sekarang'),
    attribution: text('Independent product · Published on Google Play Store', 'Produk independen · Dipublikasikan di Google Play Store'),
    description: text('Multi-tenant local database isolation, atomic/idempotent checkout, COGS (HPP) estimation, warehouse transfers, Bluetooth thermal printing, and Shorebird OTA.', 'Isolasi database lokal multi-tenant, checkout atomik/idempoten, estimasi HPP, transfer gudang, cetak thermal Bluetooth, dan Shorebird OTA.'),
    stack: ['Flutter', 'Dart', 'BLoC', 'bloc_concurrency', 'PowerSync', 'SQLite', 'Supabase', 'Shorebird OTA'],
  },
  {
    id: 'ismaya-plus', shortTitle: 'ISMAYA+ (formerly FOOMA)', title: 'ISMAYA+ (formerly FOOMA) — F&B, Loyalty & Live Event Super-App',
    image: '/images/job-2.webp', period: text('2022 – 2023', '2022 – 2023'),
    attribution: text('Ismaya Group · 500K+ Downloads on Google Play (4.4★)', 'Ismaya Group · 500K+ unduhan di Google Play (4.4★)'),
    description: text('Customer group segmentation, discount voucher validation & checkout integration, mission voucher rewards, user feedback surveys, and live event token payments and self-service refunds.', 'Segmentasi customer group, validasi voucher diskon & integrasi checkout, sistem misi berhadiah voucher, survei feedback pengguna, serta pembayaran token dan refund mandiri pada live event.'),
    stack: ['Java', 'Quarkus', 'Apache Kafka', 'PostgreSQL', 'Swagger/OpenAPI'],
  },
  {
    id: 'ai-engineering', shortTitle: 'AI Engineering & Multi-Agent', title: 'AI Engineering, Local LLM Inference & Multi-Agent Platform',
    image: null, period: text('2026', '2026'),
    attribution: text('R&D · 9Router, omniroute, oMLX, db-tool, git-context', 'R&D · 9Router, omniroute, oMLX, db-tool, git-context'),
    description: text('Unified multi-provider LLM routing with OpenAI/Anthropic protocols, SQLite fallback and semantic caching; local Apple Silicon MLX inference via oMLX (Qwen3-Coder-30B, DeepSeek-R1, Gemma-4, Whisper); multi-agent orchestration with OpenCode, Claude Code, Codex, Hermes, Pi, MCP and /bg-watch; audited read-only PostgreSQL AI safety guardrails in db-tool.', 'Routing LLM multi-provider dengan protokol OpenAI/Anthropic, fallback SQLite dan semantic caching; inferensi lokal Apple Silicon MLX melalui oMLX (Qwen3-Coder-30B, DeepSeek-R1, Gemma-4, Whisper); orkestrasi multi-agent dengan OpenCode, Claude Code, Codex, Hermes, Pi, MCP dan /bg-watch; guardrail AI PostgreSQL read-only yang diaudit pada db-tool.'),
    stack: ['Apple MLX', 'MCP', 'Multi-Agent Orchestration', 'OpenCode', 'Claude Code', 'Codex', 'SQLite', 'PostgreSQL'],
  },
  {
    id: 'infrastructure', shortTitle: 'Cloud Infrastructure & DevOps', title: 'Infrastructure & Developer Productivity Tooling',
    image: null, period: text('2026', '2026'),
    attribution: text('R&D · k8s-infra, pg-vault, linux-dev-tool, dev-stack', 'R&D · k8s-infra, pg-vault, linux-dev-tool, dev-stack'),
    description: text('Reproducible Kubernetes infrastructure with kubeadm, Flannel, NGINX Ingress, Argo CD, Prometheus and Cloudflare Tunnel; PostgreSQL backup/restore TUI with pg-vault.', 'Infrastruktur Kubernetes yang dapat direproduksi dengan kubeadm, Flannel, NGINX Ingress, Argo CD, Prometheus dan Cloudflare Tunnel; TUI backup/restore PostgreSQL melalui pg-vault.'),
    stack: ['Kubernetes', 'Argo CD', 'Kustomize', 'SOPS', 'Prometheus', 'Cloudflare Tunnel', 'PostgreSQL'],
  },
];

export const skillCategories = [
  { title: 'Back-End & Enterprise', skills: ['Java', 'Spring Boot', 'Quarkus', 'REST APIs', 'OpenAPI/Swagger', 'OAuth 2.0 / JWT', 'JasperReports', 'Apache POI', 'PHP MVC'] },
  { title: 'Front-End & Mobile', skills: ['Next.js App Router', 'React', 'TypeScript', 'JavaScript', 'React Hook Form', 'Zod', 'Zustand', 'PrimeReact', 'Tailwind CSS', 'Flutter', 'Dart', 'BLoC', 'PowerSync', 'Shorebird OTA', 'Playwright'] },
  { title: 'AI Engineering & Agentic Tooling', skills: ['Apple MLX', 'MCP', 'Multi-Agent Orchestration', '9Router', 'omniroute', 'oMLX', 'db-tool', 'git-context', 'OpenCode', 'Claude Code', 'Codex', 'Hermes', 'Pi', '/bg-watch', 'Semantic Caching', 'Local LLM Inference'] },
  { title: 'Cloud, Kubernetes & DevOps', skills: ['Kubernetes', 'Docker', 'Argo CD', 'Kustomize', 'SOPS', 'GitLab CI/CD', 'SonarQube', 'kubeadm', 'Flannel', 'NGINX Ingress', 'Prometheus', 'Cloudflare Tunnel', 'Linux', 'k8s-infra', 'pg-vault', 'linux-dev-tool', 'dev-stack'] },
  { title: 'Databases, Storage & Messaging', skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Firebase Auth', 'Redis', 'MinIO', 'Apache Kafka'] },
];

export const education = {
  degree: text('Bachelor of Education in Electrical Engineering', 'Sarjana Pendidikan Teknik Elektro'),
  university: text('State University of Surabaya (UNESA)', 'Universitas Negeri Surabaya (UNESA)'),
  period: '2017 – 2021', gpa: '3.62 / 4.00',
  achievements: [
    text('Dewo Robotics (2018 – 2021)', 'Dewo Robotics (2018 – 2021)'),
    text('Kawah Edukasi Batch II Back-End Certification', 'Sertifikasi Back-End Kawah Edukasi Batch II'),
    text('Honorable Mention Champion KRPAI 2019', 'Honorable Mention Champion KRPAI 2019'),
  ],
};
