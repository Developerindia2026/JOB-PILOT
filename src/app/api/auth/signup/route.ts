/* POST /api/auth/signup — placeholder until the registration backend is built.
   Returns 501 so the route exists (and type-checks) without pretending to work. */
export async function POST() {
  return Response.json({ error: "Sign-up is not available yet." }, { status: 501 });
}
