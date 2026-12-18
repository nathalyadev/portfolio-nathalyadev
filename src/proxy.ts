import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  isLocalDevRouteAllowed,
  isLoopbackHostRequest,
} from "@/lib/local-dev";

export function proxy(request: NextRequest) {
  if (!isLocalDevRouteAllowed()) {
    return new NextResponse(null, { status: 404 });
  }

  if (!isLoopbackHostRequest(request)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/local/:path*", "/api/local/:path*"],
};
