import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin as adminPlugin, bearer, openAPI } from "better-auth/plugins";
import { db } from "../db/index.js";
import { schema } from "../db/schemas/auth-schema";
import { ac, admin, user } from "./permissions";
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: schema,
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    autoSignIn: true,
  },

  plugins: [
    bearer(),
    openAPI(),
    adminPlugin({
      ac,
      roles: {
        admin,
        user,
      },
    }),
  ],
});

export type AuthBindings = {
  user: typeof auth.$Infer.Session.user | null;
  session: typeof auth.$Infer.Session.session | null;
};
