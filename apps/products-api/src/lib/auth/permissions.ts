import { createAccessControl } from "better-auth/plugins/access";
import {
  adminAc,
  defaultStatements,
  userAc,
} from "better-auth/plugins/admin/access";

const statements = {
  ...defaultStatements,
  products: ["create", "update", "delete", "get", "list"],
} as const;

export const ac = createAccessControl(statements);

export const admin = ac.newRole({
  products: [...statements.products],
  ...adminAc.statements,
});

export const user = ac.newRole({
  products: ["get", "list"],
  ...userAc.statements,
});
