import type { Product } from "../types";

export default function Dashboard({ products }: { products: Product[] }) {

  const totalProducts = products.length;

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 shadow">สินค้า: {totalProducts}</div>
        <div className="bg-white p-4 shadow">มูลค่ารวม: {totalValue}</div>
        <div className="bg-white p-4 shadow text-red-500">
          ของหมด: {outOfStock}
        </div>
      </div>
    </div>
  );
}