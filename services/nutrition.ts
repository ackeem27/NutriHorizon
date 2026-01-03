export type Goal = 'lose_weight' | 'build_muscle' | 'maintain';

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
  'grilled chicken': { name: 'Grilled Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  'chicken breast': { name: 'Chicken Breast (cooked)', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  'salmon': { name: 'Grilled Salmon Fillet', calories: 350, protein: 35, carbs: 0, fat: 20 },
  'steak': { name: 'Ribeye Steak (8oz)', calories: 600, protein: 50, carbs: 0, fat: 45 },
  'egg': { name: 'Boiled Egg (Large)', calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  'tofu': { name: 'Tofu (100g)', calories: 76, protein: 8, carbs: 1.9, fat: 4.8 },
  'tuna': { name: 'Canned Tuna (1 can)', calories: 120, protein: 26, carbs: 0, fat: 1 },

  // Grains & Carbs
  'rice': { name: 'White Rice (1 cup)', calories: 205, protein: 4, carbs: 45, fat: 0.4 },
  'brown rice': { name: 'Brown Rice (1 cup)', calories: 216, protein: 5, carbs: 45, fat: 1.8 },
  'oats': { name: 'Oatmeal (1 cup cooked)', calories: 158, protein: 6, carbs: 27, fat: 3 },
  'bread': { name: 'Whole Wheat Bread (1 slice)', calories: 80, protein: 4, carbs: 13, fat: 1 },
  'white bread': { name: 'White Bread (1 slice)', calories: 75, protein: 2, carbs: 14, fat: 1 },
  'pasta': { name: 'Spaghetti (cooked, 1 cup)', calories: 220, protein: 8, carbs: 43, fat: 1.3 },
  'potato': { name: 'Baked Potato', calories: 161, protein: 4, carbs: 37, fat: 0.2 },
  'sweet potato': { name: 'Sweet Potato', calories: 103, protein: 2, carbs: 24, fat: 0.2 },

  // Fruits
  'apple': { name: 'Medium Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  'banana': { name: 'Medium Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  'orange': { name: 'Medium Orange', calories: 62, protein: 1.2, carbs: 15, fat: 0.2 },
  'berries': { name: 'Mixed Berries (1 cup)', calories: 70, protein: 1, carbs: 17, fat: 0.5 },
  'avocado': { name: 'Avocado (Half)', calories: 160, protein: 2, carbs: 8.5, fat: 15 },

  // Vegetables
  'broccoli': { name: 'Broccoli (1 cup)', calories: 55, protein: 3.7, carbs: 11, fat: 0.6 },
  'spinach': { name: 'Spinach (1 cup fresh)', calories: 7, protein: 0.9, carbs: 1.1, fat: 0.1 },
  'carrot': { name: 'Carrot (Medium)', calories: 25, protein: 0.6, carbs: 6, fat: 0.1 },
  'salad': { name: 'Mixed Green Salad', calories: 35, protein: 2, carbs: 6, fat: 0.5 },

  // Common Meals / Fast Food
  'pizza': { name: 'Pepperoni Pizza (1 slice)', calories: 298, protein: 13, carbs: 36, fat: 12 },
  'burger': { name: 'Cheeseburger', calories: 550, protein: 25, carbs: 40, fat: 30 },
  'fries': { name: 'French Fries (Medium)', calories: 365, protein: 4, carbs: 48, fat: 17 },
  'chicken rice': { name: 'Grilled Chicken with Rice', calories: 370, protein: 35, carbs: 45, fat: 4 },
  'caesar salad': { name: 'Caesar Salad (Chicken)', calories: 450, protein: 25, carbs: 12, fat: 35 },
  'coke': { name: 'Coca-Cola (Can)', calories: 140, protein: 0, carbs: 39, fat: 0 },
  'milk': { name: 'Whole Milk (1 cup)', calories: 150, protein: 8, carbs: 12, fat: 8 },
  'protein shake': { name: 'Whey Protein Shake', calories: 120, protein: 24, carbs: 3, fat: 1 },
};

export const searchFood = async (query: string): Promise<NutritionData | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const normalizedQuery = query.toLowerCase().trim();

  // 1. Exact Match
  if (MOCK_DATABASE[normalizedQuery]) {
    return MOCK_DATABASE[normalizedQuery];
  }

  // 2. Partial Match (find first item that contains the query)
  // e.g. "fried egg" -> matches "egg" key? No, MOCK_DATABASE keys are essentially IDs. 
  // We search if any key is a substring of query OR query is substring of key.

  const keys = Object.keys(MOCK_DATABASE);

  // Search for "Contains"
  // e.g. "Apple" matches "apple"
  // e.g. "Green Salad" matches "salad"
  const potentialMatch = keys.find(key => normalizedQuery.includes(key) || key.includes(normalizedQuery));

  if (potentialMatch) {
    return MOCK_DATABASE[potentialMatch];
  }

  return null;
};

export const rateFood = (food: NutritionData, goal: Goal): HealthRating => {
  const { calories, protein, carbs, fat } = food;

  if (goal === 'lose_weight') {
    // Strict calorie deficit
    if (calories > 600 || fat > 25) return 'bad';
    // High protein, low cal is best
    if (calories < 400 && protein > 20) return 'good';
    if (calories < 200 && carbs < 20) return 'good'; // Veggies/Fruits
    return 'okay';
  }

  if (goal === 'build_muscle') {
    // Needs protein
    if (protein > 20) return 'good';
    if (protein < 5 && calories > 300) return 'bad'; // Empty calories
    return 'okay';
  }

  if (goal === 'maintain') {
    // Balanced
    if (calories > 900) return 'bad';
    if (protein > 10 && calories < 700) return 'good';
    return 'okay';
  }

  return 'okay';
};
