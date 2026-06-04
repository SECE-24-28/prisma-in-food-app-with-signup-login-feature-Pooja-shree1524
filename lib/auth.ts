import { createHash } from "crypto";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
};

export function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

export function sanitizeUser<T extends { password?: string }>(user: T): Omit<T, "password"> {
  const { password: _password, ...publicUser } = user;
  return publicUser;
}
