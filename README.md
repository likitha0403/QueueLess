# QueueLess – Hospital Queue Management System

**QueueLess** is a responsive, web-based hospital queue management system designed to simplify patient token booking, reduce waiting-room confusion, and help hospital staff manage patient queues efficiently.

The system allows patients to book department-wise tokens for available time slots while providing hospital staff with tools to manage queues and monitor patient flow.

## Project Overview

Traditional hospital queues can lead to long waiting times, overcrowding, and difficulty tracking patient appointments. QueueLess aims to make this process more organized through a digital token and time-slot management system.

## Key Features

### Patient Portal
- Book tokens by selecting a hospital department, date, and time slot.
- View token number and booking details.
- Check estimated waiting time.
- View department floor and counter information.
- Time-slot availability based on configured capacity.

### Staff Admin Dashboard
- View daily queue statistics.
- Monitor waiting, serving, completed, expired, and no-show tokens.
- Call the next patient.
- Mark tokens as completed or no-show.
- Configure department operating hours and service settings.
- Manage slot duration, grace period, capacity, and service duration.

### Live Queue Display
- Display the currently serving token.
- Show upcoming patient tokens.
- Organize queue information department-wise.
- Update queue information across browser tabs.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and queue management |
| LocalStorage | Browser-based data storage |
| VS Code | Development environment |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
QueueLess/
│
├── index.html
├── user.html
├── admin.html
├── display.html
├── README.md
│
├── css/
│   ├── style.css
│   ├── user.css
│   └── admin.css
│
└── js/
    ├── common.js
    ├── user.js
    ├── admin.js
    └── display.js
```

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/likitha0403/QueueLess.git
   ```

2. Open the project folder in Visual Studio Code.

3. Install the **Live Server** extension if it is not already installed.

4. Open `index.html`.

5. Right-click and select **Open with Live Server**.

6. Navigate through the application to access the Patient Portal, Staff Console, and Queue Display.

Keep all application pages on the same origin (same host and port) for browser-based data synchronization.



## Current Implementation

- Front-end web application.
- Browser-based LocalStorage data persistence.
- Same-browser, cross-tab updates using the browser storage event.
- Configurable department and time-slot settings.
- Responsive interface for desktop and mobile devices.



