export default function ProductsPage() {
  return (
    <div className="px-10 py-20">
      <h1 className="text-4xl font-bold text-emerald-700 mb-6">Our Products</h1>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <li className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-emerald-600">Pain Relief Tablet</h2>
          <p className="text-gray-600">Effective solution for headaches and body pain.</p>
        </li>
        <li className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-emerald-600">Vitamin C Capsules</h2>
          <p className="text-gray-600">Boosts immunity and keeps you energized.</p>
        </li>
        <li className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-emerald-600">Diabetes Care Medicine</h2>
          <p className="text-gray-600">Trusted treatment for maintaining sugar levels.</p>
        </li>
      </ul>
    </div>
  );
}
