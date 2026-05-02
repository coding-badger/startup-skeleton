import { type NextRequest, NextResponse } from "next/server";
import { checkoutProducts, createCheckoutForUser } from "@/lib/billing/polar";
import { readServerEnv } from "@/lib/env";
import { requireUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const user = await requireUser();
  const env = readServerEnv();
  const products = checkoutProducts(request.nextUrl.searchParams, env);

  if (products.length === 0) {
    return NextResponse.json(
      {
        error:
          "No Polar product configured. Add POLAR_DEFAULT_PRODUCT_ID or pass ?products=product_id.",
      },
      { status: 400 },
    );
  }

  const checkout = await createCheckoutForUser(user, products);

  return NextResponse.redirect(checkout.url);
}
