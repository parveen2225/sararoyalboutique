import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await req.json();
  return NextResponse.json({ message: "Login successful" });
}