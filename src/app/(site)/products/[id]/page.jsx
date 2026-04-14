import { getProductById } from '@/service/product.service';
import ProductDetail from '@/components/shop/ProductDetail';
import { auth } from "@/app/auth";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const session = await auth();
  const id = resolvedParams.id;
  
  const token = session?.user?.token; 

  if (!token) {
    return <div className="p-10 text-red-500">Access Denied: No authentication token found.</div>;
  }
  const product = await getProductById(id, token);

  if (!product) {
    return <div className="p-10 text-center">Product not found.</div>;
  }

  return (
    <main>
      <ProductDetail product={product} />
    </main>
  );
}