# API Examples

Comprehensive examples for testing the Recipe API.

## Base URL

```
http://localhost:5000/api
```

## Health Check

### Request
```bash
curl http://localhost:5000/health
```

### Response
```json
{
  "status": "ok",
  "message": "Recipe API is running"
}
```

---

## Get All Recipes (Paginated)

### Basic Request
```bash
curl "http://localhost:5000/api/recipes?page=1&limit=10"
```

### Custom Pagination
```bash
# Get page 2 with 5 items
curl "http://localhost:5000/api/recipes?page=2&limit=5"

# Get page 1 with 50 items
curl "http://localhost:5000/api/recipes?page=1&limit=50"
```

### Response
```json
{
  "page": 1,
  "limit": 10,
  "total": 25,
  "data": [
    {
      "id": 15,
      "title": "Pho",
      "cuisine": "Vietnamese",
      "rating": 4.9,
      "prep_time": 20,
      "cook_time": 120,
      "total_time": 140,
      "description": "Aromatic Vietnamese noodle soup...",
      "nutrients": {
        "calories": "380 kcal",
        "carbohydrateContent": "45 g",
        "cholesterolContent": "65 mg",
        "fiberContent": "3 g",
        "proteinContent": "28 g",
        "saturatedFatContent": "4 g",
        "sodiumContent": "1250 mg",
        "sugarContent": "6 g",
        "fatContent": "10 g"
      },
      "serves": "6 servings",
      "created_at": "2025-01-15T10:30:00.000Z"
    }
    // ... more recipes
  ]
}
```

---

## Search Recipes

### By Title (Partial Match)

```bash
# Find recipes with "chicken" in the title
curl "http://localhost:5000/api/recipes/search?title=chicken"

# Find recipes with "pie"
curl "http://localhost:5000/api/recipes/search?title=pie"

# Case insensitive
curl "http://localhost:5000/api/recipes/search?title=PIZZA"
```

### By Cuisine (Exact Match)

```bash
# Italian recipes
curl "http://localhost:5000/api/recipes/search?cuisine=Italian"

# Mexican recipes
curl "http://localhost:5000/api/recipes/search?cuisine=Mexican"

# Asian recipes
curl "http://localhost:5000/api/recipes/search?cuisine=Asian"
```

### By Rating

```bash
# Recipes rated 4.5 or higher
curl "http://localhost:5000/api/recipes/search?rating=>=4.5"

# Recipes rated exactly 4.8
curl "http://localhost:5000/api/recipes/search?rating==4.8"

# Recipes rated less than 4.6
curl "http://localhost:5000/api/recipes/search?rating=<4.6"

# Recipes rated 4.7 or lower
curl "http://localhost:5000/api/recipes/search?rating=<=4.7"

# Recipes rated more than 4.0
curl "http://localhost:5000/api/recipes/search?rating=>4.0"
```

### By Total Time

```bash
# Quick recipes (30 minutes or less)
curl "http://localhost:5000/api/recipes/search?total_time=<=30"

# Fast recipes (under 45 minutes)
curl "http://localhost:5000/api/recipes/search?total_time=<45"

# Longer recipes (2+ hours)
curl "http://localhost:5000/api/recipes/search?total_time=>=120"

# Exactly 60 minutes
curl "http://localhost:5000/api/recipes/search?total_time==60"
```

### By Calories

```bash
# Low-calorie (400 or less)
curl "http://localhost:5000/api/recipes/search?calories=<=400"

# Under 300 calories
curl "http://localhost:5000/api/recipes/search?calories=<300"

# High-calorie (500+)
curl "http://localhost:5000/api/recipes/search?calories=>=500"
```

### Combined Filters

```bash
# High-rated, quick Italian recipes
curl "http://localhost:5000/api/recipes/search?cuisine=Italian&rating=>=4.5&total_time=<=45"

# Low-calorie chicken dishes
curl "http://localhost:5000/api/recipes/search?title=chicken&calories=<=400"

# Quick, healthy recipes
curl "http://localhost:5000/api/recipes/search?total_time=<=30&calories=<=350"

# The original example from requirements
curl "http://localhost:5000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5"

# Complex search
curl "http://localhost:5000/api/recipes/search?cuisine=Asian&rating=>=4.6&total_time=<=60&calories=<=450"
```

### Response Format

```json
{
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
    // ... more matching recipes
  ]
}
```

---

## Operator Reference

