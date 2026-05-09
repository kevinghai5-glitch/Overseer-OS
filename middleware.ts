export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/overseer/:path*",
    "/missions/:path*",
    "/habits/:path*",
    "/fitness/:path*",
    "/money/:path*",
    "/business/:path*",
    "/analytics/:path*",
    "/settings/:path*",
    "/billing/:path*",
  ],
};
