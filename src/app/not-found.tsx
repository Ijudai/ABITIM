import type { Metadata } from "next";
import { NotFoundState } from "@/components/layout/NotFoundState";

export const metadata: Metadata = {
  title: "Page not found",
  // Next.js adds its own `noindex` to 404 responses; this route-level
  // `noindex, nofollow` states the same intent explicitly and also overrides
  // the site-wide `index, follow` default. The empty image list stops the
  // no-origin fallback URL from appearing on an error page.
  robots: { index: false, follow: false },
  openGraph: { images: [] },
};

export default function NotFound() {
  return <NotFoundState />;
}
