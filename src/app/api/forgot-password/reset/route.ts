import { NextResponse } from "next/server";

export async function POST(request: Request) {
	return new NextResponse("Database functionality is not available. Please contact support.", { status: 503 });
}
