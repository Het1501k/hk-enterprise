import { Link } from "react-router-dom";
import { products } from "../data/products";
import { getWhatsAppLink } from "../utils/whatsapp";

const hero = "/catalogue/p01_1.png";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#111827] text-white min-h-[650px] flex items-center relative overflow-hidden">

        <div className="absolute right-0 inset-y-0 w-full lg:w-[62%] opacity-25 lg:opacity-55">
          <img
            src={hero}
            alt="HK Enterprise Ultrasonic and Non-Woven Machinery"
            className="w-full h-full object-cover object-[40%_center]"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-[#111827]/95 to-transparent" />

        <div className="shell relative z-10 w-full py-24">
          <div className="max-w-3xl">

            <div className="eyebrow mb-5">
              Ultrasonic & Non-Woven Machinery
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.03]">
              Industrial machinery built for{" "}
              <span className="text-[#f26522]">
                reliable production.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mt-7 max-w-2xl leading-8">
              HK Enterprise manufactures and supplies ultrasonic machines,
              precision components and non-woven bag making machinery from
              Ahmedabad, Gujarat.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <Link
                to="/products"
                className="btn btn-primary"
              >
                Explore Products
              </Link>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                Request a Quote
              </a>

            </div>

          </div>
        </div>
      </section>


      {/* ABOUT */}
      <section className="py-20 bg-white">
        <div className="shell">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div>
              <div className="eyebrow">
                About HK Enterprise
              </div>

              <h2 className="section-title mt-3">
                Precision-engineered solutions for industrial demands.
              </h2>
            </div>

            <div className="text-slate-600 leading-8">

              <p>
                HK Enterprise is a trusted manufacturer and supplier of
                ultrasonic machines and spare parts based in Ahmedabad,
                Gujarat. We specialize in ultrasonic components for sewing,
                cutting and welding applications.
              </p>

              <p className="mt-4">
                Our commitment lies in high-quality products, competitive
                pricing and reliable service.
              </p>

              <Link
                to="/about"
                className="inline-block mt-5 font-bold text-[#f26522]"
              >
                Learn more about us →
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* FEATURED MACHINES */}
      <section className="py-20 bg-slate-50">
        <div className="shell">

          <div className="eyebrow">
            Featured Machinery
          </div>

          <div className="flex justify-between items-end gap-5 mt-3 mb-9">

            <h2 className="section-title">
              Machines from our catalogue
            </h2>

            <Link
              to="/products"
              className="font-bold text-[#f26522] hidden sm:block"
            >
              View all →
            </Link>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.slice(0, 6).map((product) => (

              <div
                className="card group"
                key={product.id}
              >

                {/* PRODUCT IMAGE */}

                <Link to={"/product/" + product.id}>

                  <div className="h-64 bg-white p-5">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition"
                    />

                  </div>

                </Link>


                {/* PRODUCT INFORMATION */}

                <div className="p-6 border-t">

                  <div className="text-xs font-bold text-[#f26522] uppercase">
                    {product.category}
                  </div>

                  <Link to={"/product/" + product.id}>

                    <h3 className="text-xl font-bold mt-2 hover:text-[#f26522] transition">
                      {product.name}
                    </h3>

                  </Link>


                  <div className="flex flex-wrap gap-3 mt-5">

                    <Link
                      to={"/product/" + product.id}
                      className="text-sm font-semibold"
                    >
                      View Details →
                    </Link>


                    {/* WHATSAPP INQUIRY */}

                    <a
                      href={getWhatsAppLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-green-600 hover:text-green-700"
                    >
                      Send Inquiry
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="py-20 bg-[#111827] text-white">

        <div className="shell">

          <div className="grid md:grid-cols-4 gap-6">

            {[
              [
                "High-Quality Components",
                "Precision engineered for durability and consistent performance.",
              ],
              [
                "Transparent Pricing",
                "Cost-effective solutions with clear and honest pricing.",
              ],
              [
                "Timely Delivery",
                "Efficient production and logistics for on-schedule orders.",
              ],
              [
                "Industrial-Grade Materials",
                "Robust materials for strength, reliability and long-term usage.",
              ],
            ].map((item) => (

              <div
                className="border border-white/10 rounded-2xl p-6"
                key={item[0]}
              >

                <div className="text-[#f26522] text-2xl mb-4">
                  ✓
                </div>

                <h3 className="font-bold text-lg">
                  {item[0]}
                </h3>

                <p className="text-slate-400 text-sm leading-6 mt-2">
                  {item[1]}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="py-20 bg-white">

        <div className="shell text-center">

          <div className="eyebrow">
            Need a machine or spare?
          </div>

          <h2 className="section-title mt-3">
            Tell us your requirement.
          </h2>

          <p className="text-slate-600 mt-4">
            For inquiries, orders or customized solutions, contact HK
            Enterprise.
          </p>


          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-7"
          >
            Get a Quote
          </a>

        </div>

      </section>
    </>
  );
}