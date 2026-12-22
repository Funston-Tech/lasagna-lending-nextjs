"use server";

import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { getSession } from "@/lib/session";
import { type FormState, validateLogin } from "@/lib/validation";

interface LoginRow {
  id: number;
  password_hash: string;
}

export async function loginAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateLogin(formData);

  if (!result.success) {
    return {
      errors: result.errors,
      message: "Please correct the highlighted fields.",
    };
  }

  const user = getDb()
    .prepare("SELECT id, password_hash FROM users WHERE phone_number = ?")
    .get(result.data.phoneNumber) as LoginRow | undefined;

  const passwordMatches = user
    ? await verifyPassword(result.data.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    return {
      errors: {},
      message: "Phone number or password is incorrect.",
    };
  }

  const session = await getSession();
  session.userId = user.id;
  await session.save();
  redirect("/dashboard");
}
