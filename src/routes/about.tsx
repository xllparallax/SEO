import { createFileRoute } from "@tanstack/react-router";
import { authClient } from "../../lib/auth-client";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <div className="p-2">
      <button
        onClick={async () => {
          // await authClient.signUp.email({
          //   name: "jhinlmlz",
          //   email: "jhinlmlz@gmail.com",
          //   password: "password",
          //   callbackURL: "/",
          // });
        }}
      >
        sign up
      </button>
      <button
        onClick={async () => {
          await authClient.signIn.email({
            email: "jhinlmlz@gmail.com",
            password: "password",
            callbackURL: "/",
          });
        }}
      >
        sign in
      </button>
    </div>
  );
}
