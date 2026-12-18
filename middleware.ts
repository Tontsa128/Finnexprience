import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

function isValidSupabaseUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return (parsed.protocol === "https:" || parsed.protocol === "http:") && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function localeFromPathname(pathname: string): "es" | "en" | "fi" {
  if (pathname === "/fi" || pathname.startsWith("/fi/")) return "fi";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  return "es";
}

export async function middleware(request: NextRequest) {
  // Spanish is the default locale at the root; /fi and /en are prefixed.
  // The root layout reads x-locale to set <html lang> and localized metadata.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", localeFromPathname(request.nextUrl.pathname));
  let response = NextResponse.next({ request: { headers: requestHeaders } });

  if (!request.nextUrl.pathname.startsWith("/admin")) return response;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!isValidSupabaseUrl(url) || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(items) {
        items.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request: { headers: requestHeaders } });
        items.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      }
    }
  });

  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"]
};
