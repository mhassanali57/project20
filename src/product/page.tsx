import Link from "next/link";

type Product = {
  id: string;
  code: string;
  name: string;
  desc: string;
  pack: string;
  price: string;
};

const PRODUCTS: Product[] = [
  { id: "p1", code: "PARA500", name: "Paracare 500", desc: "Paracetamol 500mg — Analgesic/Antipyretic", pack: "10 tablets", price: "PKR 120" },
  { id: "p2", code: "CEFL250", name: "Ceflexin 250", desc: "Cefalexin — Antibiotic", pack: "10 capsules", price: "PKR 320" },
  { id: "p3", code: "COUGH100", name: "CoughPlus Syrup", desc: "Syrup — Cough & Cold", pack: "100 ml", price: "PKR 250" },
  // add more products as needed
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-emerald-800">Products Catalogue</h1>
          <div className="text-sm text-gray-600">Total items: {PRODUCTS.length}</div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="bg-white rounded-lg shadow p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-md flex items-center justify-center font-semibold text-emerald-700">
                  {p.code}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{p.name}</h3>
                  <div className="text-sm text-gray-600">{p.desc}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">{p.pack}</div>
                <div className="text-emerald-700 font-semibold">{p.price}</div>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="px-3 py-2 rounded-md bg-emerald-600 text-white text-sm">Request Quote</button>
                <Link href="/contact" className="px-3 py-2 rounded-md border border-emerald-600 text-emerald-600 text-sm">Enquire</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
