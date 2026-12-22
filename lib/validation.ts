export interface FormState {
  errors: Record<string, string>;
  message?: string;
}

export const initialFormState: FormState = {
  errors: {},
};

interface SignupData {
  phoneNumber: string;
  firstName: string;
  lastName: string;
  dob: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  ssnLast4: string;
  email: string;
  password: string;
  requestedAmount: number;
}

interface LoginData {
  phoneNumber: string;
  password: string;
}

type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> };

function formValue(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function normalizePhone(value: string): string | null {
  const phone = value.trim().replace(/[\s()+.-]/g, "");
  return /^\d{10,15}$/.test(phone) ? phone : null;
}

function checkTextLength(
  errors: Record<string, string>,
  field: string,
  value: string,
  label: string,
  maxLength: number,
): void {
  if (!value) {
    errors[field] = `${label} is required.`;
  } else if (value.length > maxLength) {
    errors[field] = `${label} must be ${maxLength} characters or fewer.`;
  }
}

function isValidDob(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  const today = new Date().toISOString().slice(0, 10);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value &&
    value <= today
  );
}

export function validateSignup(
  formData: FormData,
): ValidationResult<SignupData> {
  const errors: Record<string, string> = {};
  const phoneNumber = normalizePhone(formValue(formData, "phone_number"));
  const firstName = formValue(formData, "first_name").trim();
  const lastName = formValue(formData, "last_name").trim();
  const dob = formValue(formData, "dob").trim();
  const addressLine1 = formValue(formData, "address_line1").trim();
  const city = formValue(formData, "city").trim();
  const state = formValue(formData, "state").trim().toUpperCase();
  const postalCode = formValue(formData, "postal_code").trim();
  const ssn = formValue(formData, "ssn")
    .trim()
    .replace(/[\s-]/g, "");
  const email = formValue(formData, "email").trim().toLowerCase();
  const password = formValue(formData, "password");
  const amount = formValue(formData, "requested_amount").trim();

  if (!formValue(formData, "phone_number").trim()) {
    errors.phone_number = "Phone number is required.";
  } else if (!phoneNumber) {
    errors.phone_number = "Enter a valid phone number with 10 to 15 digits.";
  }

  checkTextLength(errors, "first_name", firstName, "First name", 80);
  checkTextLength(errors, "last_name", lastName, "Last name", 80);

  if (!dob) {
    errors.dob = "Date of birth is required.";
  } else if (!isValidDob(dob)) {
    errors.dob = "Enter a valid date of birth that is not in the future.";
  }

  checkTextLength(errors, "address_line1", addressLine1, "Street address", 160);
  checkTextLength(errors, "city", city, "City", 100);

  if (!state) {
    errors.state = "State is required.";
  } else if (!/^[A-Z]{2}$/.test(state)) {
    errors.state = "Enter a valid two-letter state abbreviation.";
  }

  if (!postalCode) {
    errors.postal_code = "ZIP code is required.";
  } else if (!/^\d{5}(?:-\d{4})?$/.test(postalCode)) {
    errors.postal_code = "Enter a valid ZIP code (12345 or 12345-6789).";
  }

  if (!formValue(formData, "ssn").trim()) {
    errors.ssn = "Social Security number is required.";
  } else if (!/^\d{9}$/.test(ssn)) {
    errors.ssn = "Enter a valid 9-digit Social Security number.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8 || password.length > 128) {
    errors.password = "Password must be between 8 and 128 characters.";
  }

  const amountMatch = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(amount);
  let requestedAmount = 0;

  if (!amount) {
    errors.requested_amount = "Loan amount is required.";
  } else if (!amountMatch) {
    errors.requested_amount =
      "Enter a valid loan amount with no more than two decimal places.";
  } else {
    requestedAmount =
      Number(amountMatch[1]) * 100 +
      Number((amountMatch[2] ?? "").padEnd(2, "0"));

    if (requestedAmount <= 0) {
      errors.requested_amount = "Loan amount must be greater than zero.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      phoneNumber: phoneNumber ?? "",
      firstName,
      lastName,
      dob,
      addressLine1,
      city,
      state,
      postalCode,
      ssnLast4: ssn.slice(-4),
      email,
      password,
      requestedAmount,
    },
  };
}

export function validateLogin(formData: FormData): ValidationResult<LoginData> {
  const errors: Record<string, string> = {};
  const rawPhone = formValue(formData, "phone_number");
  const phoneNumber = normalizePhone(rawPhone);
  const password = formValue(formData, "password");

  if (!rawPhone.trim()) {
    errors.phone_number = "Phone number is required.";
  } else if (!phoneNumber) {
    errors.phone_number = "Enter the phone number used to create your account.";
  }

  if (!password || password.length > 128) {
    errors.password = "Enter your password.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: { phoneNumber: phoneNumber ?? "", password },
  };
}
