import type { ProjectScreenshot } from '../components/ProjectGallery';

import coverQA from '../assets/project-covers/cover-autonomous-qa.jpg';
import coverSyncUp from '../assets/project-covers/cover-syncup.jpg';
import coverExpense from '../assets/project-covers/cover-expense-tracker.jpg';

import qaDashboard from '../assets/screenshots/qa-dashboard.jpg';
import qaExploration from '../assets/screenshots/qa-exploration.jpg';
import qaTestCases from '../assets/screenshots/qa-test-cases.jpg';
import qaExecution from '../assets/screenshots/qa-execution.jpg';
import qaResults from '../assets/screenshots/qa-results.jpg';
import qaBugReports from '../assets/screenshots/qa-bug-reports.jpg';
import syncupHero from '../assets/screenshots/syncup-hero.png';
import syncupVerify from '../assets/screenshots/syncup-verify.jpg';
import syncupPillars from '../assets/screenshots/syncup-pillars.jpg';
import syncupFunctionalPillars from '../assets/screenshots/syncup-functional-pillars.png';
import syncupMilestones from '../assets/screenshots/syncup-milestones.png';
import syncupLogin from '../assets/screenshots/syncup-login.png';
import expenseDashboard from '../assets/screenshots/expense-dashboard.jpg';
import expenseChart from '../assets/screenshots/expense-chart.jpg';

export interface ArchitectureStep {
  step: string;
  label: string;
  detail: string;
}

