import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-50 to-teal-50 py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-800 mb-4">
              PAIB Pharma — Trusted Medicines for Better Health
            </h1>
            <p className="text-gray-700 mb-6 max-w-2xl">
              Research-driven formulations, stringent quality control, and a dedication to patient safety.
              We manufacture a wide range of prescription and OTC medicines, supplying hospitals and pharmacies worldwide.
            </p>
            <div className="flex gap-4">
              <Link href="/products">
                <button className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-medium shadow hover:opacity-95">
                  View Products
                </button>
              </Link>
              <Link href="/about">
                <button className="px-6 py-3 rounded-lg border border-emerald-600 text-emerald-600 font-medium hover:bg-emerald-50">
                  About Us
                </button>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600">
              <div>
                <div className="font-semibold text-emerald-700">GMP Certified</div>
                <div>Strict manufacturing standards</div>
              </div>
              <div>
                <div className="font-semibold text-emerald-700">ISO 9001</div>
                <div>Quality management</div>
              </div>
              <div>
                <div className="font-semibold text-emerald-700">Global Supply</div>
                <div>Export to 20+ countries</div>
              </div>
              <div>
                <div className="font-semibold text-emerald-700">24/7 Support</div>
                <div>Medical enquiries supported</div>
              </div>
            </div>
          </div>

          {/* Hero image / mock */}
          <div className="w-full md:w-1/2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <img src="https://images.unsplash.com/photo-1586773860415-2b7b0e5b6a8b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9f0c5e2a9f8f0c3b" alt="lab" className="w-full rounded-lg object-cover h-64"/>
            </div>
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-emerald-800">Featured Products</h2>
            <Link href="/products" className="text-sm text-emerald-600 hover:underline">See all products →</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Product cards (sample) */}
            <article className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 font-semibold">TAB</div>
                <div>
                  <h3 className="font-semibold text-gray-800">Paracare 500</h3>
                  <div className="text-sm text-gray-600">Paracetamol 500mg — Pain & Fever</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">Pack: 10 tablets</div>
                <div className="text-emerald-700 font-semibold">PKR 120</div>
              </div>
            </article>

            <article className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 font-semibold">CAP</div>
                <div>
                  <h3 className="font-semibold text-gray-800">Ceflexin 250</h3>
                  <div className="text-sm text-gray-600">Cefalexin — Antibiotic</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">Pack: 10 capsules</div>
                <div className="text-emerald-700 font-semibold">PKR 320</div>
              </div>
            </article>

            <article className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 font-semibold">SYP</div>
                <div>
                  <h3 className="font-semibold text-gray-800">CoughPlus Syrup</h3>
                  <div className="text-sm text-gray-600">Syrup — Cough & Cold</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">Bottle: 100ml</div>
                <div className="text-emerald-700 font-semibold">PKR 250</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Certifications & R&D */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-3">Quality & Certifications</h3>
            <p className="text-gray-700 mb-4">
              PAIB Pharma follows Good Manufacturing Practices (GMP), ISO certified processes,
              and rigorous quality control at every step — from raw materials to finished products.
            </p>
            <ul className="list-disc pl-6 text-gray-700">
              <li>GMP Compliant Facilities</li>
              <li>ISO 9001 Quality Management</li>
              <li>WHO-listed manufacturing standards</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-3">Research & Development</h3>
            <p className="text-gray-700">
              Our R&D team focuses on safe, effective, and affordable formulations. We collaborate with clinical experts to improve patient outcomes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
