import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        const email = credentials.email;
        const password = credentials.password;

        if (
          email === "admin@ptit.edu.vn" &&
          password === "admin123"
        ) {
          return {
            id: "admin-1",
            name: "Administrator",
            email: "admin@ptit.edu.vn",
            role: "ADMIN",
          };
        }

        if (
          email === "user@ptit.edu.vn" &&
          password === "user123"
        ) {
          return {
            id: "user-1",
            name: "PTIT User",
            email: "user@ptit.edu.vn",
            role: "USER",
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
    if (session.user) {
        session.user.id = token.sub ?? "";

        if (token.role === "ADMIN" || token.role === "USER") {
            session.user.role = token.role;
        } else {
            session.user.role = "USER";
        }
        }
      return session;
    },
  },
});