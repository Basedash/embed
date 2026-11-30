import { createEmbedToken } from "@basedash/embed/server";

export async function GET() {
  const secret = process.env.BASEDASH_EMBED_JWT_SECRET;
  const orgId = process.env.BASEDASH_ORG_ID;

  if (secret === undefined || orgId === undefined) {
    return new Response("Basedash embed environment variables are missing", {
      status: 500,
    });
  }

  // Replace this example identity with the user from your authenticated session.
  // Sign only an email the user has verified: a token for an existing member's
  // email, including an admin's, signs in as that member.
  const token = await createEmbedToken({
    secret,
    orgId,
    user: {
      email: "customer@example.com",
      firstName: "Example",
      lastName: "Customer",
      // Chat needs at least MEMBER. Sign "VIEWER" for users who only view dashboards.
      role: "MEMBER",
    },
  });

  return new Response(token, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain",
    },
  });
}
