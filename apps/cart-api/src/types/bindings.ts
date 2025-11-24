import { type GetSession200 } from "../gen/auth/types/GetGetSession.ts";

export type CartContextVariables = {
  user: GetSession200["user"] | null;
  session: GetSession200["session"] | null;
  accessToken: string | null;
  authorizationHeader: string | null;
};

export type AppBindings = {
  Variables: CartContextVariables;
};
