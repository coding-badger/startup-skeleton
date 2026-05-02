"use server";

import { revalidatePath } from "next/cache";
import type { Route } from "next";
import { redirect } from "next/navigation";
import { readPublicEnv } from "@/lib/env";
import { authCallbackUrl } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

function fieldValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function redirectWithMessage(path: Route, message: string): never {
  redirect(`${path}?message=${encodeURIComponent(message)}` as Route);
}

export async function signIn(formData: FormData) {
  const email = fieldValue(formData, "email");
  const password = fieldValue(formData, "password");

  if (!email || !password) {
    redirectWithMessage("/login", "Email and password are required.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirectWithMessage("/login", error.message);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signUp(formData: FormData) {
  const email = fieldValue(formData, "email");
  const password = fieldValue(formData, "password");
  const fullName = fieldValue(formData, "full_name");

  if (!email || !password) {
    redirectWithMessage("/signup", "Email and password are required.");
  }

  const env = readPublicEnv();
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName || null,
      },
      emailRedirectTo: authCallbackUrl(env.appUrl, "/dashboard"),
    },
  });

  if (error) {
    redirectWithMessage("/signup", error.message);
  }

  redirectWithMessage("/login", "Check your email to confirm your account.");
}

export async function requestPasswordReset(formData: FormData) {
  const email = fieldValue(formData, "email");

  if (!email) {
    redirectWithMessage("/forgot-password", "Email is required.");
  }

  const env = readPublicEnv();
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: authCallbackUrl(env.appUrl, "/reset-password"),
  });

  if (error) {
    redirectWithMessage("/forgot-password", error.message);
  }

  redirectWithMessage("/login", "Check your email for a password reset link.");
}

export async function resetPassword(formData: FormData) {
  const password = fieldValue(formData, "password");

  if (!password) {
    redirectWithMessage("/reset-password", "Password is required.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    redirectWithMessage("/reset-password", error.message);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/login");
}
