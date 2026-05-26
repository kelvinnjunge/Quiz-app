#  Quiz App

An interactive quiz application built using **HTML**, **CSS**, and **Vanilla JavaScript**.

This project was created as part of the **Week 2 JavaScript Project** to demonstrate understanding of:

- Arrays and objects
- DOM manipulation
- Event handling
- Timers with `setInterval()`
- Application state management
- localStorage
- Responsive web design

---

# Live Demo

Add your GitHub Pages link here after deployment:

```text
https://yourusername.github.io/quiz-app/
```

---

# Features

## Core Features

- 10+ multiple choice questions
- One question displayed at a time
- 15-second countdown timer
- Automatic timeout handling
- Progress bar
- Instant answer feedback
- Score tracking
- Final results screen
- Percentage and letter grade calculation
- Review answers mode
- Restart quiz functionality
- localStorage support for saving last score
- Mobile responsive layout

---

# Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- localStorage API

---

# Project Structure

```text
quiz-app/
│
├── index.html
├── styles.css
├── script.js
└── questions.js
```

---

# Screens

## Start Screen

- Quiz title
- Start button
- Previous score display

## Quiz Screen

- Question display
- Answer buttons
- Timer
- Progress bar
- Current score

## Results Screen

- Final score
- Percentage
- Letter grade
- Performance message
- Review answers button
- Restart quiz button

## Review Screen

- Shows all questions
- Displays user's answer
- Displays correct answer
- Highlights correct and wrong answers

---

# How It Works

## Question Flow

1. User clicks **Start Quiz**
2. Questions load one at a time
3. User selects an answer
4. App gives immediate feedback
5. After 1.5 seconds, next question loads
6. Final results are shown after last question

---

# Timer Functionality

- Every question starts with a 15-second timer
- Timer updates every second using `setInterval()`
- If time reaches zero:
  - Question is marked wrong
  - Correct answer is highlighted
  - Quiz automatically advances

---

# localStorage

The app stores the user's latest score using:

```javascript
localStorage.setItem()
```

When the user returns, the app displays their most recent result.

---

# Grading System

| Percentage | Grade |
| ---------- | ----- |
| 90–100%    | A     |
| 80–89%     | B     |
| 70–79%     | C     |
| 60–69%     | D     |
| Below 60%  | F     |

---

# Bonus Features

The project can also include:

- Category selection
- Difficulty levels
- Randomized questions
- Leaderboard
- Share score button
- Sound effects

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/quiz-app.git
```

## Open Project

Open the folder in VS Code and run:

```bash
index.html
```

Or use Live Server.

---

# Deployment

This project is deployed using **GitHub Pages**.

## Steps

1. Push project to GitHub
2. Go to repository settings
3. Open Pages section
4. Select:
   - Branch: `main`
   - Folder: `/root`
5. Save changes

GitHub will generate a live URL.

---

# Learning Outcomes

Through this project, I learned how to:

- Manipulate the DOM dynamically
- Handle user interactions with JavaScript
- Build timers using `setInterval`
- Manage application state
- Use arrays and objects effectively
- Store data using localStorage
- Build responsive layouts

---

# Author

Created by **Kelvin Njunge**

---

# License

This project is for educational purposes.