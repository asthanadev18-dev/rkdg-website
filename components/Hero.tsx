import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gray-100 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight break-words">
              RKDG Business Solution LLP
            </h1>

            <p className="mt-4 text-gray-600 text-base sm:text-lg">
              Manufacturer of Furniture, Uniforms, Mattresses,
              Bedsheets, Pillows and Institutional Products.
            </p>

            <a
              href="#products"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
            >
              View Products
            </a>
          </div>

          <div className="flex justify-center w-full">
            <Image
              src="/hero.png"
              alt="RKDG"
              width={700}
              height={500}
              priority
              className="w-full max-w-md lg:max-w-lg h-auto rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}