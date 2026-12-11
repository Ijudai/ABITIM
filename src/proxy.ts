import { NextResponse, type NextRequest } from "next/server";
import { getProductBySlug } from "@/data/catalogue";

/**
 * Resolves a product address before rendering. Under Cache Components the
 * streamed shell commits a 200 before the page can call `notFound()`, so an
 * unknown piece is rewritten to Next's not-found route, which returns a real
 * 404 with the branded root not-found UI. The check uses the same catalogue
 * data as the page; it never invents a slug.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice("/furniture/".length);

  if (!getProductBySlug(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/furniture/:slug",
};
