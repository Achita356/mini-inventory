import { useState } from "react";
import type { Product } from "../types";

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct
}: any) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [qty, setQty] = useState(0);
  const [search, setSearch] = useState("");

  const filtered = products.filter((p: Product) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-4">

      <h1 className="text-2xl font-bold">Products</h1>

      {/* Search */}
      <input
        className="border p-2 w-full"
        placeholder="ค้นหาสินค้า..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Form */}
      <div className="space-x-2">
        <input placeholder="ชื่อสินค้า" onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="ราคา" onChange={e => setPrice(+e.target.value)} />
        <input type="number" placeholder="จำนวน" onChange={e => setQty(+e.target.value)} />

        <button
            className="bg-blue-500 text-white px-4 rounded"
            onClick={() => {
                if (!name || price <= 0) {
                  alert("กรอกข้อมูลให้ครบ");
                  return;
                }

                addProduct(name, price, qty);

                // reset form
                setName("");
                setPrice(0);
                setQty(0);
            }}
            >
            เพิ่มสินค้า
            </button>
      </div>

      {/* List */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map((p: Product) => (
          <div
            key={p.id}
            className={`p-4 rounded-xl shadow-md transition ${
                p.quantity === 0
                ? "bg-red-50 border border-red-200"
                : "bg-white hover:shadow-lg"
            }`}
          >
            <h2 className="font-bold">{p.name}</h2>
            <p>ราคา: {p.price}</p>
            <p>จำนวน: {p.quantity}</p>

            {p.quantity === 0 && (
              <span className="text-red-500">สินค้าหมด</span>
            )}

            <div className="space-x-2 mt-2">
              <button
                className="bg-green-500 text-white px-2 rounded"
                onClick={() => updateQuantity(p.id, 1)}
                >
                +
                </button>

                <button
                className="bg-yellow-500 text-white px-2 rounded"
                onClick={() => updateQuantity(p.id, -1)}
                >
                -
                </button>

                <button
                className="bg-red-500 text-white px-2 rounded"
                onClick={() => deleteProduct(p.id)}
                >
                ลบ
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}