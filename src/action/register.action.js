"use server";
import { registerService } from "@/service/service.register";
import { ca } from "zod/locales";
const registerAction = async (request) => {
  console.log ("Register action called with data:", request);
  try{
    const data = await registerService(request);
    return data;
  }
  catch (err) {
    throw new Error(err.message || "Registration failed");

  }
};
export default registerAction;
