"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { postSignInEmail } from "@/gen/auth/requests/postSignInEmail";
import { postSignOut } from "@/gen/auth/requests/postSignOut";
import { postSignUpEmail } from "@/gen/auth/requests/postSignUpEmail";
import { PostSignInEmailMutationRequest } from "@/gen/auth/types/PostSignInEmail";
import { PostSignUpEmailMutationRequest } from "@/gen/auth/types/PostSignUpEmail";

export async function signInAction(data: PostSignInEmailMutationRequest) {
  const [error, response] = await postSignInEmail(data);

  if (error) {
    return { error };
  }

  if (response?.token) {
    const cookieStore = await cookies();
    cookieStore.set("session.token", response.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  }

  redirect("/");
}

export async function signUpAction(data: PostSignUpEmailMutationRequest) {
  const [error, response] = await postSignUpEmail(data);

  console.log(error, response);

  if (error) {
    return { error };
  }

  if (response?.token) {
    const cookieStore = await cookies();
    cookieStore.set("session.token", response.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  }

  redirect("/");
}

export async function signOutAction() {
  await postSignOut();
  const cookieStore = await cookies();
  cookieStore.delete("session.token");
  redirect("/auth/login");
}
