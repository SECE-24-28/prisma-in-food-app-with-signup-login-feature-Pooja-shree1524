import { NextResponse } from "next/server";
import { createId, foods } from "@/app/api/mockData";

// GET all foods
export async function GET() {
  return NextResponse.json(foods);
}

// POST - Create new food
export async function POST(request: Request) {
  try {
    const { name, price, category, description } = await request.json();

    if (!name || price == null || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newFood = {
      id: createId(),
      name,
      price: Number(price ?? 0),
      category,
      description: description ?? "",
    };

    foods.push(newFood);
    return NextResponse.json(newFood, { status: 201 });
  } catch (error) {
    console.error("Error creating food:", error);
    return NextResponse.json({ error: "Failed to create food" }, { status: 500 });
  }
}
