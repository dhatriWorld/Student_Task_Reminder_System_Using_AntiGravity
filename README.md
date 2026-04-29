# 📝 Student Task Reminder System

A modern, fully functional web application that helps students **add, track, and manage** their academic tasks such as assignments, exams, and project deadlines — with smart status detection and priority-based organization.
---

## 🎯 Problem Statement

Students often forget important academic tasks such as assignments, exams, and project deadlines. This system provides a centralized dashboard to **add tasks, set deadlines, assign priorities**, and automatically track whether tasks are **Upcoming**, **Due Today**, or **Overdue** — helping students stay organized and never miss a deadline.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| ➕ **Add Tasks** | Submit tasks with name, deadline (date picker), and priority level |
| 📊 **Live Dashboard** | View all tasks in a sortable, filtered table with real-time stats |
| 🔄 **Auto Status Detection** | Tasks are automatically marked as *Upcoming*, *Due Today*, or *Overdue* |
| 🎨 **Priority Levels** | Assign **High** 🔴, **Medium** 🟡, or **Low** 🟢 priority to each task |
| 🔍 **Filtering** | Filter tasks by priority and/or status |
| ⚠️ **Overdue Highlighting** | Overdue tasks are visually highlighted with red borders and pulsing badges |
| 🗑️ **Delete Tasks** | Remove completed or unwanted tasks with smooth animations |
| 💾 **Persistent Storage** | All tasks are saved in the browser's `localStorage` — data persists across sessions |
| 📱 **Responsive Design** | Works seamlessly on desktop, tablet, and mobile devices |
| 🧪 **Sample Data** | Pre-loaded with 8 sample tasks to demonstrate all statuses and priorities |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling — dark theme, glassmorphism, animations, responsive layout |
| **Vanilla JavaScript** | Application logic, DOM manipulation, localStorage CRUD |
| **localStorage** | Client-side database (collection: `"Tasks"`) |
| **Google Fonts** | Inter font family for modern typography |

---

## 📁 Project Structure

```
Student Task Reminder/
├── index.html      # Main HTML page (UI structure)
├── style.css       # Stylesheet (dark theme, animations, responsive)
├── app.js          # Application logic (CRUD, filters, status engine)
└── README.md       # Project documentation
```

---

## 🗄️ Database Schema

The application uses `localStorage` with a collection named **`"Tasks"`**. Each task object contains:

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier (auto-generated UUID) |
| `task_name` | `string` | Name/title of the task |
| `deadline` | `string` | Deadline date in `YYYY-MM-DD` format |
| `priority` | `string` | Priority level — `High`, `Medium`, or `Low` |
| `created_at` | `string` | ISO timestamp of when the task was created (auto-generated) |

---

## ⚙️ Status Logic

The system automatically determines each task's status based on the deadline:

```
┌─────────────────────────────────────────────────┐
│  If deadline < today   →  🔴 Overdue            │
│  If deadline = today   →  🟡 Due Today           │
│  If deadline > today   →  🔵 Upcoming            │
└─────────────────────────────────────────────────┘
```

- **Overdue** tasks are highlighted with a red left border and a pulsing badge
- **Due Today** tasks display a pulsing amber badge for urgency
- **Upcoming** tasks are shown with a calm indigo badge

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Edge, Safari)
- No server, framework, or installation required

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dhatriWorld/Student_Task_Reminder_System_Using_AntiGravity.git
   ```

2. **Navigate to the project folder:**
   ```bash
   cd Student_Task_Reminder_System_Using_AntiGravity
   ```

3. **Open in browser:**
   ```bash
   # Simply double-click index.html, or:
   start index.html        # Windows
   open index.html          # macOS
   xdg-open index.html      # Linux
   ```

4. **That's it!** The app loads with 8 sample tasks demonstrating all features.

---

## 🧪 Sample Data

The app seeds the following sample tasks on first load to demonstrate functionality:

| # | Task Name | Priority | Expected Status |
|---|-----------|----------|-----------------|
| 1 | Data Structures Assignment #4 | 🔴 High | ⚠️ Overdue |
| 2 | Physics Lab Report | 🟡 Medium | ⚠️ Overdue |
| 3 | Mathematics Quiz Chapter 7 | 🔴 High | 📌 Due Today |
| 4 | English Essay Submission | 🟡 Medium | 📌 Due Today |
| 5 | Database Project Phase 2 | 🔴 High | 📅 Upcoming |
| 6 | Operating Systems Midterm Exam | 🔴 High | 📅 Upcoming |
| 7 | Web Development Portfolio | 🟡 Medium | 📅 Upcoming |
| 8 | Library Book Return | 🟢 Low | 📅 Upcoming |

> **Note:** Sample data is only seeded when the `Tasks` collection is empty (first visit). Clear `localStorage` to re-seed.

---

## 🎨 Design Highlights

- **Dark Theme** — Easy on the eyes, ideal for late-night study sessions
- **Glassmorphism** — Frosted glass card effects with backdrop blur
- **Animated Background** — Floating gradient blobs with smooth motion
- **Micro-Animations** — Hover effects, pulsing badges, slide-out delete animations
- **Toast Notifications** — Visual feedback on task add/delete actions
- **Responsive Layout** — Adapts from desktop (4-column form) to mobile (stacked layout)

---

### Key UI Elements
- 📊 **Header Stats** — Total, Overdue, Due Today, Upcoming counts at a glance
- 📝 **Add Task Form** — Collapsible form with validation
- 🔍 **Filter Bar** — Dropdown filters for Priority and Status
- 📋 **Task Table** — Sorted table with color-coded badges and delete actions

---

## 🔮 Future Enhancements

- [ ] Edit existing tasks
- [ ] Task completion toggle (mark as done)
- [ ] Email/browser notification reminders
- [ ] Export tasks as CSV/PDF
- [ ] Category tags (Assignment, Exam, Project, etc.)
- [ ] Dark/Light theme toggle
- [ ] Backend integration with MongoDB/Firebase for multi-device sync

---
