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
  cvPdfUrl: '/assets/cv/CV_Farid_Satria_2026.pdf',
  cvPdfUrlId: '/assets/cv/CV_Farid_Satria_2026_ID.pdf',
  years: 6,
  summary: 'Results-driven Software Engineer with 6+ years of experience building and modernizing enterprise-grade Financial ERP, Budgeting (RAB), General Ledger Accounting, and Student Billing platforms (IFSS-2), alongside event-driven Java microservices (ISMAYA+), offline-first mobile POS solutions (Ano POS), and AI-assisted engineering workflows. Proven track record in leading technical execution and code architecture across backend microservices and back-office portals, managing 35+ microservice configurations across multi-cluster GitOps pipelines, and enforcing strict CI/CD quality gates (1,500+ unit tests, zero SonarQube issues).',
};

export const experience = [
  {
    role: 'Full-Stack & Back-End Software Engineer (Technical Lead – IFSS-2)',
    company: 'PT Buana Varia Komputama (PT Harmonix Teknologi Peentar)',
    period: text('January 2025 – December 2026', 'Januari 2025 – Desember 2026'),
    bullets: [
      text('Delegated by engineering management to lead end-to-end technical execution, code style/architecture standards, and core IFSS-2 delivery for Universitas Mercu Buana across 35+ enterprise microservices.', 'Dipercaya manajemen engineering untuk memimpin eksekusi teknis end-to-end, standar kode/arsitektur, dan delivery fitur inti IFSS-2 Universitas Mercu Buana pada 35+ microservice enterprise.'),
      text('Modernized legacy modules into domain-separated Spring Boot 3 / Java 21 microservices: accounting, authentication, student, organization, partner, HR, governance, address, and notification; REST APIs, OpenAPI/Swagger, OAuth 2.0 / JWT.', 'Memodernisasi modul legacy menjadi microservice Spring Boot 3 / Java 21 berbasis domain: accounting, authentication, student, organization, partner, HR, governance, address, dan notification; REST API, OpenAPI/Swagger, OAuth 2.0 / JWT.'),
      text('Built RAB planning and budget ceiling pessimistic locking, RAB/Non-RAB transfers, Payment Requests, Cash Advances (CAR), LPJ, Petty Cash, Payment Vouchers with atomic numbering/concurrency locks, and Cheque Clearance.', 'Membangun perencanaan RAB dan pessimistic locking pagu anggaran, transfer RAB/Non-RAB, Payment Request, Cash Advance (CAR), LPJ, Petty Cash, Payment Voucher dengan penomoran atomik/concurrency lock, serta Cheque Clearance.'),
      text('Delivered double-entry journals, General Ledger, Subledger, Trial Balance, Balance Sheet, Profit & Loss, Tax Reports, Cash/Bank Reconciliation, Student Billing, and non-destructive Monthly Closing.', 'Mengembangkan jurnal double-entry, General Ledger, Subledger, Trial Balance, Balance Sheet, Profit & Loss, laporan pajak, rekonsiliasi kas/bank, tagihan mahasiswa, dan Monthly Closing non-destruktif.'),
      text('Built Next.js App Router / TypeScript portals with React Hook Form, Zod, Zustand, PrimeReact, and Tailwind CSS; integrated MinIO, Redis, JasperReports, and Apache POI.', 'Membangun portal Next.js App Router / TypeScript dengan React Hook Form, Zod, Zustand, PrimeReact, dan Tailwind CSS; mengintegrasikan MinIO, Redis, JasperReports, serta Apache POI.'),
      text('Managed GitLab CI/CD and Argo CD GitOps for 36+ services across Mercubuana, Aori, and Kimia Farma clusters; enforced SonarQube quality gates with 1,500+ backend tests, 865+ frontend tests, zero SonarQube issues, and Playwright E2E tests.', 'Mengelola GitLab CI/CD dan Argo CD GitOps untuk 36+ service di cluster Mercubuana, Aori, serta Kimia Farma; menerapkan quality gate SonarQube dengan 1.500+ test backend, 865+ test frontend, nol isu SonarQube, serta test E2E Playwright.'),
      text('Operated as an AI Agent Manager orchestrating multi-agent engineering workflows and an AI Gateway across 11+ LLM providers (using tools such as 9Router, OpenCode, Claude Code, Codex, Hermes, and Pi)—optimizing token efficiency, model selection, quota pools, fallback chains, semantic caching, and structured Markdown documentation & context governance (AGENTS.md / manage.md) for cost-effective, consistent delivery.', 'Berperan sebagai AI Agent Manager yang mengorkestrasi alur engineering multi-agent dan AI Gateway di 11+ provider LLM (menggunakan tools seperti 9Router, OpenCode, Claude Code, Codex, Hermes, dan Pi)—mengoptimalkan efisiensi token, pemilihan model, quota pool, fallback chain, semantic caching, serta tata kelola dokumentasi & aturan konteks Markdown (AGENTS.md / manage.md) untuk delivery yang hemat biaya dan konsisten.'),
    ],
  },
  {
    role: 'Full-Stack Web & Mobile Developer',
    company: 'PT Sarana Integrasi Informatika Nusantara',
    period: text('September 2023 – December 2024', 'September 2023 – Desember 2024'),
    bullets: [text('Built Notulensia & Back-Office CRM with React.js, TypeScript, Google Meet API, WhatsApp/Email reminders, and automated PDF recaps; developed cross-platform Android/iOS Mobile POS with Flutter, Dart, SQLite, Supabase, Firebase Auth, barcode scanning, and Shorebird OTA.', 'Membangun Notulensia & Back-Office CRM dengan React.js, TypeScript, Google Meet API, pengingat WhatsApp/Email, dan rekap PDF otomatis; mengembangkan Mobile POS Android/iOS dengan Flutter, Dart, SQLite, Supabase, Firebase Auth, barcode scanning, dan Shorebird OTA.')],
  },
  {
    role: 'Back-End Developer', company: 'Ismaya Group',
    period: text('October 2022 – August 2023', 'Oktober 2022 – Agustus 2023'),
    bullets: [text('Engineered core Java Quarkus, Apache Kafka, and PostgreSQL microservices for ISMAYA+ (formerly FOOMA), with 500K+ Downloads on Google Play (4.4★): live event token payment and self-service refunds, customer segmentation, loyalty coins/vouchers, mission gamification, and back-office APIs.', 'Mengembangkan microservice inti Java Quarkus, Apache Kafka, dan PostgreSQL untuk ISMAYA+ (sebelumnya FOOMA), dengan 500K+ unduhan di Google Play (4.4★): pembayaran token live event dan refund mandiri, segmentasi pelanggan, loyalty coin/voucher, gamifikasi misi, serta API back-office.')],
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
    id: 'ifss-2', shortTitle: 'IFSS-2 — Mercu Buana', title: 'IFSS-2 (Integrated Financial & Student System) — Universitas Mercu Buana',
    image: '/images/job-5.webp', period: text('2025 – 2026', '2025 – 2026'),
    attribution: text('Technical Project Lead', 'Technical Project Lead'),
    description: text('RAB Budgeting & Ceiling Control; Financial Disbursement, Treasury & Student Billing; General Ledger & Double-Entry Accounting Engine.', 'RAB Budgeting & Kontrol Pagu Anggaran; Pencairan Keuangan, Treasury & Tagihan Mahasiswa; General Ledger & Mesin Akuntansi Double-Entry.'),
    stack: ['Java 21', 'Spring Boot 3', 'Next.js App Router', 'PrimeReact', 'Zustand', 'MinIO', 'JasperReports', 'Apache POI', 'Argo CD'],
  },
  {
    id: 'ano-pos', shortTitle: 'Ano POS', title: 'Ano POS — Offline-First Multi-Tenant Mobile Point-of-Sale',
    image: '/images/job-4.webp', period: text('March 2024 – Present', 'Maret 2024 – Sekarang'),
    attribution: text('Independent product · Published on Google Play Store', 'Produk independen · Dipublikasikan di Google Play Store'),
    description: text('Multi-tenant local database isolation, atomic/idempotent checkout, COGS (HPP) estimation, warehouse transfers, Bluetooth thermal printing, and Shorebird OTA.', 'Isolasi database lokal multi-tenant, checkout atomik/idempoten, estimasi HPP, transfer gudang, cetak thermal Bluetooth, dan Shorebird OTA.'),
    stack: ['Flutter', 'Dart 3.7', 'BLoC', 'bloc_concurrency', 'PowerSync', 'SQLite', 'Supabase', 'Shorebird OTA'],
  },
  {
    id: 'ismaya-plus', shortTitle: 'ISMAYA+ (formerly FOOMA)', title: 'ISMAYA+ (formerly FOOMA) — F&B, Loyalty & Live Event Super-App',
    image: '/images/job-2.webp', period: text('2022 – 2023', '2022 – 2023'),
    attribution: text('Ismaya Group · 500K+ Downloads on Google Play (4.4★)', 'Ismaya Group · 500K+ unduhan di Google Play (4.4★)'),
    description: text('Event-driven microservices for loyalty rewards, vouchers, missions, and live event token payments and refunds.', 'Microservice event-driven untuk loyalty reward, voucher, misi, serta pembayaran dan refund token live event.'),
    stack: ['Java', 'Quarkus', 'Apache Kafka', 'PostgreSQL'],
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
  { title: 'Back-End & Enterprise', skills: ['Java 21', 'Spring Boot 3', 'Quarkus', 'REST APIs', 'OpenAPI/Swagger', 'OAuth 2.0 / JWT', 'JasperReports', 'Apache POI', 'PHP MVC'] },
  { title: 'Front-End & Mobile', skills: ['Next.js App Router', 'React', 'TypeScript', 'JavaScript', 'React Hook Form', 'Zod', 'Zustand', 'PrimeReact', 'Tailwind CSS', 'Flutter', 'Dart 3.7', 'BLoC', 'PowerSync', 'Shorebird OTA', 'Playwright'] },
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
