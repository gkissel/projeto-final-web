import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AuthBindings } from "../../lib/auth/index";

export function assertAdmin(c: Context<{ Variables: AuthBindings }>) {
  const session = c.get("session");
  const user = c.get("user");

  if (!session || !user) {
    throw new HTTPException(401, {
      message: "Você precisa estar autenticado para acessar este recurso.",
    });
  }

  if (user.role !== "admin") {
    throw new HTTPException(403, {
      message: "Você não tem permissão para executar esta ação.",
    });
  }
}
