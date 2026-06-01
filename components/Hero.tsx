import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            RKDG Business Solution LLP
          </h1>

          <p className="text-lg text-gray-600 mb-6">
            Manufacturer of Furniture, Uniforms, Mattresses, Bedsheets,
            Pillows and Institutional Products.
          </p>

          <a
            href="#products"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg"
          >
            View Products
          </a>
        </div>

        <div>
          <Image
            src="/Hero.png"
            alt="RKDG"
            width={700}
            height={500}
            className="rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}