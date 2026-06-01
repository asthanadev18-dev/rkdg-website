export default function Bills() {
  const bills = [
    "bill1.pdf",
    "bill2.pdf",
    "bill3.pdf",
    "bill4.pdf",
    "bill5.pdf",
    "bill6.pdf",
  ];

  return (
    <section id="bills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold text-center text-slate-900 mb-10">
          Work Orders & GST Bills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {bills.map((bill) => (
            <a
              key={bill}
              href={`/bills/${bill}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold text-slate-900">
                {bill}
              </h3>

              <p className="text-slate-600 mt-2">
                Click to View PDF
              </p>
            </a>
          ))}

        </div>

      </div>
    </section>
  );
}