import { NextResponse } from "next/server";
import { cartItems, createId } from "@/app/api/mockData";

// GET all cart items
export async function GET() {
  return NextResponse.json(cartItems);
}

// POST - Add item to cart
export async function POST(request: Request) {
  try {
    const { user_id, food_id, quantity } = await request.json();

    if (!user_id || !food_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newCartItem = {
      id: createId(),
      user_id,
      food_id,
      quantity: Number(quantity ?? 1),
    };

    cartItems.push(newCartItem);
    return NextResponse.json(newCartItem, { status: 201 });
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 });
  }
}
