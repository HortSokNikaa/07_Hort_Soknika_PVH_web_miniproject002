"use server";
import { signIn } from "@/app/auth";
import { AuthError } from "next-auth";
import { signOut } from "@/app/auth";
export async function handleLogout() {
  await signOut({ redirectTo: "/login" });
}
const signInAction = async (data) => {
  try {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      switch (err.type) {
        case "CredentialsSignin":
          return { err: "Invalid email or password" };
        default:
          return { err: "Something went wrong." };
      }
    }
    throw err; 
  }
};

export default signInAction;