# **App Name**: SaveYour

## Core Features:

- User Authentication & Authorization: Secure user registration, login, logout, and protected routing using Firebase Authentication to manage user access to app features.
- Savings Goal Management: Enable users to create, view, edit, and track progress for custom savings goals with target amounts, icons, and optional deadlines. All goal data is persisted in Cloud Firestore.
- Transaction & Progress Tracking: Allow users to manually add savings contributions to any goal (including the Rainy Day Fund). Each contribution is recorded as a transaction, automatically updating goal progress in Cloud Firestore.
- Gamification & Rewards System: Track user streaks based on consistent savings activity and award badges for key milestones (e.g., first deposit, streaks, goal completion). Earned badges and streak data are stored and displayed.
- Personalized Dashboard: Provide a central overview displaying total savings, Rainy Day Fund progress, active goals, current streak, and earned badges, with quick access to common actions like 'Add Savings'.
- Automated Rainy Day Fund Setup: Automatically initialize a dedicated 'Rainy Day Fund' goal for every new user upon account creation, with options to set and adjust its target amount.
- AI-Powered Motivational Messages: Generate dynamic, personalized motivational messages and savings tips using an AI tool, delivered to users based on their real-time progress, streaks, and goal completion status.

## Style Guidelines:

- Primary Color: A soft, muted blue-green (#64909C), providing a sense of calm, security, and growth, inspired by a clean, minimalist aesthetic.
- Secondary Color: A warm, inviting light grey or off-white (#F7F9FA) for backgrounds and main content areas, creating ample whitespace and a serene canvas.
- Accent Color: A subtle, uplifting pastel green (#A8D6C0) for interactive elements, progress indicators, and positive feedback, symbolizing positive momentum without being overly vibrant.
- Headline and Body Font: 'Inter' (sans-serif), used consistently for all text. This provides a modern, highly readable, and minimalist feel, maintaining a clean visual hierarchy throughout the application.
- Simple, crisp line icons and minimalist illustrations with soft, rounded edges to reinforce concepts of safety, clarity, and achievement, echoing the clean lines of the design inspiration.
- A mobile-first, card-based responsive grid layout with generous padding and ample whitespace, ensuring a clean and uncluttered interface. Key navigation elements will be accessible via a persistent bottom navigation bar on mobile.
- Subtle, smooth, and purposeful transitions for page changes, modal presentations, and goal progress updates. Animations will be quick and provide clear user feedback without distracting from the content, aligning with a premium feel.