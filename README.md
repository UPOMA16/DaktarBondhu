# DaktarBondhu (ডাক্তারবন্ধু)

A simple, bilingual (Bangla & English) mobile healthcare app built specially for rural families, elderly people, and women in Bangladesh.

- **Team:** Team Shokhira (`Sust_Shokhira`)
- **Competition:** AETHERMIND 2026 — National Innovation Challenge (BUCC)
- **Category:** Medical & Healthcare
- **UN SDG Focus:** SDG 3, Target 3.8 (Universal Health Coverage) 
- **Live Prototype:** [daktarbondhu.vercel.app](https://daktarbondhu.vercel.app)

---

## Why We Built This

In many rural and semi-urban parts of Bangladesh, getting basic medical help is still hard. Specialist doctors are mostly in big cities, people spend hours waiting in offline clinic queues, elderly patients often miss their medicines because prescriptions are hard to read, and many rural women do not have easy access to reliable maternal and menstrual health information in Bangla.

We built **DaktarBondhu** to make healthcare easier to navigate on any regular smartphone, even on slow mobile networks.

---

## What's Inside (6 Core Modules)

1. **Online Health Service:** 24/7 emergency doctor call flow, plus specialist doctor listings that show **free (৳0)** and nearby doctors at the top.
2. **Offline Chambers & Live Queue:** Browse nearby doctors and chambers, book with a **20% advance** (bKash, Nagad, or Rocket), check live serial progress (like `#12`) from home, and rate doctors after visits.
3. **AI Health Bondhu:** Ask health questions by typing or speaking in Bangla or English and listen to the replies.
4. **Nearby Hospitals:** GPS-based hospital finder with an interactive street map, distance, estimated travel time, quick call button, and Google Maps directions.
5. **Health Tips (*Shastho Chorcha*):** 8 easy-to-follow prevention and nutrition topics (Dengue, Period Care, Nutrition, Child Care, Gastric, Diabetes & BP, Diarrhea/ORS, and Maternal Health) explained by animated cartoon doctors.
6. **Medicine Reminder (*Oushodh Khao*):** Daily checklist (e.g., Napa, Seclo), a simple 12-hour alarm clock dial, and Bangla/English voice alerts.

---

## UN SDG 3 — Target 3.8

Our project directly works toward **UN SDG 3, Target 3.8 (Universal Health Coverage)**:
- **Lower Cost:** Highlights free doctors first and cuts upfront offline chamber booking costs to 20%.
- **Better Access:** Helps rural families and women find nearby hospitals, emergency guidance, and Bangla health education.
- **Safer Medicine Use:** Voice reminders help elderly patients take their daily medicines on time.

---

## Round 1 Scope & 10-Day Build Plan

> **Note for Round 1:** Right now, this repo only contains our **static frontend UI prototype** and documentation. All interactive screens (chat replies, bookings, map pins, and reminders) run on static mock data and browser APIs — no backend, database, or live AI API code is included before December 11.

During the **10-day build phase (Dec 11–20)**, we plan to build the full working backend using open-source and API-friendly tools:
- **Backend & Real-Time Queue:** Node.js, Express.js, and Socket.IO
- **Database:** PostgreSQL / Supabase
- **Maps:** OpenStreetMap + Leaflet.js + Overpass API
- **AI & Prescription Reading:** Structured Bangla/English triage API + Tesseract.js (open-source OCR)
- **Payments:** bKash / Nagad / Rocket / SSLCommerz sandbox integration

---

## Current Tech Stack (Round 1 Frontend)

- HTML5, Tailwind CSS, Vanilla JavaScript (`ES6+`)
- Google Fonts (*Hind Siliguri* & *Plus Jakarta Sans*) and FontAwesome icons
- Inline SVG maps & animated cartoon doctors
- Browser HTML5 Geolocation API & Web Speech API (`SpeechSynthesis` & `SpeechRecognition`)
- Hosted on **Vercel** from GitHub (`UPOMA16/DaktarBondhu`)

---

## Folder Structure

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

## Team Members

- **Fatiha Tasnim Upoma**
- **Ariba Sharaf Chowdhury**
- **Faria Mahmood**
- **Samia Rahman**

---

## Tools & AI Disclosure

- **Open-Source Libraries & APIs:** Tailwind CSS, FontAwesome 6, Google Fonts, HTML5 Geolocation API, Web Speech API, Vercel, Google Maps links.
- **AI Tools Used:** We used AI assistants to help organize our frontend code, refine documentation and our pitch script, and generate voice/cartoon visuals for our Round 1 pitch video (labeled in the video).
- **Pitch Video Visuals:** Visuals throughout the Round 1 pitch video were generated using HyperFrames (labeled as `AI-Generated Visuals (HyperFrames)`).
---

## License

This project is open source under the [MIT License](LICENSE).
