# DaktarBondhu (ডাক্তারবন্ধু)

**An Inclusive, Bilingual Digital Healthcare Platform for Rural Communities, the Elderly, and Women**  
**Competition:** BRAC University Computer Club (BUCC) — AETHERMIND 2026: The National Innovation Challenge  
**Category:** 2.2 Medical & Healthcare  
**UN SDG Alignment:** **SDG 3, Target 3.8** (Universal Health Coverage)  
**Team:** `Team Shokhira` (`Sust_Shokhira`)  
**Live Frontend Prototype:** [daktarbondhu.vercel.app](https://daktarbondhu.vercel.app)

---

## Team Members

* **Fatiha Tasnim Upoma**
* **Ariba Sharaf Chowdhury**
* **Faria Mahmood**
* **Samia Rahman**

---

## Overview

**DaktarBondhu (ডাক্তারবন্ধু)** is a bilingual (**Bangla & English**), voice-assisted, mobile-first web healthcare platform designed to bridge the rural healthcare divide in Bangladesh. Built with an accessibility-first approach for rural households, elderly citizens, and women, the platform combines 24/7 emergency triage, specialist consultations prioritizing free and nearby doctors, offline chamber booking with 20% advance payment and live queue tracking, GPS hospital discovery, voice-guided medication reminders, an AI health assistant, and **Shastho Chorcha** prevention guides in a lightweight interface suited for low-end smartphones and variable rural network connections.

---

## Round 1 Scope & 10-Day Build Plan

> **Rulebook Compliance Notice (Sections 3.2 & 5.3):**  
> Prior to December 11, 2026 (12:00 PM), this repository contains **only the static Round 1 frontend UI mockup and documentation**. No functional backend, database, payment gateway, or live AI API code is included in Round 1; all interactive flows currently use client-side static mock data and browser APIs for UI demonstration.
>
> During the **10-Day Product Building Phase (December 11–20, 2026)**, we will implement our backend REST APIs, cloud database for live doctor schedules & real-time queue counters, bKash/Nagad/Rocket payment workflows, and structured Bangla/English AI triage & voice services over HTTPS.

---

## Core Modules & Features

* **Bilingual UX (Bangla & English):** Instant language toggle across authentication, navigation, cards, labels, and spoken prompts.
* **Online Health Service & 24/7 Emergency Call:** Direct live audio/video emergency call flow with specialist referrals, plus specialist listings that prioritize **FREE (৳0)** and nearest doctors first.
* **Offline Chambers & Live Queue Tracking:** Browse local doctors and chambers, reduce upfront cost to a **20% advance payment** via **bKash, Nagad, or Rocket**, monitor live serial progress (`#12`) from home, and submit star ratings after visits.
* **AI Health Bondhu:** Voice or text-based Bangla/English symptom guidance with spoken playback (*static UI demo in Round 1; structured AI triage engine planned for Round 3*).
* **GPS Nearby Hospital Locator:** Interactive Google Maps-style inline SVG street map displaying nearby hospitals, distances, estimated travel time, turn-by-turn route summary, direct calling, and Google Maps direction links.
* **Health Tips (*Shastho Chorcha*):** Eight categorized Bangla/English prevention and nutrition guides (Dengue, Menstrual Health, Nutrition, Child Care, Gastric, Diabetes & BP, Diarrhea/ORS, and Maternal/Breast Cancer Awareness) presented with animated talking cartoon doctors.
* **Voice-Guided Medicine Reminder (*Oushodh Khao*):** Daily dose checklist (e.g., Napa, Seclo), interactive circular 12-hour alarm clock dial (AM/PM & duration days), and automatic Bangla/English spoken voice reminders.

---

## UN SDG Alignment — Goal 3, Target 3.8

**Target 3.8:** *Achieve universal health coverage, including financial risk protection, access to quality essential health-care services and access to safe, effective, quality and affordable essential medicines and vaccines for all.*

* **Financial Risk Protection:** Prioritizes FREE (`৳0`) public/community doctors and lowers offline chamber upfront costs to a 20% advance payment.
* **Quality Essential Healthcare:** Connects rural households, seniors, and women to 24/7 emergency triage, nearby hospitals, and maternal/preventive health guides (*Shastho Chorcha*).
* **Safe & Effective Medicine Adherence:** Automated Bangla voice medication alerts (*Oushodh Khao*) help elderly patients manage chronic conditions like diabetes and hypertension safely.

---

## Target Audience

* **Rural Residents & Elderly Citizens:** Seniors managing chronic illnesses who benefit from clear Bangla prompts, large touch targets, and spoken medication reminders.
* **Rural Women & Mothers:** Women seeking accessible maternal and menstrual health guidance, female specialist options, and stigma-free health education in Bangla.
* **Family Caregivers:** Urban or expatriate family members remotely managing appointments, payments, and medicine schedules for parents.
* **Healthcare Partners:** District and upazila clinics, diagnostic centers, and doctors seeking structured digital queue workflows.

---

## Architecture & Tech Stack

* **Round 1 Static Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript (`ES6+`), Hind Siliguri & Plus Jakarta Sans typography, FontAwesome icons, inline SVG street maps & animated characters, HTML5 Geolocation API, and Web Speech API (`SpeechSynthesis` & `SpeechRecognition`).
* **Planned Round 3 Backend & AI Stack (Dec 11–20):** Node.js / Express REST APIs, cloud database for real-time serial queues, mobile payment integration (bKash/Nagad/Rocket), and structured Bangla/English AI triage & speech synthesis over HTTPS.
* **Version Control & Hosting:** GitHub (`UPOMA16/DaktarBondhu_Medical_and_Healthcare_AI_system`) with continuous static deployment on **Vercel** (`daktarbondhu.vercel.app`).

---

## Project Structure

```text
.
├── index.html
├── LICENSE
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── app.js
    ├── navigation.js
    ├── state.js
    ├── tailwind_config.js
    ├── data/
    │   ├── health_data.js
    │   └── i18n.js
    ├── services/
    │   ├── ai_service.js
    │   └── speech_service.js
    └── views/
        ├── ai_hospitals.js
        ├── auth_home.js
        ├── doctors_booking.js
        ├── online_emergency.js
        └── tips_medicine.js
```

---

## AI & Third-Party Tools Disclosure (Rulebook Section 7.2)

In full compliance with Aethermind 2026 Section 7.2, the following open-source libraries, browser APIs, and AI tools were used in preparing our Round 1 static frontend prototype, documentation, and pitch media:

* **Open-Source Libraries & Assets:** Tailwind CSS (CDN), FontAwesome 6 (Icons), Google Fonts (*Hind Siliguri* & *Plus Jakarta Sans*).
* **Browser & Platform Services:** HTML5 Geolocation API, Web Speech API (`SpeechSynthesis` & `SpeechRecognition`), Vercel Static Hosting, Google Maps deep links.
* **AI Assistance:** Generative AI tools were used to assist with frontend code structuring, documentation formatting, pitch script editing, and AI-generated narration/visual characters in the Round 1 pitch video (clearly labeled in the video).

---

## License

This project is open source and licensed under the [MIT License](LICENSE).
