import { env } from "@repo/env";
import type { MiddlewareHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import { getGetSession } from "../../gen/auth/requests/getGetSession.js";
import type { AppBindings } from "../../types/bindings.js";

const AUTH_BASE_URL = new URL("api/auth/", env.PRODUCTS_API_URL).toString();

export const authenticate: MiddlewareHandler<AppBindings> = async (c, next) => {
  const authorization = c.req.header("authorization");

  if (!authorization) {
    throw new HTTPException(401, {
      message: "Cabeçalho Authorization ausente.",
    });
  }

  const token = authorization.replace(/^Bearer\s+/i, "").trim();

  if (!token) {
    throw new HTTPException(401, {
      message: "Token inválido.",
    });
  }

  const [error, session] = await getGetSession({
    baseUrl: AUTH_BASE_URL,
    accessToken: token,
  });

  if (error || !session) {
    const status = (error as { statusCode?: number })?.statusCode ?? 401;
    throw new HTTPException(status as 400 | 401 | 403, {
      message:
        (error as { message?: string })?.message ??
        "Não foi possível validar suas credenciais.",
    });
  }

  c.set("user", session.user);
  c.set("session", session.session);
  c.set("accessToken", token);
  // biome-ignore lint/security/noSecrets: storing header name for later forwarding
  c.set("authorizationHeader", authorization);

  await next();
};
