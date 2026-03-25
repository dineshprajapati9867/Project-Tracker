# Project Tracker

A responsive task management app with Kanban and List views, built using React, TypeScript, and Tailwind CSS.

## Live : https://project-tracker-zeta-taupe.vercel.app/?

##  Features
- Kanban board with drag-and-drop
- List view with sorting and virtual scrolling
- Multi-filter system (status, priority, assignee, date)
- URL-based filter persistence
- Responsive UI
<img width="1919" height="1015" alt="Screenshot 2026-03-25 142813" src="https://github.com/user-attachments/assets/a14e6c1c-9650-4ce6-a8b4-3408f493c469" />
<img width="1918" height="1018" alt="Screenshot 2026-03-25 142835" src="https://github.com/user-attachments/assets/736be1d5-ea84-4976-bb09-388582133048" />

##  Setup Instructions

git clone https://github.com/dineshprajapati9867/Project-Tracker
cd project
npm install
npm run dev



---

## Explanation 

The most challenging UI problem I solved was implementing virtual scrolling without using any external libraries. The key difficulty was maintaining smooth scrolling while rendering only a subset of rows. I handled this by calculating visible indexes based on scroll position and adding a buffer of extra rows above and below the viewport. I also preserved the total container height using padding to prevent layout jumps.

For drag-and-drop, avoiding layout shift during dragging was tricky. Instead of removing the dragged element from the DOM, I maintained its position visually and used hover states on columns to indicate drop targets. This ensured the layout remained stable and did not jump when dragging items between columns.

If I had more time, I would refactor the drag-and-drop system to support animations and smoother transitions between columns. Additionally, I would extract reusable hooks for filtering and sorting logic to improve code organization and maintainability.
