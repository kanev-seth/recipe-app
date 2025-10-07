# Recipe Collection Application

A full-stack recipe management application with a RESTful API and modern React frontend. Features include pagination, advanced search filtering, and a beautiful responsive UI.

## 🎯 Features

### Backend
- ✅ RESTful API built with Node.js + Express + TypeScript
- ✅ Supabase (PostgreSQL) database with JSONB support
- ✅ Pagination and sorting by rating
- ✅ Advanced search with multiple filters:
  - Title (partial match)
  - Cuisine (exact match)
  - Rating (with operators: >=, <=, >, <, =)
  - Total time (with operators)
  - Calories (with operators)
- ✅ NaN value handling (converts to NULL)
- ✅ Comprehensive error handling

### Frontend
- ✅ Modern React 18 + TypeScript + Vite
- ✅ Tailwind CSS for styling
- ✅ TanStack Table for data grid
- ✅ TanStack Query for data fetching
- ✅ Interactive table with:
  - Column-level filters
  - Star ratings display
  - Text truncation with ellipsis
  - Row click to open details
- ✅ Slide-out detail drawer with:
  - Recipe title and cuisine header
  - Description
  - Expandable time breakdown (prep + cook)
  - Nutrition information table
- ✅ Customizable pagination (15, 25, 50 per page)
- ✅ Fallback states:
  - Loading spinner
  - No data found
  - No search results
  - Error state
- ✅ Fully responsive design

## 📁 Project Structure

```
recipe-app/
├── backend/
│   ├── src/
│   │   ├── config/          # Supabase configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utilities (parser, seeder)
│   │   └── index.ts         # Server entry point
│   ├── data/
│   │   └── recipes.json     # Sample recipe data
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API client
│   │   ├── types/           # TypeScript types
│   │   ├── lib/             # Utilities
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   └── vite.config.ts
├── database/
│   └── schema.sql           # Database schema
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Supabase account (free tier works)
- Git

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd recipe-app
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is ready, go to **Settings** → **API**
3. Copy your **Project URL** and **anon/service key**
4. Go to **SQL Editor** and run the schema from `database/schema.sql`

### 3. Set Up Backend

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_key
```

**Seed the database:**

```bash
npm run seed
```

**Start the backend server:**

```bash
npm run dev
```

Server will run at `http://localhost:5000`

### 4. Set Up Frontend

```bash
cd frontend
npm install

# Create .env file (optional, defaults to localhost:5000)
cp .env.example .env
```

Edit `.env` if needed:

```env
VITE_API_URL=http://localhost:5000/api
```

**Start the frontend:**

```bash
npm run dev
```

Frontend will run at `http://localhost:3000`

### 5. Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Recipes (Paginated)

**GET** `/recipes`

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 10, max: 100)

**Example Request:**
```bash
GET /api/recipes?page=1&limit=10
```

**Example Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "data": [
    {
      "id": 1,
      "title": "Sweet Potato Pie",
      "cuisine": "Southern Recipes",
      "rating": 4.8,
      "prep_time": 15,
      "cook_time": 100,
      "total_time": 115,
      "description": "Shared from a Southern recipe...",
      "nutrients": {
        "calories": "389 kcal",
        "carbohydrateContent": "48 g",
        ...
      },
      "serves": "8 servings"
    }
  ]
}
```

#### 2. Search Recipes

**GET** `/recipes/search`

**Query Parameters:**
- `title` (string, optional): Partial match on recipe title
- `cuisine` (string, optional): Exact match on cuisine
- `rating` (string, optional): Filter by rating (supports: `>=4.5`, `<=3.0`, `>4`, `<5`, `=4.5`)
- `total_time` (string, optional): Filter by total time (supports operators)
- `calories` (string, optional): Filter by calories (supports operators)

**Example Request:**
```bash
GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5
```

**Example Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "Sweet Potato Pie",
      "cuisine": "Southern Recipes",
      "rating": 4.8,
      ...
    }
  ]
}
```

#### Operator Support

For numeric fields (rating, total_time, calories), you can use:
- `>=` - Greater than or equal to
- `<=` - Less than or equal to
- `>` - Greater than
- `<` - Less than
- `=` - Equal to

Example: `rating=>=4.5` or `total_time=<=60`

## 🗄️ Database Schema

```sql
CREATE TABLE recipes (
  id BIGSERIAL PRIMARY KEY,
  cuisine VARCHAR(255),
  title VARCHAR(500) NOT NULL,
  rating REAL,
  prep_time INTEGER,
  cook_time INTEGER,
  total_time INTEGER,
  description TEXT,
  nutrients JSONB,
  serves VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

See `database/schema.sql` for full schema with indexes.

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** Supabase (PostgreSQL)
- **ORM/Client:** @supabase/supabase-js
- **Validation:** Zod

### Frontend
- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Table:** TanStack Table v8
- **Data Fetching:** TanStack Query (React Query)
- **HTTP Client:** Axios
- **Icons:** Lucide React

## 📝 Scripts

### Backend Scripts
```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm run seed     # Seed database with sample data
```

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🧪 Testing the API

### Using cURL

**Get recipes:**
```bash
curl "http://localhost:5000/api/recipes?page=1&limit=10"
```

**Search recipes:**
```bash
curl "http://localhost:5000/api/recipes/search?title=chicken&rating=>=4.5"
```

### Using Postman/Thunder Client

Import these requests:

1. **GET All Recipes**
   - URL: `http://localhost:5000/api/recipes?page=1&limit=10`
   - Method: GET

2. **Search Recipes**
   - URL: `http://localhost:5000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5`
   - Method: GET

## 🎨 UI Features

### Recipe Table
- Column headers with field-level filters
- Star rating display (visual stars + numeric value)
- Text truncation with ellipsis for long titles
- Hover effects on rows
- Responsive design

### Detail Drawer
- Slides in from right side
- Recipe title and cuisine in header
- Description section
- **Expandable time breakdown:**
  - Click to expand/collapse
  - Shows prep time and cook time when expanded
- Nutrition table with all nutrient information
- Smooth animations

### Pagination
- Customizable rows per page (15, 25, 50)
- Previous/Next navigation
- Current page indicator
- Total results count

### Fallback States
- **Loading:** Spinner with message
- **No Data:** When database is empty
- **No Results:** When search returns nothing
- **Error:** When API call fails

## 🔧 Troubleshooting

### Backend won't start
- Verify Supabase credentials in `.env`
- Check if port 5000 is available
- Run `npm install` again

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Verify CORS is enabled (should be by default)

### Database seeding fails
- Ensure `backend/data/recipes.json` exists
- Check Supabase connection
- Verify table exists (run schema.sql)

### Search not working
- Check query parameter format (e.g., `rating=>=4.5`)
- Verify backend logs for errors
- Test API endpoint directly with cURL

## 📄 License

MIT

## 👥 Author

Built as part of a coding assessment.

---

**Happy Cooking! 👨‍🍳**

