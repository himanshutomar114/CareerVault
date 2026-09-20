# 🚀 Career Vault

<div align="center">

  **An all-in-one AI-powered career platform designed to accelerate professional growth.**

  [![Next.js](https://img.shields.io/badge/Next.js-15.1-black?logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
  [![Prisma](https://img.shields.io/badge/Prisma-6.2-2D3748?logo=prisma)](https://www.prisma.io/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
  [![Google Gemini](https://img.shields.io/badge/Gemini-3.6_Flash-orange?logo=google)](https://aistudio.google.com/)
  [![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?logo=clerk)](https://clerk.com/)

</div>

---

## 📌 Overview

**Career Vault** is a modern, full-stack AI career acceleration application. It empowers job seekers and professionals with personalized AI-driven tools to craft ATS-friendly resumes, generate targeted cover letters, practice adaptive mock interviews, and access real-time industry and salary insights.

---

## ✨ Features

- **📄 Smart Resume Builder**:
  - Structured entry forms for Work Experience, Education, and Projects.
  - Project entries support tech stacks and live repository/demo links.
  - One-click **"Improve with AI"** to elevate bullet points and impact descriptions.
  - Live split-view Markdown preview.
  - Instant client-side PDF export.

- **✉️ AI Cover Letter Generator**:
  - Generates tailored cover letters aligned with specific job descriptions and company profiles.
  - Built-in Markdown editor for easy customization and management.

- **🎯 Adaptive Mock Interview Prep**:
  - Generates role-specific technical and behavioral questions using Google Gemini.
  - Instant scoring, performance analytics charts, and actionable AI improvement tips.
  - Tracks historical performance across multiple practice sessions.

- **📈 Industry Insights & Trends**:
  - Live salary brackets, growth rate forecasts, key trends, and recommended skills.
  - Automated weekly cron refresh powered by Inngest.

- **🔐 User Management & Onboarding**:
  - Seamless authentication powered by Clerk.
  - Profile onboarding tailored to industry domains and specializations.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router, Turbopack), React 19, Tailwind CSS, Shadcn UI, Lucide Icons
- **Backend**: Next.js Server Actions, Route Handlers
- **Database & ORM**: Neon Serverless PostgreSQL, Prisma ORM
- **AI Engine**: Google Gemini API (`gemini-3.6-flash`) via `@google/generative-ai`
- **Authentication**: Clerk (`@clerk/nextjs`)
- **Background Jobs**: Inngest
- **Validation**: React Hook Form, Zod

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js**: `v18+` (recommended: Node `v20+`)
- **npm** or **yarn** / **pnpm**
- A **Neon PostgreSQL** database
- A **Clerk** account for authentication
- A **Google AI Studio** Gemini API key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/himanshutomar114/CareerVault.git
   cd CareerVault
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and configure the variables:

   ```env
   # Database (Neon PostgreSQL)
   DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require&connect_timeout=30&pool_timeout=30"

   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...

   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

   # Google Gemini API
   GEMINI_API_KEY=AIzaSy...
   ```

4. **Sync Prisma Database Schema**:
   ```bash
   npx prisma db push
   ```

5. **Start the Development Server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
├── actions/             # Server actions (AI generation, resume, user, dashboard)
├── app/                 # Next.js App Router (pages, layouts, API routes)
│   ├── (auth)/          # Authentication pages (sign-in, sign-up)
│   ├── (main)/          # Dashboard, resume builder, interview, onboarding
│   └── api/inngest/     # Inngest webhook route handler
├── components/          # Reusable UI components & layouts
├── data/                # Static data (industries, FAQs, features)
├── hooks/               # Custom React hooks (useFetch)
├── lib/                 # Prisma client, Inngest client, utility helpers
├── prisma/              # Prisma schema and database migrations
└── public/              # Static assets, branding logo, favicon
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
