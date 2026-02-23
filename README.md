# JobTrack - Job Application Tracker

A full-stack job application tracking application with authentication, analytics, and a beautiful UI.

![JobTrack Screenshot](https://via.placeholder.com/800x400?text=JobTrack+Screenshot)

## Features

### Core Features
- **Application Tracking**: Log and manage all your job applications
- **Status Management**: Track applications through 10 statuses (Applied → Offer)
- **Dashboard Analytics**: Visual insights into your job search progress
- **Search & Filter**: Find applications quickly with powerful filtering

### Authentication
- **Email/Password**: Traditional signup and login
- **Google OAuth**: One-click sign in with Google
- **JWT Tokens**: Secure, stateless authentication
- **Protected Routes**: App requires authentication

### User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Mode**: Automatic theme switching
- **Real-time Updates**: Instant feedback on actions
- **Loading States**: Smooth skeleton screens

---

## Tech Stack

### Frontend
- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS + shadcn/ui
- React Router DOM
- Lucide React (icons)

### Backend
- Node.js + Express
- JWT Authentication
- Passport.js (Google OAuth)
- JSON file storage (easily upgradable to MongoDB)

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/jobtrack.git
cd jobtrack

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Development

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# API: http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# App: http://localhost:5173
```

### Production Build

```bash
# Build frontend
npm run build

# Start production server
./start.sh
# Or: cd backend && npm start
```

---

## Project Structure

```
jobtrack/
├── backend/
│   ├── src/
│   │   ├── db/              # Database modules
│   │   ├── middleware/      # Auth middleware
│   │   ├── routes/          # API routes
│   │   └── index.js         # Server entry
│   └── data/                # JSON data storage
├── src/
│   ├── components/          # UI components
│   ├── contexts/            # React contexts (Auth)
│   ├── hooks/               # Custom hooks
│   ├── pages/               # Page components
│   └── types/               # TypeScript types
├── dist/                    # Built frontend
└── DEPLOYMENT.md            # Deployment guide
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new account |
| POST | `/api/auth/login` | Login with email/password |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/auth/google` | Google OAuth login |

### Applications (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List user's applications |
| POST | `/api/applications` | Create application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/applications/stats/summary` | Get statistics |

---

## Environment Variables

### Backend (.env)
```bash
PORT=3001
NODE_ENV=production
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FRONTEND_URL=https://your-domain.com
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:3001/api
```

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Options

| Platform | Difficulty | Cost |
|----------|------------|------|
| [Railway](https://railway.app) | Easy | $5+/mo |
| [Render](https://render.com) | Easy | Free-$7/mo |
| [VPS (DigitalOcean)](https://digitalocean.com) | Medium | $5-10/mo |
| [Hetzner](https://hetzner.com) | Medium | €3-5/mo |

---

## Screenshots

### Landing Page
![Landing](https://via.placeholder.com/600x300?text=Landing+Page)

### Dashboard
![Dashboard](https://via.placeholder.com/600x300?text=Dashboard)

### Application List
![Applications](https://via.placeholder.com/600x300?text=Applications)

---

## Roadmap

- [ ] Email reminders for follow-ups
- [ ] Application notes with rich text
- [ ] Export to CSV/PDF
- [ ] Interview scheduling
- [ ] Salary insights
- [ ] Mobile app (React Native)

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

## Support

If you found this project helpful, please give it a ⭐ on GitHub!

For issues and feature requests, please use the [GitHub Issues](https://github.com/yourusername/jobtrack/issues) page.
