# Quick Start Guide

Get the Recipe Collection app running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Supabase account (free tier)

## Steps

### 1. Set Up Supabase (2 minutes)

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for your project to be ready
3. Go to **Settings** → **API** and copy:
   - Project URL
   - `anon` public key
   - `service_role` secret key (click "Reveal" button)
4. Go to **SQL Editor** → Click "New Query"
5. Copy the entire contents of `database/schema.sql` and paste it
6. Click **Run** to create the table and indexes

### 2. Set Up Backend (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and paste your Supabase credentials:

```env
PORT=5000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Seed the database:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

✅ Backend running at http://localhost:5000

### 3. Set Up Frontend (1 minute)

Open a **new terminal** window:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running at http://localhost:3000

### 4. Use the App!

Open your browser to http://localhost:3000

**Try these:**
- View the recipe table
- Click a row to see details
- Type "chicken" in the title filter
- Type ">=4.5" in the rating filter
- Expand the time section in the drawer
- Change pagination to 25 or 50 items

## Testing the API

### Using cURL

```bash
# Get recipes
curl "http://localhost:5000/api/recipes?page=1&limit=5"

# Search for high-rated pies
curl "http://localhost:5000/api/recipes/search?title=pie&rating=>=4.5"

# Find low-calorie recipes
curl "http://localhost:5000/api/recipes/search?calories=<=300"
```

### Using Browser

```
http://localhost:5000/api/recipes?page=1&limit=10
http://localhost:5000/api/recipes/search?title=chicken&rating=>=4.5
```

## Common Issues

**Port 5000 already in use?**
- Change `PORT=5001` in `backend/.env`
- Update `VITE_API_URL=http://localhost:5001/api` in `frontend/.env`

**Seeding fails?**
- Make sure you ran the SQL schema in Supabase
- Check your `SUPABASE_SERVICE_KEY` (not the anon key)

**Frontend can't connect?**
- Make sure backend is running
- Check browser console for errors
- Verify CORS is enabled (it should be)

## What's Included?

### Sample Data
- 25 diverse recipes from different cuisines
- Includes 2 recipes with NaN values (to demonstrate handling)
- Realistic nutrition data

### Features
✅ Pagination (15, 25, 50 per page)  
✅ Column-level filters  
✅ Star rating display  
✅ Detail drawer with expandable sections  
✅ Nutrition table  
✅ Responsive design  
✅ Loading and error states  
✅ Advanced search with operators  

## Next Steps

- Add more recipes to `backend/data/recipes.json` and run `npm run seed`
- Customize the UI colors in `frontend/tailwind.config.js`
- Add more filters or sorting options
- Deploy to production (see README.md)

## Need Help?

See the main [README.md](./README.md) for detailed documentation!

