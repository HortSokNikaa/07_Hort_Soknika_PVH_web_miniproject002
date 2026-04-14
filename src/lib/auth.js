
export const authOptions = {
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.token = user.token; 
      return token;
    },
    async session({ session, token }) {
      session.user.token = token.token; 
      return session;
    },
  },
};