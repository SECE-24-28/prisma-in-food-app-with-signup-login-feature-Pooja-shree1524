import { NextResponse } from "next/server";
import { createId, orders } from "@/app/api/mockData";

// GET all orders
export async function GET() {
  return NextResponse.json(orders);
}

// POST - Create new order
export async function POST(request: Request) {
  try {
    const { user_id, total_price, status } = await request.json();

    if (!user_id || total_price == null) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newOrder = {
      id: createId(),
      user_id,
      total_price: Number(total_price),
      status: status ?? "pending",
      created_at: new Date().toISOString(),
    };

    orders.push(newOrder);
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
