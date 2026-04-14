'use client';
import { useRouter } from 'next/navigation';
import ShopCardComponent from '@/components/shop/ShopCardComponent';
import CreateProductModal from '@/components/admin/CreateProductModal';

export default function ManageProductsClient({ initialProducts, currentSort }) {
  const router = useRouter();

  const handleSortChange = (e) => {
    const newSort = e.target.value;
   
    router.push(`/products?sort=${newSort}`);
  };

  return (
    <>
      <div className="flex items-center gap-4">
        <label className="text-sm">Sort</label>
        <select 
          className="border p-2 rounded-lg bg-gray-50"
          value={currentSort}
          onChange={handleSortChange}
        >
          <option value="name_asc">Name (A-Z)</option>
          <option value="name_desc">Name (Z-A)</option>
        </select>
      </div>

      <section className="bg-white border rounded-xl p-6 mt-8">
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-semibold">Products</h2>
          <CreateProductModal onSaveSuccess={() => router.refresh()} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialProducts.map((product) => (
            <ShopCardComponent key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}