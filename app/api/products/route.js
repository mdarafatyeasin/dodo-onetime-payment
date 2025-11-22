// app/api/products/route.js
import { NextResponse } from "next/server";
import { dodopayments } from "../../shared/lib/dodo-payments";

export const GET = async () => {
  try {
    const products = await dodopayments.products.list();
    return NextResponse.json(products.items);
  } catch (err) {
    console.error("Dodo API error:", err);
    return NextResponse.json({ error: "Unauthorized or failed request" }, { status: 401 });
  }
};
