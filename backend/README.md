# Recipe Backend API

Node.js + Express + TypeScript backend for the Recipe Collection application.

## 📂 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── supabase.ts          # Supabase client configuration
│   ├── controllers/
│   │   └── recipeController.ts  # Request handlers
│   ├── routes/
│   │   └── recipeRoutes.ts      # API route definitions
│   ├── services/
│   │   └── recipeService.ts     # Business logic layer
│   ├── types/
│   │   └── recipe.types.ts      # TypeScript interfaces
│   ├── utils/
│   │   ├── parseJson.ts         # JSON parser with NaN handling
│   │   └── seedDatabase.ts      # Database seeding script
│   └── index.ts                 # Server entry point
├── data/
│   └── recipes.json             # Sample recipe data
├── .env                         # Environment variables (create from .env.example)
├── .env.example                 # Example environment file
├── package.json
└── tsconfig.json
```

## 🚀 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```env
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key
```

### 3. Set Up Database

Run the SQL schema in your Supabase SQL Editor (found in `../database/schema.sql`).

### 4. Seed Database

```bash
npm run seed
```

This will parse `data/recipes.json` and insert all recipes into your Supabase database.

### 5. Start Development Server

```bash
npm run dev
```

Server will start at `http://localhost:5000`.

## 📡 API Endpoints

### Health Check

```
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "message": "Recipe API is running"
}
```

### Get All Recipes

```
GET /api/recipes?page=1&limit=10
```

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)

**Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "data": [...]
}
```

### Search Recipes

```
GET /api/recipes/search?title=chicken&rating=>=4.5
```

**Query Parameters:**
- `title` (string): Partial match on title
- `cuisine` (string): Exact match on cuisine
- `rating` (string): Rating with operator (e.g., `>=4.5`, `<=3`, `=4.8`)
- `total_time` (string): Total time with operator (e.g., `<=60`)
- `calories` (string): Calories with operator (e.g., `<=400`)

**Supported Operators:**
- `>=` - Greater than or equal
- `<=` - Less than or equal
- `>` - Greater than
- `<` - Less than
- `=` - Equal to

**Response:**
```json
{
  "data": [...]
}
```

## 🧩 Architecture

### Layers

1. **Routes** (`routes/`) - Define API endpoints
2. **Controllers** (`controllers/`) - Handle HTTP requests/responses
3. **Services** (`services/`) - Business logic and database operations
4. **Config** (`config/`) - External service configurations
5. **Types** (`types/`) - TypeScript type definitions
6. **Utils** (`utils/`) - Helper functions

### Data Flow

```
Request → Route → Controller → Service → Supabase → Service → Controller → Response
```

## 🗃️ Database

### Schema

```sql
recipes (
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
  created_at TIMESTAMPTZ
)
```

### NaN Handling

The parser (`utils/parseJson.ts`) automatically converts:
- `NaN` (JavaScript)
- `"NaN"` (string)
- `undefined`
- Empty strings
- Invalid numbers

...to `NULL` before inserting into the database.

### JSONB Nutrients Field

The `nutrients` field stores JSON data:

```json
{
  "calories": "389 kcal",
  "carbohydrateContent": "48 g",
  "cholesterolContent": "78 mg",
  "fiberContent": "3 g",
  "proteinContent": "5 g",
  "saturatedFatContent": "10 g",
  "sodiumContent": "254 mg",
  "sugarContent": "28 g",
  "fatContent": "21 g"
}
```

Note: Calories filtering is done in-memory because it's stored as a string with unit ("389 kcal"). For production, consider extracting calories to a separate numeric column.

## 🛠️ Development

### Scripts

```bash
npm run dev      # Start with hot reload (ts-node-dev)
npm run build    # Compile TypeScript to JavaScript
npm start        # Run compiled JavaScript
npm run seed     # Seed database with sample data
```

### Adding New Recipes

1. Add recipes to `data/recipes.json`
2. Run `npm run seed`
3. The seeder will clear existing data and insert new data

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 5000) |
| `SUPABASE_URL` | Your Supabase project URL | Yes |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_KEY` | Supabase service role key | Yes (for seeding) |

## 🔍 Code Examples

### Adding a New Filter

Edit `src/services/recipeService.ts`:

```typescript
// In searchRecipes method
if (filters.newField) {
  query = query.eq('new_field', filters.newField);
}
```

### Custom Error Handling

```typescript
// In controllers
try {
  // ... logic
} catch (error) {
  res.status(500).json({
    error: 'Custom error message',
    message: error instanceof Error ? error.message : 'Unknown error',
  });
}
```

## 🧪 Testing

### Manual Testing with cURL

```bash
# Health check
curl http://localhost:5000/health

# Get recipes
curl "http://localhost:5000/api/recipes?page=1&limit=5"

# Search
curl "http://localhost:5000/api/recipes/search?title=chicken&rating=>=4.5"

# Complex search
curl "http://localhost:5000/api/recipes/search?calories=<=400&cuisine=Italian&total_time=<=60"
```

### Testing Operators

```bash
# Greater than or equal
curl "http://localhost:5000/api/recipes/search?rating=>=4.5"

# Less than or equal
curl "http://localhost:5000/api/recipes/search?total_time=<=60"

# Exact match
curl "http://localhost:5000/api/recipes/search?rating=4.8"
```

## 🐛 Common Issues

### Port already in use
```bash
# Find and kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
PORT=5001
```

### Supabase connection error
- Verify `SUPABASE_URL` and keys in `.env`
- Check Supabase project status
- Ensure Row Level Security policies allow operations

### TypeScript errors
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

## 📚 Dependencies

### Runtime
- `express` - Web framework
- `@supabase/supabase-js` - Supabase client
- `cors` - Enable CORS
- `dotenv` - Environment variables
- `zod` - Schema validation

### Development
- `typescript` - Type checking
- `ts-node` - Run TypeScript directly
- `ts-node-dev` - Development server with hot reload
- `@types/*` - Type definitions

## 🔐 Security Notes

- Never commit `.env` file
- Use `SUPABASE_SERVICE_KEY` only for seeding (server-side)
- Use `SUPABASE_ANON_KEY` for client requests
- Enable Row Level Security (RLS) in Supabase
- Validate all user inputs

## 📝 License

MIT

