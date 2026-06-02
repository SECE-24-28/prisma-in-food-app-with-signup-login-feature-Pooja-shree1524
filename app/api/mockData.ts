import { FOODS } from "@/app-components/data";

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
export const users: User[] = [];
export const cartItems: CartItem[] = [];
export const orders: Order[] = [];

export function createId() {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
