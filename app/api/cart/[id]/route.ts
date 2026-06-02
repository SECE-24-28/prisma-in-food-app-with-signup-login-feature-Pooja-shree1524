import { NextResponse } from "next/server";
import { cartItems } from "@/app/api/mockData";

// GET single cart item by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = cartItems.find((entry) => entry.id === id);

    if (!item) {
      return NextResponse.json({ error: "Cart item not found" }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error("Error fetching cart item:", error);
    return NextResponse.json({ error: "Failed to fetch cart item" }, { status: 500 });
  }
}

// PUT - Update cart item quantity by ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { quantity } = await request.json();
    const index = cartItems.findIndex((entry) => entry.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Cart item not found" }, { status: 404 });
    }

    cartItems[index] = {
      ...cartItems[index],
      quantity: Number(quantity ?? cartItems[index].quantity),
    };

    return NextResponse.json(cartItems[index]);
  } catch (error) {
    console.error("Error updating cart item:", error);
    return NextResponse.json({ error: "Failed to update cart item" }, { status: 500 });
  }
}

// DELETE - Remove item from cart by ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const index = cartItems.findIndex((entry) => entry.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Cart item not found" }, { status: 404 });
    }

    const deletedItem = cartItems.splice(index, 1)[0];
    return NextResponse.json({ message: "Cart item removed successfully", data: deletedItem });
  } catch (error) {
    console.error("Error removing from cart:", error);
    return NextResponse.json({ error: "Failed to remove from cart" }, { status: 500 });
  }
}
