# Tourism Information Website Platform

A free, open-source tourism website platform with admin dashboard, country information, listings, reviews, and advertisement management.

## Features

### For Users
- 🌍 Browse countries with search and filter
- 🏨 View listings (restaurants, activities, hidden gems, apps)
- ⭐ Read and post reviews with photos
- 📧 Subscribe to newsletter
- 🗺️ Google account integration for quick signup
- 📱 Fully responsive design

### For Admin
- 📊 Analytics dashboard with visitor tracking
- 🌎 Manage countries and categories
- 📝 Add listings with photos and videos
- 💬 Moderate reviews
- 📢 Manage ads and banners per country
- 📈 Track performance metrics

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with Google OAuth
- **Image Storage**: AWS S3 / Cloudinary
- **Email**: SendGrid
- **Analytics**: Google Analytics 4

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/tourism-website-platform.git
cd tourism-website-platform

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Setup database
npx prisma migrate dev
npx prisma db seed

# Run development server
npm run dev