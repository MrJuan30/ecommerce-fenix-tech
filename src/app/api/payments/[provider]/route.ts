import { NextResponse } from "next/server";
import { isPaymentProviderId } from "@/lib/payments";

/**
 * Payment checkout seam — architecture for future online payments.
 * Today the checkout hands off to WhatsApp, so every known provider
 * answers 501 until its adapter is activated (see lib/payments/*).
 */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ provider: string }> },
) {
  const { provider } = await params;

  if (!isPaymentProviderId(provider)) {
    return NextResponse.json(
      { error: "Pasarela desconocida", provider },
      { status: 404 },
    );
  }

  return NextResponse.json(
    { error: "Pasarela no configurada", provider },
    { status: 501 },
  );
}
