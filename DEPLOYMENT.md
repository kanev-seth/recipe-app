# Deployment Guide

Guide for deploying the Recipe Collection app to production.

## Table of Contents

1. [Backend Deployment](#backend-deployment)
2. [Frontend Deployment](#frontend-deployment)
3. [Database Setup](#database-setup)
4. [Environment Variables](#environment-variables)
5. [CI/CD](#cicd)

---

## Backend Deployment

### Option 1: Railway

1. **Create Railway Account:** [railway.app](https://railway.app)

2. **Deploy Backend:**
   ```bash
   cd backend
   railway login
   railway init
   railway up
   ```

3. **Set Environment Variables:**
   ```bash
   railway variables set SUPABASE_URL=your_url
   railway variables set SUPABASE_ANON_KEY=your_key
   railway variables set SUPABASE_SERVICE_KEY=your_service_key
   railway variables set PORT=5000
   ```

4. **Custom Domain (Optional):**
   - Go to Railway dashboard
   - Click on your service → Settings → Generate Domain

### Option 2: Render

1. **Create Render Account:** [render.com](https://render.com)

2. **New Web Service:**
   - Connect your GitHub repo
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`

3. **Environment Variables:**
   - Add all variables from `.env.example`

### Option 3: Heroku

```bash
cd backend
heroku login
heroku create recipe-api
heroku config:set SUPABASE_URL=your_url
heroku config:set SUPABASE_ANON_KEY=your_key
heroku config:set SUPABASE_SERVICE_KEY=your_service_key
git push heroku main
```

### Option 4: DigitalOcean App Platform

1. Create new app from GitHub
2. Set root directory to `backend`
3. Add environment variables
4. Deploy

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variable:**
   - Go to Vercel dashboard
   - Project Settings → Environment Variables
   - Add: `VITE_API_URL=https://your-backend-url.com/api`

4. **Custom Domain:**
   - Settings → Domains → Add Domain

### Option 2: Netlify

1. **Build the app:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy with Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

3. **Environment Variables:**
   - Site Settings → Build & Deploy → Environment
   - Add: `VITE_API_URL`

### Option 3: GitHub Pages

1. **Update `vite.config.ts`:**
   ```typescript
   export default defineConfig({
     base: '/recipe-app/', // your repo name
     ...
   });
   ```

2. **Build and deploy:**
   ```bash
   npm run build
   npx gh-pages -d dist
   ```

### Option 4: Cloudflare Pages

1. Connect GitHub repo
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add environment variable: `VITE_API_URL`

---

## Database Setup

### Supabase (Already Set Up)

Your database is already on Supabase! Just ensure:

1. **Row Level Security** is enabled
2. **Public read access** policy exists
3. **Indexes** are created (from schema.sql)

### Migration to Production DB (Optional)

If you want to use a different PostgreSQL database:

1. **Export from Supabase:**
   - SQL Editor → Run: `SELECT * FROM recipes;`
   - Export as JSON

2. **Import to new DB:**
   - Run `database/schema.sql`
   - Use backend seed script with your JSON

---

## Environment Variables

### Backend (.env)

**Development:**
```env
PORT=5000
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_KEY=xxx
```

**Production:**
```env
PORT=5000
NODE_ENV=production
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_KEY=xxx
ALLOWED_ORIGINS=https://yourfrontend.com
```

### Frontend (.env)

**Development:**
```env
VITE_API_URL=http://localhost:5000/api
```

**Production:**
```env
VITE_API_URL=https://your-backend.com/api
```

---

## Complete Deployment Checklist

### Pre-Deployment

- [ ] Test app locally (both frontend and backend)
- [ ] Build frontend: `npm run build`
- [ ] Build backend: `npm run build`
- [ ] Check all environment variables
- [ ] Run database migrations/seed
- [ ] Update API URL in frontend

### Backend Deployment

- [ ] Deploy to hosting platform
- [ ] Set environment variables
- [ ] Verify database connection
- [ ] Test API endpoints
- [ ] Enable CORS for frontend domain
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS

### Frontend Deployment

- [ ] Update `VITE_API_URL` to production backend
- [ ] Build for production
- [ ] Deploy to hosting platform
- [ ] Test all features
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS

### Post-Deployment

- [ ] Test API from frontend
- [ ] Test all filters and search
- [ ] Test pagination
- [ ] Test drawer functionality
- [ ] Check mobile responsiveness
- [ ] Monitor error logs
- [ ] Set up uptime monitoring (optional)

---

## CORS Configuration

If you get CORS errors in production, update `backend/src/index.ts`:

```typescript
import cors from 'cors';

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [
  'http://localhost:3000',
  'https://yourfrontend.vercel.app',
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
```

---

## Performance Optimization

### Backend

1. **Enable caching:**
   ```typescript
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=300'); // 5 minutes
     next();
   });
   ```

2. **Add rate limiting:**
   ```bash
   npm install express-rate-limit
   ```
   ```typescript
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

### Frontend

1. **Enable compression** (handled by Vite build)
2. **Lazy load images** (if you add recipe images)
3. **Code splitting** (already done by Vite)

---

## Monitoring

### Backend Monitoring

**Option 1: LogTail**
```bash
npm install @logtail/node @logtail/winston
```

**Option 2: Sentry**
```bash
npm install @sentry/node
```

### Frontend Monitoring

**Sentry for React:**
```bash
npm install @sentry/react
```

---

## Troubleshooting

### CORS Error
- Add frontend URL to `ALLOWED_ORIGINS`
- Check backend CORS configuration
- Verify HTTPS is enabled on both

### API Not Reachable
- Check backend is running
- Verify `VITE_API_URL` is correct
- Test API endpoint directly

### Build Fails
- Check Node version (18+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npx tsc --noEmit`

### Database Connection Error
- Verify Supabase credentials
- Check Supabase project status
- Ensure RLS policies are correct

---

## Example: Full Deployment with Vercel + Railway

### 1. Deploy Backend to Railway

```bash
cd backend
railway login
railway init
railway up

# Set environment variables
railway variables set SUPABASE_URL=https://xxx.supabase.co
railway variables set SUPABASE_ANON_KEY=xxx
railway variables set SUPABASE_SERVICE_KEY=xxx
railway variables set PORT=5000
```

Copy your Railway URL: `https://recipe-api-production.up.railway.app`

### 2. Deploy Frontend to Vercel

```bash
cd frontend

# Update .env
echo "VITE_API_URL=https://recipe-api-production.up.railway.app/api" > .env

# Deploy
vercel --prod
```

### 3. Test

Open your Vercel URL and test the app!

---

## Cost Estimates (Free Tiers)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Supabase** | Free | 500MB database, 2GB bandwidth |
| **Railway** | Free | 500 hours/month, $5 credit |
| **Vercel** | Free | 100GB bandwidth |
| **Render** | Free | 750 hours/month |
| **Netlify** | Free | 100GB bandwidth |

**Total Cost: $0** for personal projects!

---

## Security Best Practices

1. **Never commit `.env` files**
2. **Use environment variables** for all secrets
3. **Enable HTTPS** everywhere
4. **Use `SUPABASE_ANON_KEY`** for client requests (not service key)
5. **Enable Supabase RLS** policies
6. **Validate all inputs** on backend
7. **Rate limit** API endpoints
8. **Keep dependencies updated:** `npm audit fix`

---

## Next Steps After Deployment

1. **Add analytics** (Google Analytics, Plausible)
2. **Set up monitoring** (Sentry, LogRocket)
3. **Create a custom domain**
4. **Add SEO meta tags**
5. **Set up CI/CD** (see below)

---

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

---

Good luck with your deployment! 🚀

