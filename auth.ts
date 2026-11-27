import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Bishopric Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = typeof credentials?.email === "string" ? credentials.email.trim().toLowerCase() : "";
        const password = typeof credentials?.password === "string" ? credentials.password : "";

        // Replace this demo check with your actual user/bishopric verification logic
        if (email === "bishopric@example.com" && password === "ChangeMe123!") {
          return { id: "bishopric-1", name: "Bishopric Leader", email };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
});
