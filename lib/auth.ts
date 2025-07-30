import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";
import { supabase } from "./supabase";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

export interface JwtPayload {
  sub: string;
  username: string;
  iat?: number;
  exp?: number;
}

export interface Admin {
  id: string;
  username: string;
  password: string;
  created_at: string;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

// Compare password
export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Generate JWT token
export function generateToken(
  admin: Omit<Admin, "password" | "created_at">
): string {
  const payload: JwtPayload = {
    sub: admin.id,
    username: admin.username,
  };

  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
}

// Verify JWT token and return admin ID
export function verifyToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded.sub;
  } catch {
    return null;
  }
}

// Validate admin by ID (similar to your NestJS validateAdmin method)
export async function validateAdmin(adminId: string): Promise<Admin | null> {
  try {
    const { data, error } = await supabase
      .from("admins")
      .select("*")
      .eq("id", adminId)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

// Register admin
export async function registerAdmin(
  username: string,
  password: string
): Promise<Admin | null> {
  try {
    const hashedPassword = await hashPassword(password);

    const { data, error } = await supabase
      .from("admins")
      .insert([{ username, password: hashedPassword }])
      .select()
      .single();

    if (error) {
      throw new Error(`Registration failed: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error("Registration error:", error);
    return null;
  }
}

// Login admin
export async function loginAdmin(
  username: string,
  password: string
): Promise<{ access_token: string } | null> {
  try {
    const { data: admin, error } = await supabase
      .from("admins")
      .select("*")
      .eq("username", username)
      .single();

    if (error || !admin) {
      throw new Error("Invalid credentials");
    }

    const isMatch = await comparePassword(password, admin.password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    const access_token = generateToken({
      id: admin.id,
      username: admin.username,
    });

    return { access_token };
  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
}