| Operator | Meaning | Example | SQL Equivalent |
|----------|---------|---------|----------------|
| `>=` | Greater than or equal | `rating=>=4.5` | `WHERE rating >= 4.5` |
| `<=` | Less than or equal | `calories=<=400` | `WHERE calories <= 400` |
| `>` | Greater than | `total_time=>60` | `WHERE total_time > 60` |
| `<` | Less than | `rating=<4.0` | `WHERE rating < 4.0` |
| `=` | Equal to | `rating==4.8` | `WHERE rating = 4.8` |

**Note:** For exact equality, you can use `=` or `==` or just the value.

---

## Common Use Cases

### 1. Find Quick Weeknight Dinners

```bash
curl "http://localhost:5000/api/recipes/search?total_time=<=45&rating=>=4.5"
```

### 2. Healthy Low-Calorie Options

```bash
curl "http://localhost:5000/api/recipes/search?calories=<=350"
```

### 3. Weekend Cooking Projects

```bash
curl "http://localhost:5000/api/recipes/search?total_time=>=120&rating=>=4.7"
```

### 4. Best Italian Dishes

```bash
curl "http://localhost:5000/api/recipes/search?cuisine=Italian&rating=>=4.5"
```

### 5. Fast Asian Recipes

```bash
curl "http://localhost:5000/api/recipes/search?cuisine=Asian&total_time=<=50"
```

### 6. Highly Rated Comfort Food

```bash
curl "http://localhost:5000/api/recipes/search?rating=>=4.8"
```

---

## Using JavaScript (fetch)

```javascript
// Get paginated recipes
const response = await fetch('http://localhost:5000/api/recipes?page=1&limit=10');
const data = await response.json();
console.log(data);

// Search recipes
const searchResponse = await fetch(
  'http://localhost:5000/api/recipes/search?title=chicken&rating=>=4.5'
);
const searchData = await searchResponse.json();
console.log(searchData.data);
```

---

## Using Axios (Node.js/React)

```javascript
import axios from 'axios';

// Get recipes
const { data } = await axios.get('http://localhost:5000/api/recipes', {
  params: { page: 1, limit: 10 }
});

// Search recipes
const searchResults = await axios.get('http://localhost:5000/api/recipes/search', {
  params: {
    title: 'chicken',
    rating: '>=4.5',
    calories: '<=400'
  }
});
```

---

## Using Python (requests)

```python
import requests

# Get recipes
response = requests.get('http://localhost:5000/api/recipes', params={
    'page': 1,
    'limit': 10
})
data = response.json()
print(data)

# Search recipes
search_response = requests.get('http://localhost:5000/api/recipes/search', params={
    'title': 'chicken',
    'rating': '>=4.5',
    'calories': '<=400'
})
results = search_response.json()
print(results['data'])
```

---

## Error Responses

### Invalid Pagination

**Request:**
```bash
curl "http://localhost:5000/api/recipes?page=0&limit=200"
```

**Response (400):**
```json
{
  "error": "Invalid pagination parameters. Page must be >= 1, limit must be between 1 and 100"
}
```

### Server Error

**Response (500):**
```json
{
  "error": "Failed to fetch recipes",
  "message": "Database connection error"
}
```

### Not Found

**Request:**
```bash
curl "http://localhost:5000/api/invalid-endpoint"
```

**Response (404):**
```json
{
  "error": "Route not found"
}
```

---

## Postman Collection

Import this JSON into Postman:

```json
{
  "info": {
    "name": "Recipe API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Recipes",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:5000/api/recipes?page=1&limit=10",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "recipes"],
          "query": [
            {"key": "page", "value": "1"},
            {"key": "limit", "value": "10"}
          ]
        }
      }
    },
    {
      "name": "Search Recipes",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:5000/api/recipes/search?title=chicken&rating=>=4.5",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "recipes", "search"],
          "query": [
            {"key": "title", "value": "chicken"},
            {"key": "rating", "value": ">=4.5"}
          ]
        }
      }
    }
  ]
}
```

---

## Tips

1. **URL Encoding:** When using operators in URLs, some tools automatically encode them. `>=` becomes `%3E%3D`. This works fine!

2. **Testing:** Use Postman, Insomnia, or Thunder Client for easier testing with a GUI.

3. **Debugging:** Check the backend console for detailed error logs.

4. **Performance:** The search endpoint returns all matching results (no pagination). For large datasets, consider adding pagination to search.

5. **Case Sensitivity:** 
   - Title search is case-insensitive
   - Cuisine search is case-sensitive (exact match)

Enjoy exploring the Recipe API! 🍳