export interface ProjectData {
  slug: string;
  route: string;
  number: string;
  badge?: string;
  title: string;
  category: string;
  tagline: string;
  shortDescription: string;
  coverImage: string;
  coverTheme: 'midnight' | 'pearl-rose' | 'pearl-mist';
  techPreview: string[];
  allTechnologies: { group: string; items: string[] }[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  liveNote?: string;
  team: string;
  theme: 'dark' | 'light';
  idea: string[];
  problem: string[];
  insideTheBuild: string[];
  howItWorks: ArchitectureStep[];
  contribution: string[];
  lessons: string[];
  screenshots: ProjectScreenshot[];
}

export const projects: ProjectData[] = [
  {
    slug: 'autonomous-ai-qa',
    route: '/work/autonomous-ai-qa',
    number: '01',
    badge: 'Flagship Project',
    title: 'AUTONOMOUS AI QA ENGINEER',
    category: 'AI-Powered Automation / Full-Stack Development',
    tagline: 'Where intelligent exploration meets automated testing.',
    shortDescription:
      'An AI-powered QA automation platform that autonomously explores web applications, generates test scenarios and executes browser-based tests to identify potential bugs.',
    coverImage: coverQA,
    coverTheme: 'midnight',
    techPreview: ['TypeScript', 'React.js', 'Fastify', 'Gemini API', 'Playwright', 'PostgreSQL'],
    allTechnologies: [
      { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Recharts'] },
      { group: 'Backend & API', items: ['Node.js', 'TypeScript', 'Fastify v5', 'Zod'] },
      { group: 'AI & Automation', items: ['Gemini API (@google/genai)', 'Playwright (Headless Chromium)'] },
      { group: 'Database & ORM', items: ['PostgreSQL', 'Prisma ORM', 'Neon'] },
      { group: 'Deployment & Tooling', items: ['Docker', 'Render', 'Git', 'GitHub'] },
    ],
    repoUrl: 'https://github.com/pranjaligitte/autonomous-ai-qa-engineer',
    liveUrl: 'https://autonomous-ai-qa-backend.onrender.com',
    liveLabel: 'Open Deployed Platform',
    liveNote:
      'Configured as a single Docker container on Render (SERVE_FRONTEND=true) serving both the Fastify API and the React dashboard. Free/starter Render instances may take a moment to wake from cold start.',
    team: 'Individual Project',
    theme: 'dark',
    problem: [
      'Manual end-to-end testing slows down fast-moving web development cycles, while brittle hand-written browser scripts often break the moment layouts or routes shift.',
      'Teams need a way to inspect authorized web applications systematically, uncover edge-case bugs quickly, and attach verifiable screenshot evidence instead of vague text descriptions.',
    ],
    idea: [
      'Autonomous AI QA Engineer pairs headless browser exploration with structured Gemini AI scenario generation. Given an authorized target URL, the platform crawls interactive routes, derives high-signal test cases using structured JSON schemas, and executes restricted browser actions in isolated Chromium contexts.',
      'Every failed run captures concrete diagnostic evidence—screenshots stored under /artifacts/*, executed action traces, console logs, and network errors—persisted in PostgreSQL through Prisma ORM.',
    ],
    insideTheBuild: [
      'Full 11-page React + TypeScript developer dashboard covering projects, route exploration, test case approval, live execution, history, results, bug reports, and settings.',
      'Fastify v5 backend structured into clean service modules: explorationService, geminiService, executionEngine, and bugReportService.',
      'Security layers including SSRF protection (urlGuard.ts) and credential sanitization (sanitizer.ts) before launching headless Chromium runs.',
      'Prisma schema modeling Project, ExplorationRun, TestCase, TestRun, TestResult, and BugReport with relational integrity.',
      'Production Docker packaging and Render Blueprint (render.yaml) bundling PostgreSQL, the unified QA platform, and an isolated Student Attendance Portal demo target.',
    ],
    howItWorks: [
      {
        step: '01',
        label: 'Authorize & Explore',
        detail: 'Submit a target URL with ownership confirmation. Playwright crawls pages safely behind SSRF guards.',
      },
      {
        step: '02',
        label: 'Generate Scenarios',
        detail: 'The Gemini SDK (@google/genai) transforms discovered routes and controls into structured JSON test cases.',
      },
      {
        step: '03',
        label: 'Execute in Chromium',
        detail: 'Approved cases run inside isolated headless Playwright contexts with strict action timeouts and step limits.',
      },
      {
        step: '04',
        label: 'Report with Evidence',
        detail: 'Failures automatically save screenshots, console/network errors, and reproduction steps as Prisma BugReports.',
      },
    ],
    contribution: [
      'Architected and built the full-stack application in TypeScript—no Python is used in this codebase.',
      'Designed the relational PostgreSQL + Prisma data model, Fastify REST API routes, Zod validation schemas, and modular artifact storage provider.',
      'Integrated the official Google Gen AI SDK for structured test case generation and Playwright for autonomous exploration and test execution.',
      'Containerized the frontend, backend, and Chromium runtime into a single deployable Docker image using Render and Neon PostgreSQL.',
    ],
    lessons: [
      'Designing deterministic safety boundaries—like SSRF checks, origin allowlists, and strict execution timeouts—matters as much as the AI generation layer itself.',
      'Structured JSON schemas dramatically reduce flaky AI output when feeding generated test plans straight into an automated browser executor.',
      'Pairing every failure with concrete screenshot artifacts and step traces transforms QA reports from guesswork into actionable debugging material.',
    ],
    screenshots: [
      {
        id: 'qa-dashboard',
        src: qaDashboard,
        alt: 'Autonomous AI QA Engineer QA Command Dashboard showing telemetry cards, Test Outcome Distribution chart, and PostgreSQL/Gemini connected indicators',
        title: 'QA Command Dashboard',
        caption: 'Central command view for Playwright execution telemetry, outcome distribution charts, recent testing activity, and live PostgreSQL & Gemini API status.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'qa-exploration',
        src: qaExploration,
        alt: 'Autonomous AI QA Engineer Playwright Website Exploration screen showing RepoAtlas target URL, completed status, HTTP 503 check, and discovered links',
        title: 'Playwright Website Exploration',
        caption: 'Same-origin Playwright discovery results for a target web app (RepoAtlas), capturing page status codes, form fields, buttons, and discovered links.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'qa-test-cases',
        src: qaTestCases,
        alt: 'Autonomous AI QA Engineer AI & Reviewed Test Cases page displaying 5 approved test cases generated by gemini-3.5-flash-lite with Playwright action steps',
        title: 'AI & Reviewed Test Cases',
        caption: 'Structured test scenarios generated using Gemini (gemini-3.5-flash-lite), showing priority badges, Playwright action steps, and expected results ready for review.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'qa-execution',
        src: qaExecution,
        alt: 'Autonomous AI QA Engineer Playwright Test Execution Runner listing 5 approved test cases ready to run in isolated Chromium contexts',
        title: 'Playwright Test Execution Runner',
        caption: 'Batch execution interface allowing selected approved tests (TC001–TC005) to run inside isolated headless Chromium contexts.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'qa-results',
        src: qaResults,
        alt: 'Autonomous AI QA Engineer Execution Evidence & Results showing 5 total tests, 1 passed, 4 failed, step trace for TC002, and captured screenshot evidence',
        title: 'Execution Evidence & Results',
        caption: 'Detailed test run breakdown showing pass/fail totals, step-by-step execution timings, console/network checks, linked bug keys, and screenshot evidence.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'qa-bugs',
        src: qaBugReports,
        alt: 'Autonomous AI QA Engineer Evidence-Backed Bug Reports view displaying BUG-001 through BUG-004 with Gemini Evidence Summary, expected vs actual behaviour, and failure screenshot',
        title: 'Evidence-Backed Bug Reports',
        caption: 'Structured defect reports (BUG-001 to BUG-004) generated from verified Playwright failures with severity filtering, reproduction steps, and failure screenshots.',
        sourceLabel: 'Application Screenshot',
      },
    ],
  },
  {
    slug: 'syncup',
    route: '/work/syncup',
    number: '02',
    title: 'SYNCUP',
    category: 'Digital Trust / Full-Stack Development',
    tagline: 'Building trust in a connected digital world.',
    shortDescription:
      'A digital trust and verification platform designed to help prevent identity fraud, fraudulent events and investment-related scams.',
    coverImage: coverSyncUp,
    coverTheme: 'pearl-rose',
    techPreview: ['JavaScript', 'Node.js', 'Fastify', 'REST APIs', 'MongoDB', 'Security'],
    allTechnologies: [
      { group: 'Backend', items: ['Node.js', 'Fastify v5', 'REST APIs', 'Mongoose'] },
      { group: 'Database', items: ['MongoDB', 'mongodb-memory-server (dev)'] },
      { group: 'Security & Auth', items: ['JWT (@fastify/jwt)', 'bcrypt (12 rounds)', 'Rate Limiting', 'Schema Validation'] },
      { group: 'Frontend', items: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'face-api.js (browser)'] },
    ],
    repoUrl: 'https://github.com/pranjaligitte/SyncUp',
    team: 'Team of 2 (Devkraft Hackathon)',
    theme: 'light',
    problem: [
      'Digital networking, event ticketing, and early-stage fundraising suffer from impersonation, fake event organizers, unverified company claims, and opaque middlemen.',
      'Traditional social platforms treat verification as a cosmetic badge instead of enforcing real workflow gates before users transact, hire, or invest.',
    ],
    idea: [
      'SyncUp rethinks professional networking around verified trust. Instead of letting unverified accounts list events or solicit investment, every high-trust action passes through multi-level identity, domain, and administrative moderation workflows.',
      'Key mechanisms include Anti-Broker Shield (direct verified owner-to-investor connections) and SyncEscrow (simulated escrow holding event funds until completion).',
    ],
    insideTheBuild: [
      'Eight Mongoose data models: User, Company, Event, Job, Post, Campaign, Referral, and B2BProject.',
      'Twelve modular Fastify REST API route groups covering auth, verification, companies, events, jobs, posts, campaigns, referrals, B2B exchange, AI tips, investment, and admin moderation.',
      'Strict requireVerified Fastify hook gating core platform endpoints behind identity and document verification approval.',
      'Automated 71-point API verification suite (tests/api-tests.js) validating auth, risk scoring, fraud auto-flagging, Anti-Broker Shield, escrow flows, and moderation.',
    ],
    howItWorks: [
      {
        step: '01',
        label: 'Identity & Face Check',
        detail: 'Users register with JWT auth and complete browser-side verification flows paired with risk-scored identity claims.',
      },
      {
        step: '02',
        label: 'Company & Domain Proof',
        detail: 'Founders submit company ownership claims validated via domain email matching and manual review fallback.',
      },
      {
        step: '03',
        label: 'Escrow & Fraud Reporting',
        detail: 'Event registrations simulate SyncEscrow holds while community fraud reports auto-flag suspicious listings.',
      },
      {
        step: '04',
        label: 'Admin Moderation Gate',
        detail: 'Administrative approval endpoints release verified listings and enable direct owner-to-investor contact via Anti-Broker Shield.',
      },
    ],
    contribution: [
      'Co-built in a team of 2 for the Devkraft Hackathon.',
      'Developed backend REST APIs, MongoDB/Mongoose data models, and multi-level verification workflows spanning identity, company ownership, business domains, and documents.',
      'Implemented verification gating, fraud reporting logic, risk assessment scoring, and moderation endpoints supporting SyncEscrow and Anti-Broker Shield.',
    ],
    lessons: [
      'Enforcing access gates at the Fastify router/hook level (requireVerified) prevents accidental bypasses across dozens of feature routes.',
      'Designing hackathon prototypes with clear assumptions—such as simulated escrow payments and an in-memory MongoDB server—keeps demos reliable and reviewable.',
      'Writing an automated API test script early caught edge cases in duplicate prevention, authorization checks, and role transitions.',
    ],
    screenshots: [
      {
        id: 'syncup-hero',
        src: syncupHero,
        alt: 'SyncUp landing page hero section showing navigation, Join the Trusted Professional Ecosystem headline, and 3D network visual',
        title: 'Landing Page — Hero View',
        caption: 'Hero ecosystem overview from the SyncUp landing page introducing verified identity, navigation, and onboarding actions.',
        sourceLabel: 'Landing · Section 1',
        objectPosition: 'center',
      },
      {
        id: 'syncup-verify',
        src: syncupVerify,
        alt: 'SyncUp Verified Human Identity section displaying face verification status badge reading Identity Verified',
        title: 'Verified Human Identity',
        caption: 'Core identity trust layer designed for fast face verification to deter bots, impersonation, and duplicate accounts.',
        sourceLabel: 'Application Screenshot',
        objectPosition: 'center',
      },
      {
        id: 'syncup-pillars',
        src: syncupPillars,
        alt: 'SyncUp Nine Pillars One Ecosystem feature overview showing Smart Promotion, Professional Network, Business Opportunity Marketplace, B2B Service Exchange, and Experienced Hiring',
        title: 'Nine Pillars — Ecosystem Features',
        caption: 'Feature showcase covering Smart Promotion, Professional Network, Business Marketplace, B2B Exchange, and Experienced Hiring.',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'syncup-functional-pillars',
        src: syncupFunctionalPillars,
        alt: 'SyncUp Functional Pillars grid showing Command Dashboard, B2B Exchange, Event Marketplace, and Talent Hub cards',
        title: 'Functional Pillars',
        caption: 'Platform capability cards highlighting the Command Dashboard, B2B Exchange, Event Marketplace, and Talent Hub.',
        sourceLabel: 'Landing · Section 2',
        objectPosition: 'center',
      },
      {
        id: 'syncup-milestones',
        src: syncupMilestones,
        alt: 'SyncUp Milestone Tracker showing Verified Nodes and Trust Volume progress bars alongside Referral Rewards card',
        title: 'Milestone Tracker & Rewards',
        caption: 'Growth tracking view featuring Verified Nodes, Trust Volume progress bars, and referral reward link generation.',
        sourceLabel: 'Landing · Section 3',
        objectPosition: 'center',
      },
      {
        id: 'syncup-login',
        src: syncupLogin,
        alt: 'SyncUp Sign In and Sign Up authentication screen',
        title: 'Authentication (Sign In / Sign Up)',
        caption: 'JWT-backed authentication flow (login.html) supporting verified onboarding and account registration.',
        sourceLabel: 'Captured Live · login.html',
        objectPosition: 'center',
      },
    ],
  },
  {
    slug: 'smart-expense-tracker',
    route: '/work/smart-expense-tracker',
    number: '03',
    title: 'SMART EXPENSE TRACKER',
    category: 'Python Development / Data Analysis / Machine Learning',
    tagline: 'Making everyday spending easier to understand.',
    shortDescription:
      'A personal expense management application that helps users monitor budgets, analyze spending patterns and forecast future spending using historical expense data.',
    coverImage: coverExpense,
    coverTheme: 'pearl-mist',
    techPreview: ['Python', 'Flask', 'Pandas', 'Matplotlib', 'Scikit-learn', 'CSV'],
    allTechnologies: [
      { group: 'Backend', items: ['Python', 'Flask'] },
      { group: 'Data & Visualization', items: ['Pandas', 'NumPy', 'Matplotlib'] },
      { group: 'Machine Learning', items: ['Scikit-learn', 'Linear Regression'] },
      { group: 'Frontend & Storage', items: ['HTML5', 'CSS3', 'CSV Persistence'] },
    ],
    repoUrl: 'https://github.com/pranjaligitte/smart-expense-tracker',
    team: 'Individual Project',
    theme: 'light',
    problem: [
      'Students and first-time earners often track daily spending mentally or across scattered notes, making it difficult to see where money actually goes or whether a monthly budget is on track.',
      'Lightweight personal tracking shouldn’t require complex cloud setup or heavy financial integrations just to understand basic spending habits.',
    ],
    idea: [
      'Smart Expense Tracker offers a clean, self-contained Flask web app backed by CSV storage. Users log expenses by date, amount, and category, immediately see remaining budget, explore a Matplotlib category distribution pie chart, and view a Linear Regression estimate of upcoming spending.',
    ],
    insideTheBuild: [
      'Flask routing (app.py) handling expense creation, CSV append/delete operations, and dynamic dashboard rendering.',
      'Pandas grouping to aggregate expenses by category and compute real-time totals against a configurable ₹5,000 budget.',
      'Matplotlib (Agg backend) generating updated pie-chart visuals saved to static/chart.png on every update.',
      'Scikit-learn LinearRegression model trained on sequential historical expense entries (when ≥2 records exist) to forecast the next spending point.',
    ],
    howItWorks: [
      {
        step: '01',
        label: 'Log or Remove Entry',
        detail: 'Submit date, amount, and category via the Flask form, persisting directly to expenses.csv.',
      },
      {
        step: '02',
        label: 'Aggregate with Pandas',
        detail: 'Reload CSV data into a DataFrame to calculate total spend, remaining budget, and category sums.',
      },
      {
        step: '03',
        label: 'Visualize Distribution',
        detail: 'Matplotlib renders a fresh category percentage pie chart using the headless Agg backend.',
      },
      {
        step: '04',
        label: 'Forecast Next Spend',
        detail: 'Scikit-learn fits a Linear Regression model over historical records to display predicted spending.',
      },
    ],
    contribution: [
      'Designed, coded, and tested end-to-end as an individual project.',
      'Implemented the Flask web server, CSV persistence workflow, Pandas aggregation logic, Matplotlib chart pipeline, and Scikit-learn forecasting integration.',
      'Built the responsive HTML5/CSS3 templates and documented the application with live screenshots.',
    ],
    lessons: [
      'Using Matplotlib’s non-interactive Agg backend is essential when rendering charts reliably inside a Flask web server.',
      'Even a compact Linear Regression pipeline teaches the practical limits of small datasets—clearly guarding predictions until enough records exist prevents misleading crashes.',
      'CSV storage keeps local experimentation effortless while highlighting clear next steps like migrating to SQLite/PostgreSQL for multi-user scaling.',
    ],
    screenshots: [
      {
        id: 'expense-dashboard',
        src: expenseDashboard,
        alt: 'Smart Expense Tracker web dashboard showing expense entry form, predicted spending ₹700, total expenses ₹1700, and budget left ₹3300',
        title: 'Expense Entry & Budget Dashboard',
        caption: 'Actual application screenshot showing date/amount/category entry alongside Predicted Spending (₹700), Total Expenses (₹1700), and Budget Left (₹3300).',
        sourceLabel: 'Application Screenshot',
      },
      {
        id: 'expense-chart',
        src: expenseChart,
        alt: 'Smart Expense Tracker expense table with four logged entries and Matplotlib category distribution pie chart',
        title: 'Expense Table & Category Pie Chart',
        caption: 'Actual application screenshot displaying logged CSV records (Books, Food, travel, shopping) with delete controls and the Matplotlib pie chart (35.3% shopping, 29.4% Food, 23.5% travel, 11.8% Books).',
        sourceLabel: 'Application Screenshot',
        objectPosition: 'center',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}
