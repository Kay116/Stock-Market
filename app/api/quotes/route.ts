import { NextRequest, NextResponse } from "next/server";
import { getQuotes } from "@/lib/finnhub";

export async function GET(request: NextRequest) {
  const symbolsParam = request.nextUrl.searchParams.get("symbols");
  if (!symbolsParam) {
    return NextResponse.json({ error: "Missing required 'symbols' query param" }, { status: 400 });
  }

  const symbols = Array.from(
    new Set(
      symbolsParam
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean)
    )
  );

  if (symbols.length === 0) {
    return NextResponse.json({ error: "No valid symbols provided" }, { status: 400 });
  }

  if (!process.env.FINNHUB_API_KEY) {
    return NextResponse.json(
      { error: "FINNHUB_API_KEY is not set. Add it to .env.local and restart the dev server." },
      { status: 500 }
    );
  }

  try {
    const quotes = await getQuotes(symbols);
    return NextResponse.json({ quotes });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch quotes";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
