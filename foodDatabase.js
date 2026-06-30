// BarBorn Macro Calculator — Food Database
// All values per 100g (cooked/prepared unless noted). Source: USDA FoodData Central averages.

const foodDatabase = {
  protein: [
    { name: "Chicken breast (cooked)", protein: 31, carbs: 0, fat: 3.6, calories: 165 },
    { name: "Lean beef 95/5 (cooked)", protein: 26, carbs: 0, fat: 8, calories: 176 },
    { name: "Whole eggs", protein: 13, carbs: 1.1, fat: 11, calories: 155 },
    { name: "Egg whites", protein: 11, carbs: 0.7, fat: 0.2, calories: 52 },
    { name: "Salmon (cooked)", protein: 25, carbs: 0, fat: 13, calories: 208 },
    { name: "Tuna (canned, in water)", protein: 26, carbs: 0, fat: 1, calories: 116 },
    { name: "Greek yogurt (plain, 2%)", protein: 10, carbs: 3.6, fat: 2, calories: 73 },
    { name: "Cottage cheese (low-fat)", protein: 11, carbs: 3.4, fat: 2.3, calories: 81 },
    { name: "Protein powder (whey)", protein: 80, carbs: 8, fat: 6, calories: 400 }
  ],
  carbs: [
    { name: "White rice (cooked)", protein: 2.7, carbs: 28, fat: 0.3, calories: 130 },
    { name: "Jasmine rice (cooked)", protein: 2.9, carbs: 29, fat: 0.3, calories: 129 },
    { name: "Rolled oats (dry)", protein: 13, carbs: 68, fat: 7, calories: 389 },
    { name: "White potato (cooked)", protein: 2, carbs: 17, fat: 0.1, calories: 77 },
    { name: "Sweet potato (cooked)", protein: 2, carbs: 20, fat: 0.1, calories: 90 },
    { name: "Rice cakes", protein: 8, carbs: 81, fat: 2.8, calories: 387 },
    { name: "Whole grain bread", protein: 13, carbs: 41, fat: 4.2, calories: 247 },
    { name: "Wholemeal wraps", protein: 10, carbs: 48, fat: 6, calories: 290 }
  ],
  fats: [
    { name: "Avocado", protein: 2, carbs: 9, fat: 15, calories: 160 },
    { name: "Extra virgin olive oil", protein: 0, carbs: 0, fat: 100, calories: 884 },
    { name: "Natural peanut butter", protein: 25, carbs: 20, fat: 50, calories: 588 },
    { name: "Almonds", protein: 21, carbs: 22, fat: 50, calories: 579 },
    { name: "Walnuts", protein: 15, carbs: 14, fat: 65, calories: 654 },
    { name: "Mixed nuts", protein: 18, carbs: 19, fat: 55, calories: 607 }
  ],
  snacks: [
    { name: "Greek yogurt (plain, 2%)", protein: 10, carbs: 3.6, fat: 2, calories: 73 },
    { name: "Cottage cheese (low-fat)", protein: 11, carbs: 3.4, fat: 2.3, calories: 81 },
    { name: "Protein shake (ready-to-drink)", protein: 20, carbs: 5, fat: 2.5, calories: 130 },
    { name: "Beef jerky", protein: 33, carbs: 11, fat: 7, calories: 250 },
    { name: "Hard-boiled eggs", protein: 13, carbs: 1.1, fat: 11, calories: 155 },
    { name: "Rice cakes", protein: 8, carbs: 81, fat: 2.8, calories: 387 },
    { name: "Mixed nuts", protein: 18, carbs: 19, fat: 55, calories: 607 },
    { name: "Protein bar (low sugar)", protein: 30, carbs: 30, fat: 12, calories: 350 }
  ],
  fruits: [
    { name: "Banana", protein: 1.1, carbs: 23, fat: 0.3, calories: 89 },
    { name: "Blueberries", protein: 0.7, carbs: 14, fat: 0.3, calories: 57 },
    { name: "Strawberries", protein: 0.7, carbs: 7.7, fat: 0.3, calories: 32 },
    { name: "Apple", protein: 0.3, carbs: 14, fat: 0.2, calories: 52 },
    { name: "Orange", protein: 0.9, carbs: 12, fat: 0.1, calories: 47 },
    { name: "Pineapple", protein: 0.5, carbs: 13, fat: 0.1, calories: 50 },
    { name: "Mango", protein: 0.8, carbs: 15, fat: 0.4, calories: 60 }
  ],
  vegetables: [
    { name: "Broccoli", protein: 2.8, carbs: 7, fat: 0.4, calories: 34 },
    { name: "Spinach", protein: 2.9, carbs: 3.6, fat: 0.4, calories: 23 },
    { name: "Mixed greens/salad", protein: 1.4, carbs: 2.9, fat: 0.2, calories: 15 },
    { name: "Bell peppers", protein: 1, carbs: 6, fat: 0.3, calories: 31 },
    { name: "Green beans", protein: 1.8, carbs: 7, fat: 0.2, calories: 31 }
  ]
};

module.exports = foodDatabase;