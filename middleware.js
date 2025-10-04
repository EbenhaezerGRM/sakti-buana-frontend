export { auth as middleware } from "@/auth";

// Middleware ini akan melindungi semua halaman yang diawali dengan /admin
export const config = {
  matcher: ['/admin/:path*'],
};