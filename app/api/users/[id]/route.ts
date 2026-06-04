import { NextResponse } from "next/server";
import { hashPassword, sanitizeUser } from "@/lib/auth";
import { users } from "@/app/api/mockData";

// GET single user by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = users.find((item) => item.id === id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(sanitizeUser(user));
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// PUT - Update user by ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { name, email, password, phone, address } = await request.json();
    const index = users.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    users[index] = {
      ...users[index],
      name: name ?? users[index].name,
      email: email ?? users[index].email,
      password: password ? hashPassword(password) : users[index].password,
      phone: phone ?? users[index].phone,
      address: address ?? users[index].address,
    };

    return NextResponse.json(sanitizeUser(users[index]));
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// DELETE - Delete user by ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const index = users.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const deletedUser = users.splice(index, 1)[0];
    return NextResponse.json({
      message: "User deleted successfully",
      data: sanitizeUser(deletedUser),
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
