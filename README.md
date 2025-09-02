# Task Manager (Mobile-first)

A Next.js App Router app with JWT auth, MongoDB storage, and mobile-optimized UI (375×812).

Tech:
- Frontend: React, Next.js, Tailwind CSS (mobile-first)
- Auth: JWT in httpOnly cookie (register/login)
- DB: MongoDB via Mongoose
- Data: REST API routes + SWR on client
- Extras: Service Worker + Notifications API (local reminders)

Flow:
1) Welcome page → 2) Auth (Sign in / Sign up) → 3) Tasks (Add, Edit, Delete, Toggle)

Colors (max 4):
- Primary: Blue (#2563EB)
- Neutrals: White (#FFFFFF), Gray (text-gray-900/600)
- Accent: Green (#10B981)

Environment Variables:
- MONGODB_URI = your MongoDB connection string
- JWT_SECRET = a strong random secret

Notes:
- Local notifications use the Notifications API. For real web push, we can add VAPID keys and push subscription endpoints.
- To secure routes, APIs verify JWT on each request (see /api/*).
