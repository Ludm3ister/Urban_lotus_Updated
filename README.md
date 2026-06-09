# 🌸 Urban Lotus Apartments — Booking Website

Full-stack hotel booking website built with **Next.js 15**, **Prisma**, **NextAuth.js**, and **Tailwind CSS**. Ready for **Vercel** deployment.

---

## ✅ Features

- 4 Pages: Home, About, Rooms, Contact — flipbook page transitions
- Room Booking with calendar, guest count validation, conflict detection
- Entry Codes: format AL000011, AL000021, etc.
- Email Notifications: guest confirmation + hotel owner alert
- Auth: Sign up / Sign in (email + password)
- My Bookings: view upcoming & past stays
- Admin Panel: manage prices, images, view all reservations
- Guest Checkout: no account needed — entry code sent by email
- Blocked Dates: booked dates auto-grayed on calendar

---

## 🚀 Setup

### 1. Install dependencies
npm install

### 2. Get a PostgreSQL database
Recommended: neon.tech (free tier) — copy the connection string.

### 3. Set up Gmail App Password
Google Account → Security → 2-Step Verification → App Passwords → create one.

### 4. Create .env.local
Copy .env.example to .env.local and fill in:

DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
EMAIL_SERVER_USER="your.gmail@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT="587"
EMAIL_FROM="your.gmail@gmail.com"
ADMIN_EMAIL="admin@urbanlotus.com"
ADMIN_PASSWORD="YourSecurePassword123!"
HOTEL_EMAIL="albinbiba1234@gmail.com"
HOTEL_PHONE="0693262246"

### 5. Initialize database
npx prisma db push
npm run db:seed

### 6. Run locally
npm run dev

---

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to vercel.com → Add New Project → import your repo
3. Add all .env.local variables in Vercel's Environment Variables settings
4. Change NEXTAUTH_URL to your Vercel URL: https://your-project.vercel.app
5. Deploy!

---

## 👤 Admin Login

Go to /login and use:
- Email: value of ADMIN_EMAIL
- Password: value of ADMIN_PASSWORD

Admin panel: /admin

---

## 📁 Key Files

app/page.tsx          — Home page
app/about/page.tsx    — About page
app/rooms/page.tsx    — Rooms listing
app/rooms/[slug]/     — Room detail + booking
app/contact/page.tsx  — Contact form
app/admin/page.tsx    — Admin dashboard
app/my-bookings/      — Guest booking history
lib/rooms.ts          — Room data (prices, images, amenities)
lib/email.ts          — Email templates
prisma/schema.prisma  — Database schema
