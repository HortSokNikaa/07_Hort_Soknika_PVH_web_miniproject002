import NextAuth from "next-auth";
import { loginService } from "../service/auth.service";
import Credential from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credential({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const response = await loginService(credentials);

        console.log("Login Service Response:", response);
        if (response && response.payload?.token) {
          return {
            id: credentials.email,
            email: credentials.email,
            accessToken: response.payload.token,
          };
        }
        return null;
      },
    }),
  ],
  secret: process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
          token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.token = token.accessToken;
    return session;
  
    },
  },
});
