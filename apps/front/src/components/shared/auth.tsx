import { Route } from "next";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { isUserAuthenticated } from "../../auth";

export async function Auth<T extends Parameters<typeof redirect>[0] | string>({
  children,
  allow,
  redirectTo,
}: {
  children?: ReactNode | Array<ReactNode>;
  redirectTo: Route<T>;
  allow: "Authenticated-Only" | "Unauthenticated-Only" | "Both";
}) {
  if (allow === "Both") {
    return children;
  }

  const isAuthenticated = await isUserAuthenticated();

  // biome-ignore lint/security/noSecrets: Auth Validation
  if (allow === "Authenticated-Only") {
    if (!isAuthenticated) {
      redirect(redirectTo);
    }
  }

  if (allow === "Unauthenticated-Only") {
    if (isAuthenticated) {
      redirect(redirectTo);
    }
  }

  return children;
}
