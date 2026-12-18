import { timingSafeEqual } from "crypto";

import type { NextRequest } from "next/server";

export const LOCAL_ADMIN_SECRET_HEADER = "x-local-admin-secret";

export function isLocalDevelopment() {
  return process.env.NODE_ENV === "development";
}

/** Bloqueia rotas de cadastro fora do ambiente de desenvolvimento. */
export function isLocalDevRouteAllowed() {
  return isLocalDevelopment();
}

/** Apenas loopback (127.0.0.1 / ::1), não hostname LAN nem `localhost`. */
export function isLoopbackHostRequest(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  return (
    host === "127.0.0.1" ||
    host.startsWith("127.0.0.1:") ||
    host === "[::1]" ||
    host.startsWith("[::1]:")
  );
}

function safeEqualSecret(provided: string, expected: string) {
  if (!expected || !provided) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function isLocalAdminSecretValid(request: NextRequest) {
  const expected = process.env.LOCAL_ADMIN_SECRET?.trim();
  if (!expected) return false;
  const provided =
    request.headers.get(LOCAL_ADMIN_SECRET_HEADER)?.trim() ??
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim() ??
    "";
  return safeEqualSecret(provided, expected);
}

export type LocalDevAccessResult =
  | { ok: true }
  | { ok: false; status: number; message: string };

export function assertLocalDevApiAccess(request: NextRequest): LocalDevAccessResult {
  if (!isLocalDevRouteAllowed()) {
    return { ok: false, status: 404, message: "Not found" };
  }

  if (!isLoopbackHostRequest(request)) {
    return {
      ok: false,
      status: 403,
      message: "Acesso permitido apenas via 127.0.0.1",
    };
  }

  if (!process.env.LOCAL_ADMIN_SECRET?.trim()) {
    return {
      ok: false,
      status: 503,
      message: "Defina LOCAL_ADMIN_SECRET no .env.local",
    };
  }

  if (!isLocalAdminSecretValid(request)) {
    return { ok: false, status: 401, message: "Secret inválido" };
  }

  return { ok: true };
}

export function assertLocalDevServerAction() {
  if (!isLocalDevRouteAllowed()) {
    throw new Error("Cadastro local indisponível.");
  }
  if (!process.env.LOCAL_ADMIN_SECRET?.trim()) {
    throw new Error("Defina LOCAL_ADMIN_SECRET no .env.local");
  }
}