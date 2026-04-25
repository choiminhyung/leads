import { db } from "@/db";
import { leads } from "@/db/schema";
import { gte } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");
  if (!process.env.API_KEY || apiKey !== process.env.API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const daysParam = searchParams.get("days") ?? "7";
  const days = parseInt(daysParam, 10);

  if (isNaN(days) || days < 1 || days > 365) {
    return NextResponse.json(
      { error: "Invalid 'days' parameter. Must be an integer between 1 and 365." },
      { status: 400 }
    );
  }

  const from = new Date();
  from.setDate(from.getDate() - days);

  const result = await db.query.leads.findMany({
    where: gte(leads.createdAt, from),
    orderBy: (leads, { desc }) => [desc(leads.createdAt)],
    with: {
      memos: {
        orderBy: (memos, { desc }) => [desc(memos.createdAt)],
      },
    },
  });

  return NextResponse.json({
    leads: result,
    count: result.length,
    period: { days, from: from.toISOString() },
  });
}
