import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");

  // This endpoint is intentionally limited to password recovery.
  if (!tokenHash || type !== "recovery") {
    return NextResponse.redirect(
      new URL("/esqueci-senha?erro=link-invalido", requestUrl.origin),
    );
  }

  const supabase = await createClient();

  if (!supabase) {
    return NextResponse.redirect(
      new URL("/esqueci-senha?erro=configuracao", requestUrl.origin),
    );
  }

  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: "recovery",
  });

  if (error) {
    return NextResponse.redirect(
      new URL("/esqueci-senha?erro=link-expirado", requestUrl.origin),
    );
  }

  return NextResponse.redirect(new URL("/reset-password", requestUrl.origin));
}
