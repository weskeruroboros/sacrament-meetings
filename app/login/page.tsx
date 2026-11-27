import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";

async function SessionRedirect() {
  const session = await auth();
  if (session?.user) {
    redirect("/meetings/new");
  }
  return null;
}

function LoginForm() {
  async function loginAction(formData: FormData) {
    "use server";
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/meetings/new",
    });
  }

  return (
    <form action={loginAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700"
      >
        Sign In
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md p-8">
      <Suspense fallback={null}>
        <SessionRedirect />
      </Suspense>
      <h1 className="text-2xl font-bold mb-4">Bishopric Sign In</h1>
      <LoginForm />
    </main>
  );
}
