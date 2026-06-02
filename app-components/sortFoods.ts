import { FoodItem } from "./data";

export function sortFoods(foods: FoodItem[], sortType: string): FoodItem[] {
  const items = [...foods];

  if (sortType === "price-asc") {
    return items.sort((a, b) => a.price - b.price);
  } else if (sortType === "price-desc") {
    return items.sort((a, b) => b.price - a.price);
  } else if (sortType === "name-asc") {
    return items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "name-desc") {
    return items.sort((a, b) => b.name.localeCompare(a.name));
  }

  return items;
}
