# ConsultPrep AI – Product Requirements Document (PRD)

## 1. Product Overview
**ConsultPrep AI** is an AI-powered pre-consultation assistant that helps patients prepare for doctor visits by collecting symptoms, medical history, medications, allergies, previous surgeries, and medical reports into a concise doctor-ready summary. The app also suggests the most appropriate healthcare professional to consult (guidance only, not a diagnosis).

### Problem
Patients often forget important medical details during consultations, while doctors spend valuable time gathering basic information instead of focusing on treatment.

### Target Users
- Adults visiting doctors
- Patients with chronic conditions
- Elderly patients
- Parents/caregivers managing family healthcare

### Core Value Proposition
Generate a doctor-ready consultation summary in under 3 minutes.

---

# 2. Product Roadmap

## Phase 1 – MVP (Workshop)
### Goal
Prepare patients for a consultation.

### Features
- Patient profile (name, age, gender)
- Enter symptoms
- AI follow-up questions
- Optional report upload
- AI-generated doctor summary
- Suggested healthcare professional (guidance only)
- Share/download summary

---

## Phase 2 – Personal Health Profile
- Persistent medical history
- Allergies
- Current medications
- Previous surgeries
- Chronic diseases
- Emergency contacts
- Family profiles

---

## Phase 3 – Intelligent Medical Records
- Prescription upload
- Lab report upload
- OCR extraction
- Medication extraction
- Diagnosis extraction
- Medical timeline
- Search medical records

---

## Phase 4 – Medication & Report Assistant
- Medicine explanations
- Dosage reminders
- Medication schedule
- Side effects
- Drug interaction alerts
- Lab report explanations
- Trend comparison

---

## Phase 5 – Health & Lifestyle Tracking
- Weight tracking
- Blood pressure
- Blood sugar
- Sleep tracking
- Water intake
- Food logging
- AI meal recognition
- Nutrition insights

---

## Phase 6 – AI Health Companion
- Health Q&A
- Explain medical terms
- Consultation history
- Personalized health insights
- Voice assistant
- Multilingual support

---

## Phase 7 – Healthcare Integrations
- Doctor discovery
- Appointment booking
- Teleconsultation
- Hospital/EHR integration
- Wearable integration
- Calendar sync
- Insurance integration

---

## Phase 8 – Preventive Care
- Health trends
- Preventive reminders
- Vaccination tracking
- Chronic disease management
- Family health dashboard
- Wellness recommendations

---

# 3. Style Guide

## Color Palette
- Primary: #2563EB (Medical Blue)
- Secondary: #14B8A6 (Teal)
- Success: #22C55E
- Warning: #F59E0B
- Error: #EF4444
- Background: #F8FAFC
- Surface: #FFFFFF
- Text Primary: #0F172A
- Text Secondary: #64748B

## Typography
- Modern, clean, accessible
- Rounded corners (12–16px)
- Large headings
- High contrast
- Simple icons
- Minimal visual clutter

## Overall Look
- Calm, trustworthy, healthcare-focused
- Card-based layout
- Plenty of whitespace
- Friendly AI assistant
- Accessibility-first

---

# 4. Tech Stack

## Mobile
- React Native
- Expo

## Backend
- Supabase

## Database
- Supabase PostgreSQL

## Storage
- Supabase Storage

## Authentication
- Supabase Auth

## AI
- OpenAI or Claude API

---

# 5. Screens

## Phase 1 (MVP)
1. Splash Screen
2. Welcome / Onboarding
3. Patient Profile
4. Symptoms Entry
5. AI Follow-up Questions
6. Upload Reports
7. Consultation Summary
8. Suggested Specialist
9. Share / Download Summary

## Phase 2
10. Dashboard
11. Health Profile
12. Medical History
13. Allergies
14. Medications
15. Surgeries
16. Family Profiles

## Phase 3
17. Medical Records
18. OCR Processing
19. Medical Timeline
20. Record Details
21. Search Records

## Phase 4
22. Medicine Details
23. Medication Schedule
24. Lab Report Explanation

## Phase 5
25. Health Dashboard
26. Weight Tracker
27. Blood Pressure
28. Blood Sugar
29. Sleep Tracker
30. Water Intake
31. Food Log
32. Nutrition Insights

## Phase 6
33. AI Health Chat
34. Consultation History
35. Health Insights

## Phase 7
36. Doctor Finder
37. Appointment Booking
38. Teleconsultation
39. Insurance
40. Connected Devices

## Phase 8
41. Preventive Care
42. Vaccinations
43. Wellness Dashboard
44. Family Health Dashboard

---

# 6. First Fully Functional Flow (Highest Priority)

The first complete end-to-end flow should be:

Welcome
→ Patient Profile
→ Enter Symptoms
→ AI Follow-up Questions
→ Upload Report (Optional)
→ Generate Consultation Summary
→ Suggested Specialist
→ Share Summary

This flow demonstrates the product's core value and should be completed before any additional functionality.

