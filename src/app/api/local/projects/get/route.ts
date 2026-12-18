import { NextResponse, type NextRequest } from "next/server";

import { assertLocalDevApiAccess } from "@/lib/local-dev";
import { buildLocalProjectsCatalog } from "@/lib/local-admin/catalog";
import { getLocalProjects } from "@/lib/projects-local-store";

export async function GET(request: NextRequest) {
  const access = assertLocalDevApiAccess(request);
  if (!access.ok) {
    return NextResponse.json(
      { error: access.message },
      { status: access.status },
    );
  }

  const [local, catalog] = await Promise.all([
    getLocalProjects(),
    buildLocalProjectsCatalog(),
  ]);

  return NextResponse.json({ local, catalog });
}