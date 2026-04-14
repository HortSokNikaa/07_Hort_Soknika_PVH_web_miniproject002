"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import { categories, products } from "../../data/mockData";
import LandingHeroSectionComponent from "../../components/landing/LandingHeroSectionComponent";
import LandingBestSellerSectionComponent from "../../components/landing/LandingBestSellerSectionComponent";
import LandingEssentialComponent from "../../components/landing/LandingEssentialComponent";
import { getTopSellingProducts } from "@/service/product.service";


export default function Home() {

  const { data: session, status } = useSession();
  const [apiProducts, setApiProducts] = useState([]);
  useEffect(() => {
    const token = session?.user?.token;

    if (token) {
      getTopSellingProducts(4, token)
        .then((res) => setApiProducts(res?.payload || []))
        .catch(console.error);
    }
  }, [session]);

  if (status === "loading") return <p>Loading...</p>;

  const bestSellers =
    apiProducts.length > 0 ? apiProducts : products.slice(0, 4);

  const heroStrip = products.slice(0, 3);

  return (
    <div className="bg-[#fafafa]">
      <LandingHeroSectionComponent miniProducts={heroStrip} />
      <LandingBestSellerSectionComponent items={bestSellers} />
      <LandingEssentialComponent />
      <section className="mx-auto w-full max-w-7xl py-16 lg:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <p className="text-4xl font-semibold">1,200+</p>
            <p className="mt-2 text-gray-600">
              Skincare formulas in our catalog demo
            </p>
          </div>
          <div className="rounded-2xl bg-lime-400 p-8 shadow-sm">
            <p className="text-2xl font-semibold">
              No. 1 featured routine starter
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-amber-100/90 p-8 shadow-sm">
            <p className="text-4xl font-semibold">20+</p>
            <p className="mt-2 text-gray-800">
              Countries represented in mock orders
            </p>
          </div>
        </div>
      </section>

      <section className="bg-teal-950 py-16 lg:py-20 text-center">
        <h2 className="text-3xl font-semibold text-lime-300">
          Start getting glowing with our 100% natural skincare story
        </h2>
        <Link
          href="/products"
          className="mt-10 inline-flex rounded-full bg-lime-400 px-10 py-4 text-sm font-semibold text-gray-900"
        >
          Shop now
        </Link>
      </section>

      <section className="mx-auto w-full max-w-7xl py-14 text-center text-sm text-gray-500">
        <p>
          Explore{" "}
          <Link href="/categories" className="underline">
            {categories.length} categories
          </Link>{" "}
          and{" "}
          <Link href="/orders" className="underline">
            sample orders
          </Link>
        </p>
      </section>
    </div>
  );
}
