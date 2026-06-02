import { NextResponse } from "next/server";
import { foods } from "@/app/api/mockData";

// GET single food by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const food = foods.find((item) => item.id === id);

    if (!food) {
      return NextResponse.json({ error: "Food not found" }, { status: 404 });
    }

    return NextResponse.json(food);
  } catch (error) {
    console.error("Error fetching food:", error);
    return NextResponse.json({ error: "Failed to fetch food" }, { status: 500 });
  }
}

// PUT - Update food by ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { name, price, category, description } = await request.json();
    const foodIndex = foods.findIndex((item) => item.id === id);

    if (foodIndex === -1) {
      return NextResponse.json({ error: "Food not found" }, { status: 404 });
    }

    const updatedFood = {
      ...foods[foodIndex],
      name: name ?? foods[foodIndex].name,
      price: Number(price ?? foods[foodIndex].price),
      category: category ?? foods[foodIndex].category,
      description: description ?? foods[foodIndex].description,
    };

    foods[foodIndex] = updatedFood;
    return NextResponse.json(updatedFood);
  } catch (error) {
    console.error("Error updating food:", error);
    return NextResponse.json({ error: "Failed to update food" }, { status: 500 });
  }
}

// DELETE - Delete food by ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const foodIndex = foods.findIndex((item) => item.id === id);

    if (foodIndex === -1) {
      return NextResponse.json({ error: "Food not found" }, { status: 404 });
    }

    const deletedFood = foods.splice(foodIndex, 1)[0];
    return NextResponse.json({ message: "Food deleted successfully", data: deletedFood });
  } catch (error) {
    console.error("Error deleting food:", error);
    return NextResponse.json({ error: "Failed to delete food" }, { status: 500 });
  }
}
