export default function Hero() {
  return (
    <section className="pt-36 pb-24 bg-linear-to-r from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
          Building Trust.
          <br />
          Creating Homes.
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-2xl">
          Quality apartment development and residential construction in
          North Barrackpore with a commitment to affordability,
          transparency and timely delivery.
        </p>

        <div className="flex gap-4 mt-10">
          <a
            href="tel:9663282645"
            className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800"
          >
            Call Now
          </a>

          <a
            href="https://wa.me/919663282645"
            className="border border-green-700 text-green-700 px-8 py-4 rounded-xl hover:bg-green-700 hover:text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}