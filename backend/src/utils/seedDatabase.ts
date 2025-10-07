import { supabase } from '../config/supabase';
import { parseRecipesJson } from './parseJson';
import * as fs from 'fs';
import * as path from 'path';

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Read the JSON file - try root directory first
    let jsonPath = path.join(__dirname, '../../../US_recipes_null.json');
    
    // Fall back to backend/data if root file doesn't exist
    if (!fs.existsSync(jsonPath)) {
      jsonPath = path.join(__dirname, '../../data/recipes.json');
    }
    
    if (!fs.existsSync(jsonPath)) {
      console.error('❌ Recipe JSON file not found at:', jsonPath);
      console.log('Please ensure US_recipes_null.json is in the project root or recipes.json is in backend/data/');
      process.exit(1);
    }
    
    console.log(`📁 Reading from: ${jsonPath}`);
    const rawData = fs.readFileSync(jsonPath, 'utf-8');
    const jsonData = JSON.parse(rawData);
    
    // Handle both array and object formats
    let recipesArray;
    if (Array.isArray(jsonData)) {
      recipesArray = jsonData;
    } else if (typeof jsonData === 'object') {
      // Convert object to array (for dictionary format)
      recipesArray = Object.values(jsonData);
    } else {
      throw new Error('Invalid JSON format: expected array or object');
    }
    
    // Filter out completely null/undefined entries
    recipesArray = recipesArray.filter((recipe: any) => recipe && typeof recipe === 'object');
    
    // Parse and sanitize recipes (parser will handle null titles and NaN values)
    const recipes = parseRecipesJson(recipesArray);
    console.log(`📊 Parsed ${recipes.length} recipes (null titles handled as "Untitled Recipe")`);
    
    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing recipes...');
    const { error: deleteError } = await supabase
      .from('recipes')
      .delete()
      .neq('id', 0); // Delete all
    
    if (deleteError) {
      console.warn('Warning during delete:', deleteError.message);
    }
    
    // Insert in batches (Supabase has limits on batch size)
    const batchSize = 100;
    let inserted = 0;
    
    for (let i = 0; i < recipes.length; i += batchSize) {
      const batch = recipes.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('recipes')
        .insert(batch)
        .select();
      
      if (error) {
        console.error(`❌ Error inserting batch ${i / batchSize + 1}:`, error);
        throw error;
      }
      
      inserted += batch.length;
      console.log(`✅ Inserted ${inserted}/${recipes.length} recipes`);
    }
    
    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();

