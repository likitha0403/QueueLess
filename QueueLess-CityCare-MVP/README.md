# QueueLess – CityCare Hospital MVP

A responsive front-end demonstration of a hospital queue and time-slot token system.

## Features in this prototype
- Patient token booking by department, date and time slot
- Configurable operating hours, slot length, grace period and slot capacity
- Department service duration and floor/counter configuration
- Token states: Waiting, Serving, Completed, Expired and No-show
- Admin queue controls and daily overview
- Separate live waiting-room display
- Responsive layouts for mobile and desktop
- Same-browser live updates using the browser storage event

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Install/enable the Live Server extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Open Patient Portal, Staff Console and Queue Display from the navigation.

Keep all pages on the same origin (same host and port), for example `http://127.0.0.1:5500`.

## Demo workflow
1. Open Patient Portal and book a token for a department and future/current slot.
2. Open Staff Console. Select that department.
3. When the slot start time is reached, staff can call the next token.
4. Complete the active token or mark it as no-show.
5. Open Queue Display to see the current and upcoming tokens.
6. Change operating hours, slot length, grace period, capacity, service duration or counter location in Service Settings.

## Important limitations
This is a local browser prototype. Data is stored in LocalStorage and is not shared between different devices, browsers, or user profiles. It has no secure staff authentication, server-side validation, database backups, real QR verification, SMS/WhatsApp notifications, payment integration, or hospital-system integration. It must not be used to manage real patients or emergency care.

For a funded/production deployment, add a backend API and database, role-based authentication, audit logs, server-side slot locking and expiry, secure hosting, privacy/security review, accessibility testing, monitoring, backup and hospital workflow validation. Do not store diagnoses or medical records in this prototype.
