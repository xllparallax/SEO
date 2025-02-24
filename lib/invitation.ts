import { authClient } from "./auth-client";

export async function sendInvitation(email: string) {
  const { data, error } = await authClient.signIn.magicLink({
    email,
    callbackURL: "/",
  });

  return { data, error };
}

export async function verifyInvitation(token: string) {
  const { data, error } = await authClient.magicLink.verify({
    query: {
      token,
    },
  });

  return { data, error };
}
