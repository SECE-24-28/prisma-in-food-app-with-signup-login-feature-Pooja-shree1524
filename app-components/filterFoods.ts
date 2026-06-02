import { FoodItem } from "./data";

export function filterFoods(foods: FoodItem[], category: string): FoodItem[] {
  if (category === "") {
    return foods;
  }
  return foods.filter((food) => food.category === category);
}
