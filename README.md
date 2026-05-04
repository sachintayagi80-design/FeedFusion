# FeedFusion 🚀

FeedFusion is a personalized news dashboard built with **Next.js 15**, **Redux Toolkit**, and **Tailwind CSS v4**. It fetches real-time news across categories like Technology and Science using the **NewsAPI**.

## ✨ Features
*   **Dynamic News Feed**: Fetches real-time articles based on user interests.
*   **Persistent State**: Uses Redux Toolkit to manage user preferences and theme settings.
*   **Dark Mode**: Full support for light and dark themes with a professional UI.
*   **Smooth Animations**: Card hover effects powered by Framer Motion.
*   **Modern Styling**: Built with the latest Tailwind CSS v4 engine.

## 🛠️ Tech Stack
*   **Frontend**: Next.js 15, React, Framer Motion
*   **State Management**: Redux Toolkit
*   **Styling**: Tailwind CSS v4, PostCSS
*   **Data Source**: NewsAPI

## 🚀 Getting Started

1.  **Clone the repo**:
    ```bash
    git clone [https://github.com/sachintayagi/FeedFusion.git](https://github.com/sachintayagi/FeedFusion.git)
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Setup Environment Variables**:
    Create a `.env.local` file and add your NewsAPI key:
    ```env
    NEXT_PUBLIC_NEWS_API_KEY=your_key_here
    ```
4.  **Run the development server**:
    ```bash
    npm run dev
    ```

## 📂 Project Structure
*   `src/app`: Next.js App Router and page definitions.
*   `src/components`: Reusable UI components (Sidebar, ContentCard).
*   `src/store`: Redux store and slices for state management.