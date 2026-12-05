/* Contact form rules (the API route re-checks them on the server) */
type ContactInput = { name: string; email: string; phone: string; message: string };
type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const MESSAGE_MAX = 500;

function validateContact({ name, email, phone, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const digits = phone.replace(/[\s\-()+]/g, "");

  if (name.trim().length < 2) errors.name = "Please enter your name.";
  else if (name.trim().length > 80) errors.name = "Name is too long.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
    errors.email = "Please enter a valid email address.";

  // Optional, but must look like a phone number when given (10–13 digits)
  if (phone.trim() && !/^\d{10,13}$/.test(digits)) errors.phone = "Please enter a valid phone number.";

  if (message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  else if (message.length > MESSAGE_MAX)
    errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}

/* POST /api/contact — validates a contact-form message.
   Returns 200 { ok: true } or 400 { errors } with per-field messages. */
export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const input: ContactInput = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim(),
    phone: String(body.phone ?? "").trim(),
    message: String(body.message ?? "").trim(),
  };

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 400 });
  }

  // TODO: deliver the message — save it to the database and/or email it to the team.
  // `input` is validated and trimmed at this point.

  return Response.json({ ok: true });
}
