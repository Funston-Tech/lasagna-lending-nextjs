"use server";

import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { getSession } from "@/lib/session";
import {
  type FormState,
  validateSignup,
} from "@/lib/validation";

export async function signupAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateSignup(formData);

  if (!result.success) {
    return {
      errors: result.errors,
      message: "Please correct the highlighted fields.",
    };
  }

  const { data } = result;
  const passwordHash = await hashPassword(data.password);
  let userId: number;

  try {
    const db = getDb();
    userId = db.transaction(() => {
      const userResult = db
        .prepare(
          `INSERT INTO users (
            email, password_hash, phone_number, first_name, last_name, dob,
            address_line1, city, state, postal_code, ssn_last4
          ) VALUES (
            @email, @passwordHash, @phoneNumber, @firstName, @lastName, @dob,
            @addressLine1, @city, @state, @postalCode, @ssnLast4
          )`,
        )
        .run({
          email: data.email,
          passwordHash,
          phoneNumber: data.phoneNumber,
          firstName: data.firstName,
          lastName: data.lastName,
          dob: data.dob,
          addressLine1: data.addressLine1,
          city: data.city,
          state: data.state,
          postalCode: data.postalCode,
          ssnLast4: data.ssnLast4,
        });

      const newUserId = Number(userResult.lastInsertRowid);

      db.prepare(
        `INSERT INTO applications (user_id, requested_amount, status)
         VALUES (?, ?, 'pending')`,
      ).run(newUserId, data.requestedAmount);

      return newUserId;
    })();
  } catch (error) {
    const databaseMessage = error instanceof Error ? error.message : "";

    if (databaseMessage.includes("UNIQUE constraint failed: users.email")) {
      return {
        errors: { email: "An account with this email already exists." },
        message: "Please correct the highlighted field.",
      };
    }

    if (
      databaseMessage.includes("UNIQUE constraint failed: users.phone_number")
    ) {
      return {
        errors: {
          phone_number: "An account with this phone number already exists.",
        },
        message: "Please correct the highlighted field.",
      };
    }

    return {
      errors: {},
      message: "We could not create your account. Please try again.",
    };
  }

  const session = await getSession();
  session.userId = userId;
  await session.save();
  redirect("/dashboard");
}
