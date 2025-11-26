// src/app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // TODO: wire this up to Supabase / email provider later
    console.log("Contact form submitted:", { name, email, message });

    return NextResponse.json({ ok: true, message: "Message received" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: "Failed to submit" }, { status: 500 });
  }
}
