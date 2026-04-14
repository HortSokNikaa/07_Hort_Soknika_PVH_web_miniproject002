
import { getAllProducts } from "@/service/product.service";
import { auth } from "@/app/auth"; 
import ManageProductsClient from '@/components/admin/ManageProductsClient';
export default async function Page({ searchParams }) {
  const session = await auth(); 
  const token = session?.user?.token;

  const sort = searchParams.sort || 'name_asc';

  const products = await getAllProducts(token, sort);

  return (
    <div className="max-w-7xl mx-auto p-8">
       <ManageProductsClient initialProducts={products} currentSort={sort} />
    </div>
  );
}