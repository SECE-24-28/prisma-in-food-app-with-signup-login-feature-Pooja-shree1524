import { NextResponse } from "next/server";
import { createId, users } from "@/app/api/mockData";

// GET all users
export async function GET() {
  return NextResponse.json(users);
}

// POST - Create new user
export async function POST(request: Request) {
  try {
    const { name, email, phone, address } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newUser = {
      id: createId(),
      name,
      email,
      phone: phone ?? "",
      address: address ?? "",
    };

    users.push(newUser);
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
