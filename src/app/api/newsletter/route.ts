import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Subscriber from "@/models/Subscriber";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { error: "Database connection unavailable. Set MONGODB_URI first." },
        { status: 503 }
      );
    }

    const existing = await Subscriber.findOne({ email: rawEmail }).lean().exec();
    if (existing) {
      return NextResponse.json(
        {
          message: "You're already on The NotCode Daily list!",
          email: rawEmail,
        },
        { status: 200 }
      );
    }

    await Subscriber.create({
      email: rawEmail,
      subscribedAt: new Date(),
    });

    return NextResponse.json(
      {
        message: "Welcome to The NotCode Daily! Watch your inbox this Sunday.",
        email: rawEmail,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/newsletter]", error);
    return NextResponse.json(
      { error: "Unable to complete subscription right now." },
      { status: 500 }
    );
  }
}
