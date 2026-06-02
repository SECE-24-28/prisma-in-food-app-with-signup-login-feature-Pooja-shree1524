import { NextResponse } from "next/server";
import { orders } from "@/app/api/mockData";

// GET single order by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = orders.find((entry) => entry.id === id);

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 });
  }
}

// PUT - Update order by ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { total_price, status } = await request.json();
    const index = orders.findIndex((entry) => entry.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    orders[index] = {
      ...orders[index],
      total_price: total_price != null ? Number(total_price) : orders[index].total_price,
      status: status ?? orders[index].status,
    };

    return NextResponse.json(orders[index]);
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}

// DELETE - Delete order by ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const index = orders.findIndex((entry) => entry.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const deletedOrder = orders.splice(index, 1)[0];
    return NextResponse.json({ message: "Order deleted successfully", data: deletedOrder });
  } catch (error) {
    console.error("Error deleting order:", error);
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
