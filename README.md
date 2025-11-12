# GitHub Repositories Explorer

A simple and responsive React web application built with **TypeScript** that lists the **most starred GitHub repositories created within the last 10 days**.  
The app fetches data from the **GitHub REST API** and displays repositories in a clean, responsive layout.

---

## Features

-   Fetches the most starred repositories created in the last 10 days
-   Dynamically calculates the 10-day date range
-   Uses GitHub’s REST API for real-time data
-   Includes a rate limiter to prevent hitting API rate limits (429 errors)
-   Fully responsive design for both mobile and desktop
-   Built with modern React hooks and functional components
-   Written in **TypeScript** for type safety and maintainability

---

## 🛠️ Tech Stack

| Category         | Tools / Libraries                     |
| ---------------- | ------------------------------------- |
| Frontend         | React (TypeScript)                    |
| UI Styling       | Tailwind CSS                          |
| API              | GitHub REST API                       |
| Utilities        | Axios / Fetch API                     |
| State Management | React Hooks (`useState`, `useEffect`) |

---

## 📦 Installation & Setup

```bash
# Clone this repository
git clone https://github.com/<your-username>/<your-repo-name>.git

# Navigate into the project directory
cd <your-repo-name>

# Install dependencies
npm install

# Start the development server
npm run dev
```
