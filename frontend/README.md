# Recipe Frontend

Modern React + TypeScript frontend for the Recipe Collection application.

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Select.tsx
│   │   ├── RecipeTable.tsx        # Main data table
│   │   ├── RecipeDrawer.tsx       # Detail drawer
│   │   ├── StarRating.tsx         # Star rating display
│   │   ├── Pagination.tsx         # Pagination controls
│   │   └── EmptyStates.tsx        # Loading, error, no data states
│   ├── services/
│   │   └── api.ts                 # API client
│   ├── types/
│   │   └── recipe.types.ts        # TypeScript interfaces
│   ├── lib/
│   │   └── utils.ts               # Utility functions
│   ├── App.tsx                    # Main application component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables (Optional)

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` if your backend is not on localhost:5000:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm run dev
```

Frontend will start at `http://localhost:3000`.

### 4. Build for Production

```bash
npm run build
```

Built files will be in `dist/` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## 🎨 Features

### Recipe Table
- **Columns:**
  - Title (truncated with ellipsis)
  - Cuisine
  - Rating (visual stars + numeric)
  - Total Time
  - Serves

- **Field-level filters:**
  - Title: partial text match
  - Cuisine: exact match
  - Rating: supports operators (e.g., `>=4.5`)
  - Total Time: supports operators (e.g., `<=60`)

- **Interactions:**
  - Click any row to open detail drawer
  - Hover effects
  - Responsive layout

### Recipe Detail Drawer
- Slides in from right
- **Header:** Recipe title + cuisine
- **Sections:**
  1. Description
  2. Serves
  3. **Total Time** (expandable)
     - Click to expand/collapse
     - Shows Prep Time and Cook Time when expanded
  4. Nutrition Information (table format)

### Pagination
- Customizable rows per page: 15, 25, 50
- Previous/Next buttons
- Page indicator
- Total results count
- Resets to page 1 when filters change

### Fallback States
1. **Loading** - Spinner with "Loading recipes..."
2. **No Data** - When database is empty
3. **No Results** - When search returns no matches
4. **Error** - When API request fails

### Responsive Design
- Mobile-friendly
- Adaptive layouts
- Touch-friendly interactions

## 🧩 Component Guide

### App.tsx
Main component that:
- Manages application state (page, filters, selected recipe)
- Fetches data with React Query
- Switches between paginated and search queries
- Renders table, pagination, and drawer

### RecipeTable.tsx
- Uses TanStack Table for data grid
- Renders filter inputs in table header
- Debounced filter updates (500ms)
- Emits filter changes to parent

### RecipeDrawer.tsx
- Slide-out overlay component
- Expandable time section with animation
- Nutrition table
- Close on overlay click or X button

### StarRating.tsx
- Displays filled, half, and empty stars
- Shows numeric rating value
- Handles null ratings

### Pagination.tsx
- Page navigation controls
- Items per page selector
- Results summary

### EmptyStates.tsx
- `LoadingState` - Spinner
- `NoData` - Empty database message
- `NoResults` - No search results message
- `ErrorState` - Error with custom message

## 🔌 API Integration

### API Client (`services/api.ts`)

```typescript
import { recipeApi } from '@/services/api';

// Get paginated recipes
const data = await recipeApi.getRecipes(1, 15);

// Search recipes
const results = await recipeApi.searchRecipes({
  title: 'chicken',
  rating: '>=4.5',
});
```

### React Query

Data fetching is managed with TanStack Query:

```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['recipes', page, limit],
  queryFn: () => recipeApi.getRecipes(page, limit),
});
```

## 🎨 Styling

### Tailwind CSS

This project uses Tailwind CSS with custom configuration:

- **Theme:** Custom color palette with CSS variables
- **Utilities:** Custom animations, border radius
- **Components:** Styled with `cn()` utility for conditional classes

### CSS Variables

Defined in `src/index.css`:

```css
--background, --foreground, --primary, --secondary, etc.
```

Supports light mode by default. Dark mode ready (add dark mode toggle if needed).

### Custom Utility

```typescript
import { cn } from '@/lib/utils';

<div className={cn("base-class", condition && "conditional-class")} />
```

## 📦 Key Dependencies

### Core
- `react` - UI framework
- `react-dom` - React DOM renderer
- `typescript` - Type safety

### Data & State
- `@tanstack/react-query` - Data fetching & caching
- `@tanstack/react-table` - Headless table library
- `axios` - HTTP client

### UI & Styling
- `tailwindcss` - Utility-first CSS
- `lucide-react` - Icon library
- `clsx` / `tailwind-merge` - Conditional class merging

### Build
- `vite` - Fast build tool
- `@vitejs/plugin-react` - React support for Vite

## 🛠️ Development

### Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production
npm run preview  # Preview production build
```

### Adding New Components

1. Create component in `src/components/`
2. Import in `App.tsx` or parent component
3. Add TypeScript types in component or `types/`

Example:

```typescript
// src/components/MyComponent.tsx
interface MyComponentProps {
  title: string;
}

export function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>;
}
```

### Modifying API

Edit `src/services/api.ts`:

```typescript
export const recipeApi = {
  // Add new endpoint
  getRecipeById: async (id: number) => {
    const response = await apiClient.get(`/recipes/${id}`);
    return response.data;
  },
};
```

## 🎯 User Flow

1. **Landing:** User sees table with recipes sorted by rating
2. **Filter:** User types in filter inputs (title, cuisine, rating, time)
3. **Search:** After 500ms debounce, search API is called
4. **View Details:** User clicks a row → drawer slides in from right
5. **Expand Time:** User clicks time section → prep/cook times appear
6. **Close Drawer:** User clicks X or overlay → drawer slides out
7. **Pagination:** User changes page or items per page
8. **Reset:** User clears filters → returns to paginated view

## 🐛 Troubleshooting

### API connection error
- Check if backend is running on port 5000
- Verify `VITE_API_URL` in `.env`
- Check browser console for errors

### Styles not applying
```bash
# Rebuild Tailwind
npm run build
```

### TypeScript errors
```bash
# Check types
npx tsc --noEmit
```

### Vite port already in use
Edit `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    port: 3001, // Change port
  },
});
```

## 🧪 Testing Workflow

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open `http://localhost:3000`
4. Test features:
   - View recipes table
   - Apply filters (title, cuisine, rating, time)
   - Click a row to open drawer
   - Expand time section
   - View nutrition table
   - Change pagination
   - Test empty states (clear database, search for nonsense)

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## 📱 Responsive Breakpoints

Using Tailwind's default breakpoints:

- `sm`: 640px
- `md`: 768px (drawer width changes here)
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🎨 Component Customization

### Change Star Color

Edit `src/components/StarRating.tsx`:

```typescript
<Star className="w-4 h-4 fill-blue-400 text-blue-400" />
```

### Change Drawer Width

Edit `src/components/RecipeDrawer.tsx`:

```typescript
<div className="... w-full md:w-[800px] ...">
```

### Change Pagination Options

Edit `src/components/Pagination.tsx`:

```typescript
<option value={15}>15</option>
<option value={30}>30</option>
<option value={100}>100</option>
```

## 📚 Further Reading

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TanStack Table](https://tanstack.com/table/latest)
- [TanStack Query](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/)

## 📝 License

MIT

