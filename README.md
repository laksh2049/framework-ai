# FrameworkAI 🎯

**Turn messy user feedback into prioritized product decisions in seconds.**
---

## 📋 Overview

FrameworkAI is an AI-powered product operations tool that automates the tedious process of analyzing user feedback. It applies the **MoSCoW prioritization framework** (Must have, Should have, Could have, Won't have) to raw user reviews and automatically generates production-ready Jira tickets with user stories and acceptance criteria.

**Built for Product Managers, by a Product Manager.**

---

## 🎯 The Problem

Product Managers spend **2+ hours weekly** manually:
- Reading through App Store reviews, support tickets, and survey responses
- Categorizing feedback into priority buckets
- Writing Jira tickets with proper user stories and acceptance criteria

This is **high-friction, repetitive work** that delays feature development and causes valuable user insights to slip through the cracks.

---

## ✨ Solution

FrameworkAI transforms this workflow:

**Before:** 50 reviews → 90 minutes of manual sorting → Excel sheet → Write tickets  
**After:** 50 reviews → Click "Analyze" → **45 seconds** → Ready-to-use backlog

---

## 🚀 Key Features

- **🎯 MoSCoW Prioritization:** Automatically categorizes feedback into Must/Should/Could/Won't buckets
- **📝 Auto-Generated Jira Tickets:** Each feature includes title, user story, and acceptance criteria
- **🎨 Visual Kanban Board:** Clean, interactive 4-column layout with color-coded priorities
- **⚡ Lightning Fast:** Powered by Groq's LPU infrastructure (10-20x faster than standard APIs)
- **🔒 Privacy-First:** All processing happens client-side; no data stored
- **💰 100% Free:** Built entirely on free-tier resources

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS |
| **UI Components** | shadcn/ui |
| **AI Backend** | Groq API (Llama 3.3 70B) |
| **State Management** | React Hooks |

---

## 📐 How It Works
User pastes raw feedback (reviews, surveys, support tickets)
↓
Next.js API route sends data to Groq with engineered system prompt
↓
Llama 3.3 analyzes & categorizes using MoSCoW framework
↓
Returns structured JSON with prioritized features + Jira tickets
↓
Frontend renders interactive Kanban board
↓
PM clicks cards to view/copy ready-to-use engineering tickets

Future Roadmap
CSV Export: Download prioritized backlog as spreadsheet
Integrations: Direct connections to Intercom, Zendesk, Typeform
Trend Tracking: See how themes evolve over time
Team Collaboration: Share boards with engineering teams
Custom Frameworks: RICE, Kano, Value vs Effort matrices
Multi-language Support: Analyze feedback in 10+ languages
