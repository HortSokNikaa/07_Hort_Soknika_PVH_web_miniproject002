"use server";
import { getTopSellingProducts } from "@/service/product.service";
import { get } from "node:http";
import { auth } from "@/app/auth";


 export  const fetchTopSellingProducts = async (limit = 10) =>{
   const session = await auth(); 
   const token = session?.user?.accessToken;
 if (!token) {
    console.warn("No token found, skipping API fetch.");
    return { payload: [] }; 
  }
  return getTopSellingProducts(limit, token);

 }

