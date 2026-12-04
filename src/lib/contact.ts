/* Contact form rules — shared by the form (instant feedback) and the API (source of truth) */

export type ContactInput = { name: string; email: string; phone: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const MESSAGE_MAX = 500;

export function validateContact({ name, email, phone, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const digits = phone.replace(/[\s\-()+]/g, "");

  if (name.trim().length < 2) errors.name = "Please enter your name.";
  else if (name.trim().length > 80) errors.name = "Name is too long.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = "Please enter a valid email address.";

  // Optional, but must look like a phone number when given (10–13 digits, e.g. +91 98765 43210)
  if (phone.trim() && !/^\d{10,13}$/.test(digits)) errors.phone = "Please enter a valid phone number.";

  if (message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  else if (message.length > MESSAGE_MAX) errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}
