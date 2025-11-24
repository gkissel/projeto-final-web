"use server";
import { cookies } from "next/headers";

export async function getToken(): Promise<string | undefined> {
  const cookieStore = await cookies();

  const token = cookieStore.get("session.token")?.value;

  return token;
}

export async function isUserAuthenticated(): Promise<boolean> {
  const token = await getToken();

  return !!token;
}
