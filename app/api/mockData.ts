import { FOODS } from "@/app-components/data";
import { hashPassword } from "@/lib/auth";

export function createId() {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export type FoodItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
};

export type CartItem = {
  id: string;
  user_id: string;
  food_id: string;
  quantity: number;
};

export type Order = {
  id: string;
  user_id: string;
  total_price: number;
  status: string;
  created_at: string;
};

export const foods: FoodItem[] = [...FOODS];
export const users: User[] = [
  {
    id: createId(),
    name: "Demo User",
    email: "demo@fooddelivery.com",
    password: hashPassword("password123"),
    phone: "",
    address: "",
  },
];
export const cartItems: CartItem[] = [];
export const orders: Order[] = [];
