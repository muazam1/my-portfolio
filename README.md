# 🚀 Muazam Qayyum | Professional Portfolio

A high-end, modern digital portfolio built with **React**, **TypeScript**, and **Vite**. This portfolio features a fully dynamic, database-driven architecture using **Firebase Firestore**, allowing for real-time updates via a secure **Admin Dashboard**.

![Portfolio Preview](public/profile.png)

## ✨ Key Features

-   **💎 Premium Design**: Sleek glassmorphism UI with smooth **Framer Motion** animations.
-   **🔐 Admin Dashboard**: Secure authentication via **Firebase Auth** to manage all site content.
-   **🔥 Real-time Database**: Content (Projects, Skills, Experience, Profile) is fetched live from **Cloud Firestore**.
-   **📱 Fully Responsive**: Optimized for all devices, from mobile phones to ultra-wide monitors.
-   **💬 Contact System**: Direct messaging integration that saves inquiries to the database for easy management.
-   **🌐 Multilingual Support**: Built-in support for multiple languages using `i18next`.

## 🛠️ Tech Stack

-   **Frontend**: React.js, TypeScript, Vite
-   **Styling**: Vanilla CSS, SASS, Material UI (MUI)
-   **Animations**: Framer Motion
-   **Backend**: Firebase (Firestore, Authentication)
-   **Icons**: React Icons, Material Icons

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/muazamqayyum/portfolio-code.git
    cd portfolio-code
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env` file in the root directory and add your Firebase credentials:
    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

## 📦 Deployment

### Netlify Deployment

This project is optimized for **Netlify**. 

1.  Push your code to GitHub.
2.  Connect your repo to Netlify.
3.  Add the environment variables listed above in the Netlify dashboard.
4.  The `_redirects` file is already included in the `public` folder to support SPA routing.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Built with ❤️ by [Muazam Qayyum](https://github.com/muazamqayyum)
