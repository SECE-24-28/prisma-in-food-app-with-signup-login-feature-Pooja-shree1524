import { FoodItem } from "./data";

export function searchFoods(foods: FoodItem[], searchWord: string): FoodItem[] {
  const lowerSearchWord = searchWord.toLowerCase();
  return foods.filter((food) => {
    const text = `${food.name} ${food.description}`.toLowerCase();
    return text.includes(lowerSearchWord);
  });
}
