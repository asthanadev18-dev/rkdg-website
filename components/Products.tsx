import Image from "next/image";

export default function Products() {
  const products = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <section
      id="products"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold text-center text-slate-900 mb-12">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >
              <Image
                src={`/products/img${item}.jpeg`}
                alt={`Product ${item}`}
                width={400}
                height={400}
                className="w-full h-72 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg text-slate-800">
                  Product {item}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}