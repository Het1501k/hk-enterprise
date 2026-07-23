import { Link } from "react-router-dom";
import { spares } from "../data/products";
import { getWhatsAppLink } from "../utils/whatsapp";

export default function SpareParts() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#111827] text-white py-20">

        <div className="shell">

          <div className="max-w-3xl">

            <div className="eyebrow">
              HK Enterprise
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold mt-3">
              Ultrasonic Spare Parts
              <span className="text-[#f26522]"> & Components</span>
            </h1>

            <p className="text-lg text-slate-300 leading-8 mt-6">
              Explore ultrasonic components, electronic cards, ceramic
              rings, tuning coils, transistors, drives, rollers and other
              spare parts supplied by HK Enterprise.
            </p>

          </div>

        </div>

      </section>


      {/* SPARE PARTS */}
      <section className="py-20 bg-slate-50">

        <div className="shell">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

            <div>

              <div className="eyebrow">
                Product Range
              </div>

              <h2 className="section-title mt-3">
                Spare Parts & Accessories
              </h2>

            </div>


            <p className="text-slate-500 max-w-lg">
              Click Send Inquiry on any spare part and its name will
              automatically be included in your WhatsApp message.
            </p>

          </div>


          {/* GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {spares.map((spare) => (

              <div
                key={spare.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden group hover:shadow-xl transition"
              >

                {/* IMAGE */}
                <Link to={"/product/" + spare.id}>

                  <div className="h-60 bg-white p-5 flex items-center justify-center">

                    <img
                      src={spare.image}
                      alt={spare.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                    />

                  </div>

                </Link>


                {/* INFORMATION */}
                <div className="border-t p-5">

                  <div className="text-xs font-bold text-[#f26522] uppercase">
                    {spare.category || "Spare Part"}
                  </div>


                  <Link to={"/product/" + spare.id}>

                    <h3 className="font-bold text-lg text-slate-900 mt-2 min-h-[56px] hover:text-[#f26522] transition">
                      {spare.name}
                    </h3>

                  </Link>


                  <div className="grid gap-2 mt-5">

                    {/* WHATSAPP */}
                    <a
                      href={getWhatsAppLink(spare.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg text-sm font-bold transition"
                    >

                      <span className="material-symbols-outlined text-lg">
                        chat
                      </span>

                      Send Inquiry

                    </a>


                    <Link
                      to={"/product/" + spare.id}
                      className="text-center border border-slate-200 hover:border-[#f26522] hover:text-[#f26522] px-4 py-3 rounded-lg text-sm font-bold transition"
                    >
                      View Details
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* NO PRODUCTS */}
          {spares.length === 0 && (

            <div className="text-center py-20">

              <h3 className="text-2xl font-bold">
                No spare parts found.
              </h3>

            </div>

          )}

        </div>

      </section>


      {/* CTA */}
      <section className="py-16 bg-white">

        <div className="shell">

          <div className="bg-[#111827] text-white rounded-2xl p-8 md:p-12">

            <div className="grid lg:grid-cols-2 gap-8 items-center">

              <div>

                <div className="text-[#f26522] text-sm font-bold uppercase">
                  Can't Find Your Spare?
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                  Send us your requirement.
                </h2>

                <p className="text-slate-400 mt-4 leading-7">
                  Contact HK Enterprise on WhatsApp and tell us which
                  ultrasonic machine component or spare part you require.
                </p>

              </div>


              <div className="lg:text-right">

                <a
                  href={getWhatsAppLink("Ultrasonic Spare Part")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#f26522] hover:bg-[#db571c] px-7 py-4 rounded-lg font-bold transition"
                >

                  <span className="material-symbols-outlined">
                    chat
                  </span>

                  Ask on WhatsApp

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}