# JobTrack Deployment Guide

A comprehensive guide for deploying **JobTrack** as a full-stack SaaS application.

---

## Option 1: Railway (Recommended — Simplest)

Railway hosts both your frontend and backend together in one service. **Best for beginners.**

### Steps

1. **Push your code to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create jobtrack --public --push
   ```

2. **Go to [railway.app](https://railway.app)** → New Project → Deploy from GitHub

3. **Select your repo** → Railway auto-detects Node.js

4. **Set the Start Command**:
   ```
   npm run build && cd backend && node src/index.js
   ```
   Or use the `start.sh` script.

5. **Add Environment Variables** (Railway Settings → Variables):
   ```
   NODE_ENV=production
   JWT_SECRET=<generate a 64-char random string>
   SESSION_SECRET=<generate a 64-char random string>
   FRONTEND_URL=https://your-app.railway.app
   BACKEND_URL=https://your-app.railway.app
   GOOGLE_CLIENT_ID=<from Google Cloud Console>
   GOOGLE_CLIENT_SECRET=<from Google Cloud Console>
   ```

6. **Deploy** — Railway gives you a public URL automatically.

---

## Option 2: Frontend on Vercel + Backend on Railway

Best for performance (Vercel CDN for frontend + Railway API).

### Backend on Railway

1. Create a new Railway project → Deploy **only the `backend/` folder**
2. Set Start Command: `node src/index.js`
3. Add env variables (same as above, `FRONTEND_URL=https://your-app.vercel.app`)
4. Note your Railway URL: `https://jobtrack-backend.railway.app`

### Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Set **Root Directory** to `/` (project root, not backend)
3. Set **Build Command**: `npm run build`
4. Set **Output Directory**: `dist`
5. Add environment variable:
   ```
   VITE_API_URL=https://jobtrack-backend.railway.app/api
   ```
6. Deploy — Vercel gives you a URL like `https://jobtrack.vercel.app`
7. Go back to Railway → update `FRONTEND_URL` to your Vercel URL

### Update `vite.config.ts` for Vercel SPA routing
```ts
// vite.config.ts — already handled by index.html + react-router
```
Add a `vercel.json` at project root:
```json
{
  "routes": [{ "src": "/(.*)", "dest": "/" }]
}
```

---

## Option 3: Netlify + Railway

Same as Option 2 but frontend on Netlify.

### Backend on Railway
(Same steps as Option 2 backend)

### Frontend on Netlify

1. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add env variable: `VITE_API_URL=https://jobtrack-backend.railway.app/api`
5. Create `public/_redirects` file:
   ```
   /*  /index.html  200
   ```
   This enables SPA routing on Netlify.

---

## Option 4: VPS (Ubuntu/Debian — Full Control)

Host everything yourself on a $5-10/month VPS (DigitalOcean, Hetzner, Linode).

### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 (process manager) and nginx
sudo npm install -g pm2
sudo apt install -y nginx certbot python3-certbot-nginx
```

### 2. Upload Your Code

```bash
# On your local machine
git clone your-repo
rsync -avz --exclude node_modules ./jobtrack user@your-server-ip:/var/www/jobtrack
```

Or clone directly on the server:
```bash
git clone https://github.com/yourname/jobtrack.git /var/www/jobtrack
```

### 3. Build and Install

```bash
cd /var/www/jobtrack

# Install and build frontend
npm install
npm run build

# Install backend
cd backend
npm install
```

### 4. Configure Environment

```bash
cd /var/www/jobtrack/backend
cp .env.example .env
nano .env
# Fill in all values
```

### 5. Start with PM2

```bash
cd /var/www/jobtrack/backend
pm2 start src/index.js --name jobtrack
pm2 startup
pm2 save
```

### 6. Configure Nginx

```nginx
# /etc/nginx/sites-available/jobtrack
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/jobtrack /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Add SSL (free with Let's Encrypt)
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Google OAuth Setup (All Options)

> [!IMPORTANT]
> Required to enable the "Continue with Google" button.

### Step 1: Create a Google Cloud Project

1. Go to **[console.cloud.google.com](https://console.cloud.google.com)**
2. Create a new project → name it "JobTrack"
3. Go to **APIs & Services → OAuth consent screen**
4. Select **External** → Fill in app name "JobTrack", your email, and support email
5. Add scopes: `email`, `profile`
6. Add your email as a test user (while in testing mode)

### Step 2: Create OAuth Credentials

1. Go to **APIs & Services → Credentials**
2. Click **+ CREATE CREDENTIALS → OAuth client ID**
3. Application type: **Web application**
4. Name: "JobTrack Web"
5. Add **Authorized JavaScript origins**:
   - `http://localhost:5173` (development)
   - `https://your-production-domain.com`
6. Add **Authorized redirect URIs**:
   - `http://localhost:3001/api/auth/google/callback` (development)
   - `https://your-backend-url.com/api/auth/google/callback` (production)
7. Click **Create** → Copy the **Client ID** and **Client Secret**

### Step 3: Add to Environment

```bash
GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your_secret_here
```

### Publishing Your App (Remove Test Mode)

Once ready to go live:
1. Go to OAuth consent screen → **PUBLISH APP**
2. Google may review it (usually instant for simple apps)

---

## Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 3001) |
| `NODE_ENV` | Yes | `production` or `development` |
| `JWT_SECRET` | Yes | Long random string for signing tokens |
| `SESSION_SECRET` | Yes | Long random string for sessions |
| `FRONTEND_URL` | Yes | Your frontend URL (for CORS + OAuth) |
| `BACKEND_URL` | Yes | Your backend URL (for OAuth callback) |
| `GOOGLE_CLIENT_ID` | No | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth Client Secret |

### Frontend (`.env.production`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Full API URL e.g. `https://api.yourdomain.com/api` |

---

## Generating Secure Secrets

```bash
# On Mac/Linux
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# On Windows PowerShell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## Cost Comparison

| Platform | Frontend | Backend | Monthly Cost |
|----------|----------|---------|--------------|
| Railway (single) | Included | Included | ~$5 |
| Vercel + Railway | Free CDN | ~$5 | ~$5 |
| Netlify + Railway | Free CDN | ~$5 | ~$5 |
| Hetzner VPS | Self-hosted | Self-hosted | ~€4 |
| DigitalOcean | Self-hosted | Self-hosted | ~$6 |

> **All options support HTTPS/SSL** either automatically (managed platforms) or via Let's Encrypt (VPS).
