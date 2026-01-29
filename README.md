# Facebook Lite 

A modern, high-performance social media application built with the MERN stack. Designed for speed, responsiveness, and seamless user interaction.

## ✨ Features

### 🔐 Authentication & Security
- **JWT Authentication**: Secure user sessions with JSON Web Tokens and HTTP-only cookies.
- **Email Verification**: Production-grade verification system using **Nodemailer** with 6-digit OTP codes.
- **Secure Passwords**: Industry-standard **bcrypt** hashing for user data protection.

### 📱 Core Social Experience
- **Dynamic Feed**: Real-time post interaction with likes and nested comments.
- **Reels**: Full-screen short video experience with smooth animations fueled by **Framer Motion**.
- **Stories**: Disappearing 24-hour status updates from friends and follows.
- **Interactive UI**: Native-feeling transitions, hover effects, and premium micro-interactions.

### 🏠 Marketplace
- **Product Listings**: Comprehensive marketplace for buying and selling products.
- **Detailed Views**: Optimized, responsive product information pages for both mobile and desktop views.
- **Real-time Navigation**: Instant search and category filtering for a smooth shopping experience.

### 👤 Profile & Social Graph
- **Personalized Profiles**: Customizable cover photos, profile pictures, and bios via **Cloudinary**.
- **Follow System**: Build connections with a robust follow/unfollow social mechanism.
- **Privacy Controls**: Granular control over post visibility (Public vs. Private).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, Framer Motion, Axios |
| **Backend** | Node.js, Express.js (v5), Multer |
| **Database** | MongoDB + Mongoose |
| **Cloud** | Cloudinary (Media Storage) |
| **Utilities** | Nodemailer (OTP Service), JWT, Cookie-parser |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account or local MongoDB
- Cloudinary account for media storage


## �️ Technical Architecture

### 📂 Project Structure
```text
facebook-lite/
├── client/                # React Frontend
│   ├── src/
│   │   ├── Components/    # Common UI & Logical Components
│   │   ├── contexts/      # Auth & Notification State Management
│   │   ├── assets/        # Media & Audio assets
│   │   └── App.jsx        # Routing & Main Entry
│   └── tailwind.config.js # Modern Styling System
└── server/                # Node/Express Backend
    ├── src/
    │   ├── controllers/   # Business Logic (Auth, Post, Reel)
    │   ├── models/        # MongoDB/Mongoose Schemas
    │   ├── routes/        # API Routing
    │   ├── middleware/    # Auth & Upload Middleware
    │   └── utils/         # Cloudinary & Nodemailer configs
    └── server.js          # Entry Point
```

### 🗄️ Database Schemas
- **User**: Stores profile data, verified status, social connections (followers/following), and hashed credentials.
- **Post**: Text and image-based content with location tagging and "Feeling" metadata. Supports dynamic likes/comments.
- **Reel**: Optimized for short-form video storage with Cloudinary integration for streaming performance.
- **Product**: Marketplace data including pricing, geographical location, and seller contact details.

---

## 🎨 UI/UX Excellence
- **Vibrant Aesthetics**: Curated color palettes using Tailwind primary scales and modern HSL-defined themes.
- **Glassmorphism**: Sticky headers and floating menus utilize `backdrop-blur-md` for a premium, lightweight feel.
- **Micro-Animations**: 
  - **Reels**: Liquid height transitions when opening/closing comment sections.
  - **Buttons**: Scale-down effects on active states (`active:scale-95`).
  - **Inputs**: Fluid focus indicators and floating labels in the Post Creation module.
- **Auditory Feedback**: Custom audio effects triggered on successful interactions (e.g., Liking a post).

## 🧠 State Management & Global Context
- **AuthContext**: A centralized security layer that monitors session persistence via tokens and handle global user synchronization across the application.
- **NotificationContext**: A high-priority visual feedback system for instant user alerts, errors, and success states.

---

## 🎬 Advanced Media Handling Workflow
The application follows a rigorous pipeline for handling rich media:
1. **Client-Side Validation**: Pre-upload checks for file sizes and formats to ensure data integrity.
2. **Streaming Optimization**: Videos and reels are automatically processed for cloud-based adaptive streaming via **Cloudinary**.
3. **Dynamic Transformations**: Images are dynamically cropped and optimized in real-time to fit various UI containers (Profiles, Feeds, Covers).

---

## 📐 Detailed Feature Breakdown

### � Stories & Ephemeral Content
- **Freshness Engine**: A timestamp-based logic that ensures only active, 24-hour stories populate the user's view.
- **Instant Previews**: Real-time rendering of media during the upload process for a polished creator experience.

### 🛍️ Marketplace Ecosystem
- **Local Commerce**: Precision geo-tagging for products allows users to discover items within their local vicinity.
- **Social Integration**: One-click shortcuts to seller social profiles (WhatsApp, TikTok, Insta) for seamless transaction handling.

### 🎞️ Reels Experience
- **Auto-Play Intelligence**: Intersection-aware playback that conserves data and battery by playing only what's currently on screen.
- **Micro-State Patching**: Advanced state management that allows for "heart" animations and comment updates without re-fetching entire feeds.

---

## �🚀 Performance Optimizations
- **Image Optimization**: Automatic resizing and compression via Cloudinary transformations.
- **Lazy Loading**: Optimized route-based chunking for ultra-fast initial page loads.
- **Clean Codebase**: Automated production clean-up of development logs and code comments.
- **Visual Stability**: Strict aspect-ratio enforcement to eliminate Cumulative Layout Shift (CLS).

---

*Built with ❤️ by the Muhammad Abdullah.*
"# facebook-lite" 
# facebook-lite
# facebook
# facebook
