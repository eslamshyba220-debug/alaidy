import { NextResponse, type NextRequest } from "next/server"

const localeCookie = { path: "/", maxAge: 31_536_000, sameSite: "lax" as const }
const rewrittenHeader = "x-site-locale-rewritten"

export function middleware(request: NextRequest) {
  if (request.headers.get(rewrittenHeader) === "1") return NextResponse.next()
  const url = request.nextUrl.clone()
  const [, segment, ...rest] = url.pathname.split("/")

  if (segment === "en" || segment === "ar") {
    request.cookies.set("site-language", segment)
    url.pathname = rest.length ? `/${rest.join("/")}` : "/"
    const headers = new Headers(request.headers)
    headers.set(rewrittenHeader, "1")
    const response = NextResponse.rewrite(url, { request: { headers } })
    response.cookies.set("site-language", segment, localeCookie)
    return response
  }

  const locale = request.cookies.get("site-language")?.value
  if (locale === "en" || locale === "ar") {
    url.pathname = `/${locale}${url.pathname === "/" ? "" : url.pathname}`
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
}
