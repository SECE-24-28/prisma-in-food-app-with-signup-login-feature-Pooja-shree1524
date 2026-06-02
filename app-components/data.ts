export type FoodItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
};

export const FOODS: FoodItem[] = [
  {
    id: "1",
    name: "Pizza",
    price: 100,
    description: "Delicious cheese pizza",
    category: "Veg",
  },
  {
    id: "2",
    name: "Dosa",
    price: 200,
    description: "Crispy south Indian dosa",
    category: "Veg",
  },
  {
    id: "3",
    name: "Biryani",
    price: 300,
    description: "Fragrant rice and meat dish",
    category: "Non-Veg",
  },
  {
    id: "4",
    name: "Chicken Pasta",
    price: 150,
    description: "Creamy pasta with chicken",
    category: "Non-Veg",
  },
  {
    id: "5",
    name: "Shahi Paneer",
    price: 500,
    description: "Rich paneer in creamy sauce",
    category: "Veg",
  },
];
