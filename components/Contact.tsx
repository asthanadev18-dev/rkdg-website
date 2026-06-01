export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-slate-50"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-extrabold text-slate-900 mb-10">
          Contact Us
        </h2>

        <div className="space-y-6 text-xl font-medium text-slate-800">

          <p>
            📞 +91 63070 18805
          </p>

          <p>
            📧 rkdgbuisnessllp@gmail.com
          </p>

          <p className="max-w-3xl mx-auto">
            📍 LIG-76, Barra 3,
            Neemeshwar MahaMandir Society,
            Barra World Bank, Barra,
            Kanpur, Uttar Pradesh 208027
          </p>

          <a
            href="https://wa.me/916307018805"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            WhatsApp Us
          </a>

        </div>

      </div>
    </section>
  );
}