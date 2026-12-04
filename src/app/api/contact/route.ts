import { validateContact, type ContactInput } from "@/lib/contact";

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
