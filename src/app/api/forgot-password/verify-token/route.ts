import { NextResponse } from "next/server";

export const POST = async (request: Request) => {
  return new NextResponse("Database functionality is not available. Please contact support.", { status: 503 });
};
