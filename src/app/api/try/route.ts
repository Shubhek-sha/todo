import { NextRequest, NextResponse } from "next/server";
import "@/lib/db";

export async function GET() {
  try {
    return NextResponse.json(
      { message: "Database connection success" },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: "Database error", details: err.message },
      { status: 500 }
    );
  }
}
