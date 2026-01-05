export type Goal = 'lose_weight' | 'build_muscle' | 'maintain' | 'gain_weight';

export interface NutritionData {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export type HealthRating = 'good' | 'okay' | 'bad';

const MOCK_DATABASE: Record<string, NutritionData> = {
  // Proteins
  'grilled chicken': { name: 'Grilled Chicken (100g)', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  'chicken breast': { name: 'Chicken Breast (Cooked)', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  'fried chicken': { name: 'Fried Chicken Drumstick', calories: 250, protein: 19, carbs: 9, fat: 15 },
  'salmon': { name: 'Grilled Salmon (100g)', calories: 206, protein: 22, carbs: 0, fat: 12 },
  'tuna': { name: 'Canned Tuna (Water)', calories: 116, protein: 25, carbs: 0, fat: 1 },
  'steak': { name: 'Ribeye Steak (8oz)', calories: 600, protein: 50, carbs: 0, fat: 45 },
  'sirloin': { name: 'Sirloin Steak (Lean)', calories: 350, protein: 45, carbs: 0, fat: 18 },
  'pork chop': { name: 'Pork Chop (Grilled)', calories: 250, protein: 28, carbs: 0, fat: 14 },
  'bacon': { name: 'Bacon (2 slices)', calories: 90, protein: 6, carbs: 0, fat: 7 },
  'sausage': { name: 'Sausage Link', calories: 150, protein: 8, carbs: 1, fat: 13 },
  'egg': { name: 'Boiled Egg (Large)', calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  'egg whites': { name: 'Egg Whites (1 cup)', calories: 120, protein: 26, carbs: 0, fat: 0 },
  'scrambled eggs': { name: 'Scrambled Eggs (2)', calories: 180, protein: 12, carbs: 2, fat: 14 },
  'tofu': { name: 'Firm Tofu (100g)', calories: 144, protein: 15, carbs: 4, fat: 8 },
  'tempeh': { name: 'Tempeh (100g)', calories: 192, protein: 20, carbs: 7, fat: 11 },
  'lentils': { name: 'Cooked Lentils (1 cup)', calories: 230, protein: 18, carbs: 40, fat: 1 },
  'chickpeas': { name: 'Chickpeas (1 cup)', calories: 269, protein: 14, carbs: 45, fat: 4 },
  'beans': { name: 'Black Beans (1 cup)', calories: 227, protein: 15, carbs: 41, fat: 1 },
  'protein shake': { name: 'Whey Protein Shake', calories: 120, protein: 24, carbs: 3, fat: 1 },
  'greek yogurt': { name: 'Greek Yogurt (Plain)', calories: 100, protein: 17, carbs: 6, fat: 0 },
  'cottage cheese': { name: 'Cottage Cheese (1 cup)', calories: 220, protein: 28, carbs: 6, fat: 10 },

  // Grains & Carbs
  'rice': { name: 'White Rice (1 cup)', calories: 205, protein: 4, carbs: 45, fat: 0.4 },
  'brown rice': { name: 'Brown Rice (1 cup)', calories: 216, protein: 5, carbs: 45, fat: 1.8 },
  'oats': { name: 'Oatmeal (Cooked)', calories: 158, protein: 6, carbs: 27, fat: 3 },
  'bread': { name: 'Whole Wheat Bread (slice)', calories: 80, protein: 4, carbs: 13, fat: 1 },
  'white bread': { name: 'White Bread (slice)', calories: 75, protein: 2, carbs: 14, fat: 1 },
  'toast': { name: 'Buttered Toast', calories: 120, protein: 3, carbs: 14, fat: 6 },
  'bagel': { name: 'Plain Bagel', calories: 290, protein: 11, carbs: 56, fat: 2 },
  'pasta': { name: 'Spaghetti (1 cup)', calories: 220, protein: 8, carbs: 43, fat: 1.3 },
  'mac and cheese': { name: 'Macaroni and Cheese', calories: 400, protein: 14, carbs: 50, fat: 18 },
  'quinoa': { name: 'Quinoa (1 cup)', calories: 222, protein: 8, carbs: 39, fat: 4 },
  'potato': { name: 'Baked Potato', calories: 161, protein: 4, carbs: 37, fat: 0.2 },
  'mashed potato': { name: 'Mashed Potatoes', calories: 250, protein: 4, carbs: 35, fat: 9 },
  'fries': { name: 'French Fries (Medium)', calories: 365, protein: 4, carbs: 48, fat: 17 },
  'sweet potato': { name: 'Sweet Potato', calories: 103, protein: 2, carbs: 24, fat: 0.2 },
  'corn': { name: 'Sweet Corn (1 ear)', calories: 90, protein: 3, carbs: 19, fat: 1 },
  'cereal': { name: 'Corn Flakes (1 bowl)', calories: 150, protein: 3, carbs: 35, fat: 0 },
  'granola': { name: 'Granola (1/2 cup)', calories: 250, protein: 6, carbs: 35, fat: 12 },

  // Fruits
  'apple': { name: 'Medium Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  'banana': { name: 'Medium Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  'orange': { name: 'Medium Orange', calories: 62, protein: 1.2, carbs: 15, fat: 0.2 },
  'grapes': { name: 'Grapes (1 cup)', calories: 62, protein: 0.6, carbs: 16, fat: 0.3 },
  'strawberries': { name: 'Strawberries (1 cup)', calories: 50, protein: 1, carbs: 12, fat: 0.4 },
  'blueberries': { name: 'Blueberries (1 cup)', calories: 85, protein: 1, carbs: 21, fat: 0.5 },
  'watermelon': { name: 'Watermelon (1 slice)', calories: 86, protein: 1.7, carbs: 22, fat: 0.4 },
  'pineapple': { name: 'Pineapple (1 cup)', calories: 82, protein: 1, carbs: 22, fat: 0 },
  'mango': { name: 'Mango (1 cup)', calories: 99, protein: 1.4, carbs: 25, fat: 0.6 },
  'peach': { name: 'Peach', calories: 59, protein: 1.4, carbs: 14, fat: 0.4 },
  'avocado': { name: 'Avocado (Whole)', calories: 320, protein: 4, carbs: 17, fat: 29 },

  // Vegetables
  'broccoli': { name: 'Broccoli (1 cup)', calories: 55, protein: 3.7, carbs: 11, fat: 0.6 },
  'spinach': { name: 'Spinach (fresh)', calories: 7, protein: 0.9, carbs: 1.1, fat: 0.1 },
  'carrot': { name: 'Carrot', calories: 25, protein: 0.6, carbs: 6, fat: 0.1 },
  'cucumber': { name: 'Cucumber', calories: 16, protein: 1, carbs: 4, fat: 0 },
  'tomato': { name: 'Tomato', calories: 22, protein: 1, carbs: 5, fat: 0.5 },
  'onion': { name: 'Onion', calories: 44, protein: 1, carbs: 10, fat: 0.1 },
  'peppers': { name: 'Bell Pepper', calories: 30, protein: 1, carbs: 7, fat: 0.3 },
  'asparagus': { name: 'Asparagus (1 cup)', calories: 27, protein: 3, carbs: 5, fat: 0.2 },
  'green beans': { name: 'Green Beans (1 cup)', calories: 31, protein: 2, carbs: 7, fat: 0.1 },
  'salad': { name: 'Mixed Green Salad', calories: 35, protein: 2, carbs: 6, fat: 0.5 },

  // Meals / Fast Food
  'pizza': { name: 'Pepperoni Pizza (1 slice)', calories: 298, protein: 13, carbs: 36, fat: 12 },
  'burger': { name: 'Cheeseburger', calories: 550, protein: 25, carbs: 40, fat: 30 },
  'big mac': { name: 'Big Mac', calories: 563, protein: 26, carbs: 44, fat: 33 },
  'whopper': { name: 'Whopper', calories: 660, protein: 28, carbs: 49, fat: 40 },
  'taco': { name: 'Beef Taco', calories: 170, protein: 8, carbs: 13, fat: 10 },
  'burrito': { name: 'Bean & Cheese Burrito', calories: 450, protein: 16, carbs: 65, fat: 14 },
  'nachos': { name: 'Nachos with Cheese', calories: 600, protein: 15, carbs: 60, fat: 35 },
  'hot dog': { name: 'Hot Dog (on bun)', calories: 300, protein: 10, carbs: 25, fat: 18 },
  'sandwich': { name: 'Turkey Sandwich', calories: 350, protein: 25, carbs: 35, fat: 10 },
  'sub': { name: 'Italian Sub (6 inch)', calories: 550, protein: 25, carbs: 50, fat: 28 },
  'chicken rice': { name: 'Grilled Chicken with Rice', calories: 370, protein: 35, carbs: 45, fat: 4 },
  'caesar salad': { name: 'Caesar Salad (Chicken)', calories: 450, protein: 25, carbs: 12, fat: 35 },
  'sushi': { name: 'Sushi Roll (California)', calories: 255, protein: 9, carbs: 38, fat: 7 },
  'curry': { name: 'Chicken Curry', calories: 450, protein: 25, carbs: 15, fat: 30 },
  'lasagna': { name: 'Lasagna (Piece)', calories: 600, protein: 30, carbs: 45, fat: 28 },
  'soup': { name: 'Chicken Noodle Soup', calories: 200, protein: 10, carbs: 25, fat: 5 },

  // Snacks / Drinks / Desserts
  'chips': { name: 'Potato Chips (Bag)', calories: 160, protein: 2, carbs: 15, fat: 10 },
  'chocolate': { name: 'Chocolate Bar', calories: 230, protein: 3, carbs: 25, fat: 13 },
  'cookie': { name: 'Chocolate Chip Cookie', calories: 150, protein: 2, carbs: 20, fat: 7 },
  'ice cream': { name: 'Ice Cream (1 scoop)', calories: 270, protein: 5, carbs: 30, fat: 15 },
  'donut': { name: 'Glazed Donut', calories: 200, protein: 2, carbs: 22, fat: 11 },
  'cake': { name: 'Chocolate Cake (Slice)', calories: 450, protein: 5, carbs: 60, fat: 20 },
  'coke': { name: 'Coca-Cola (Can)', calories: 140, protein: 0, carbs: 39, fat: 0 },
  'soda': { name: 'Soda (Can)', calories: 140, protein: 0, carbs: 39, fat: 0 },
  'juice': { name: 'Orange Juice (1 cup)', calories: 110, protein: 2, carbs: 26, fat: 0 },
  'milk': { name: 'Whole Milk (1 cup)', calories: 150, protein: 8, carbs: 12, fat: 8 },
  'beer': { name: 'Beer (Can)', calories: 150, protein: 1, carbs: 13, fat: 0 },
  'wine': { name: 'Red Wine (Glass)', calories: 125, protein: 0, carbs: 4, fat: 0 },
  'coffee': { name: 'Black Coffee', calories: 2, protein: 0, carbs: 0, fat: 0 },
  'latte': { name: 'Caffe Latte', calories: 190, protein: 10, carbs: 19, fat: 6 },
  'oil': { name: 'Olive Oil (1 tbsp)', calories: 120, protein: 0, carbs: 0, fat: 14 },
  'butter': { name: 'Butter (1 tbsp)', calories: 100, protein: 0, carbs: 0, fat: 11 },
  'nuts': { name: 'Mixed Nuts (1 handful)', calories: 200, protein: 6, carbs: 8, fat: 18 },
  'almonds': { name: 'Almonds (1 handful)', calories: 160, protein: 6, carbs: 6, fat: 14 },
};

export const searchFood = async (query: string): Promise<NutritionData | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));

  const normalizedQuery = query.toLowerCase().trim();

  if (MOCK_DATABASE[normalizedQuery]) {
    return MOCK_DATABASE[normalizedQuery];
  }

  const keys = Object.keys(MOCK_DATABASE);
  const potentialMatch = keys.find(key => normalizedQuery.includes(key) || key.includes(normalizedQuery));

  if (potentialMatch) {
    return MOCK_DATABASE[potentialMatch];
  }

  // 3. Fallback: Open Food Facts API
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1`
    );
    const data = await response.json();

    if (data.products && data.products.length > 0) {
      const product = data.products[0];

      // Extract nutrients (fallback to 0 if missing)
      const calories = product.nutriments['energy-kcal_100g'] || product.nutriments['energy-kcal'] || 0;
      const protein = product.nutriments['proteins_100g'] || product.nutriments['proteins'] || 0;
      const carbs = product.nutriments['carbohydrates_100g'] || product.nutriments['carbohydrates'] || 0;
      const fat = product.nutriments['fat_100g'] || product.nutriments['fat'] || 0;

      return {
        name: product.product_name || query,
        calories: Math.round(calories),
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fat: Math.round(fat),
      };
    }
  } catch (error) {
    console.warn("API Search failed:", error);
    return null;
  }

  return null;
};

// Mock AI Vision Service
export const identifyFoodFromImage = async (imageUri: string): Promise<string> => {
  // Simulate AI analysis delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // For MVP/Testing, we'll return a random "detected" food from our list
  // In a real app, this would send `imageUri` (base64) to OpenAI/Gemini API
  const mockDetections = ['Avocado', 'Steak', 'Pizza', 'Salad', 'Burger', 'Sushi'];
  const randomDetection = mockDetections[Math.floor(Math.random() * mockDetections.length)];

  return randomDetection;
};

export const rateFood = (food: NutritionData, goal: Goal): HealthRating => {
  const { calories, protein, carbs, fat } = food;

  if (goal === 'lose_weight') {
    if (calories > 600 || fat > 25) return 'bad';
    if (calories < 400 && protein > 20) return 'good';
    if (calories < 200 && carbs < 20) return 'good';
    return 'okay';
  }

  if (goal === 'build_muscle') {
    if (protein > 20) return 'good';
    if (protein < 5 && calories > 300) return 'bad';
    return 'okay';
  }

  if (goal === 'gain_weight') {
    // Needs calories and protein
    if (calories > 400 && protein > 15) return 'good'; // Good mass builder
    if (calories > 250 && fat > 10) return 'good'; // Healthy fats are good
    if (calories < 200) return 'bad'; // Too light
    return 'okay';
  }

  if (goal === 'maintain') {
    if (calories > 900) return 'bad';
    if (protein > 10 && calories < 700) return 'good';
    return 'okay';
  }

  return 'okay';
};
