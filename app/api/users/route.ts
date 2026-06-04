import { NextResponse } from "next/server";
import { hashPassword, sanitizeUser } from "@/lib/auth";
import { createId, users } from "@/app/api/mockData";

// GET all users
export async function GET() {
  return NextResponse.json(users.map(sanitizeUser));
}

// POST - Create new user
export async function POST(request: Request) {
  try {
    const { name, email, password, phone, address } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).toLowerCase();
    const existing = users.find((item) => item.email.toLowerCase() === normalizedEmail);

    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const newUser = {
      id: createId(),
      name,
      email: normalizedEmail,
      password: hashPassword(password),
      phone: phone ?? "",
      address: address ?? "",
    };

    users.push(newUser);
    return NextResponse.json(sanitizeUser(newUser), { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
