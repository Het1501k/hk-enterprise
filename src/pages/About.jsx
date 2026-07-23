import { Link } from "react-router-dom";
import { getWhatsAppLink } from "../utils/whatsapp";

export default function About() {
  const strengths = [
    {
      number: "01",
      title: "High-Quality Ultrasonic Components",
      text: "Our ultrasonic components are engineered with precision to support durability, consistent performance, and long service life.",
    },
    {
      number: "02",
      title: "Industrial-Grade Materials",
      text: "Our machines are built using robust materials selected for strength, reliability, and long-term industrial usage.",
    },
    {
      number: "03",
      title: "Transparent Pricing",
      text: "We focus on cost-effective machinery solutions with clear and transparent pricing for our customers.",
    },
    {
      number: "04",
      title: "Timely Delivery",
      text: "Efficient production and logistics help us maintain our commitment to delivering customer orders on schedule.",
    },
  ];

  const productRange = [
    {
      title: "Ultrasonic Machines",
      text: "Industrial ultrasonic machinery and systems for sewing, cutting, welding, sealing, and related manufacturing applications.",
      icon: "precision_manufacturing",
    },
    {
      title: "Non-Woven Bag Machinery",
      text: "Machines for U-cut bag production, W-cut handle punching, roll-to-sheet cutting, and other non-woven manufacturing processes.",
      icon: "factory",
    },
    {
      title: "Ultrasonic Spare Parts",
      text: "A range of ultrasonic components and spare parts to support machine operation, maintenance, and industrial requirements.",
      icon: "settings",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#111827] text-white">

        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#f26522]/10 blur-3xl" />
          <div className="absolute -left-40 bottom-[-200px] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="shell relative z-10 py-24 md:py-32">

          <div className="max-w-4xl">

            <div className="eyebrow mb-5">
              About HK Enterprise
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
              Industrial machinery built around
              <span className="text-[#f26522]">
                {" "}precision, reliability and performance.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg md:text-xl leading-8 text-slate-300">
              Based in Ahmedabad, Gujarat, HK Enterprise provides ultrasonic
              machinery, non-woven bag manufacturing machines, and industrial
              spare parts for modern manufacturing requirements.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">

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
                Talk to Us
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* COMPANY INTRODUCTION */}
      <section className="py-20 md:py-24 bg-white">

        <div className="shell">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            <div>

              <div className="eyebrow">
                Who We Are
              </div>

              <h2 className="section-title mt-3">
                Machinery solutions for demanding industrial production.
              </h2>

              <div className="mt-6 h-1 w-20 bg-[#f26522]" />

            </div>


            <div className="text-slate-600 text-base md:text-lg leading-8 space-y-5">

              <p>
                HK Enterprise is an Ahmedabad, Gujarat based company focused
                on ultrasonic machinery, non-woven manufacturing equipment,
                and industrial components.
              </p>

              <p>
                Our product range is designed around practical manufacturing
                requirements such as ultrasonic sewing, cutting and welding,
                non-woven bag production, handle punching, fabric cutting,
                and other production processes.
              </p>

              <p>
                Along with complete machines, we provide ultrasonic
                components and spare parts to support industrial operations
                and machine requirements.
              </p>

              <p>
                Our focus is straightforward: provide dependable machinery,
                quality components, competitive pricing, and responsive
                service to customers looking for practical manufacturing
                solutions.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* DARK STATEMENT SECTION */}
      <section className="bg-slate-50 border-y border-slate-200">

        <div className="shell py-16">

          <div className="grid md:grid-cols-3 gap-8">

            <div className="md:col-span-1">

              <div className="text-sm uppercase tracking-[0.18em] font-bold text-[#f26522]">
                Our Approach
              </div>

            </div>

            <div className="md:col-span-2">

              <p className="text-2xl md:text-3xl font-bold leading-relaxed text-slate-800">
                We believe industrial machinery should deliver consistent
                performance, minimize unnecessary material wastage, and
                support reliable production day after day.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* PRODUCT EXPERTISE */}
      <section className="py-20 md:py-24 bg-white">

        <div className="shell">

          <div className="max-w-3xl">

            <div className="eyebrow">
              What We Do
            </div>

            <h2 className="section-title mt-3">
              Our Product & Machinery Range
            </h2>

            <p className="mt-5 text-slate-600 leading-8">
              HK Enterprise serves manufacturers through a combination of
              complete machinery and supporting ultrasonic components.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6 mt-12">

            {productRange.map((item) => (

              <div
                key={item.title}
                className="group border border-slate-200 rounded-2xl p-7 md:p-8 bg-white hover:border-[#f26522]/40 hover:shadow-xl transition duration-300"
              >

                <div className="w-14 h-14 rounded-xl bg-[#111827] text-[#f26522] flex items-center justify-center">

                  <span className="material-symbols-outlined text-3xl">
                    {item.icon}
                  </span>

                </div>

                <h3 className="text-xl font-extrabold mt-6">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-7 mt-3">
                  {item.text}
                </p>

              </div>

            ))}

          </div>


          <div className="mt-10">

            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-bold text-[#f26522]"
            >
              Browse Complete Product Range
              <span>→</span>
            </Link>

          </div>

        </div>

      </section>


      {/* NON WOVEN EXPERTISE */}
      <section className="py-20 md:py-24 bg-[#111827] text-white">

        <div className="shell">

          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            <div>

              <div className="text-sm uppercase tracking-[0.18em] font-bold text-[#f26522]">
                Non-Woven Machinery
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
                Supporting different stages of non-woven manufacturing.
              </h2>

              <p className="text-slate-400 leading-8 mt-6">
                Our non-woven machinery range supports manufacturers across
                important stages of bag and fabric production — from material
                preparation and cutting to punching, sealing, and finished
                bag production.
              </p>

            </div>


            <div className="grid sm:grid-cols-2 gap-4">

              {[
                "U-Cut Bag Production",
                "W-Cut Handle Punching",
                "Roll-to-Sheet Cutting",
                "Non-Woven Fabric Processing",
                "Shopping & Carry Bags",
                "Packaging Applications",
                "High-Volume Production",
                "Industrial Manufacturing",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 border border-white/10 rounded-xl p-4 bg-white/[0.03]"
                >

                  <div className="w-7 h-7 rounded-full bg-[#f26522]/15 text-[#f26522] flex items-center justify-center shrink-0">
                    ✓
                  </div>

                  <span className="font-semibold text-sm">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-24 bg-slate-50">

        <div className="shell">

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14">

            <div>

              <div className="eyebrow">
                Why Choose Us?
              </div>

              <h2 className="section-title mt-3">
                What customers can expect from HK Enterprise.
              </h2>

              <p className="text-slate-600 leading-8 mt-6">
                Our catalogue highlights four principles behind our machinery
                and customer service.
              </p>

            </div>


            <div className="grid sm:grid-cols-2 gap-5">

              {strengths.map((item) => (

                <div
                  key={item.number}
                  className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7"
                >

                  <div className="text-[#f26522] text-sm font-black tracking-wider">
                    {item.number}
                  </div>

                  <h3 className="text-xl font-extrabold mt-4">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 leading-7 mt-3">
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* LOCATION */}
      <section className="py-20 bg-white">

        <div className="shell">

          <div className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden">

            <div className="grid lg:grid-cols-2">

              <div className="p-8 md:p-12 lg:p-14">

                <div className="eyebrow">
                  Ahmedabad, Gujarat
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                  Serving industrial manufacturing requirements from Gujarat.
                </h2>

                <p className="text-slate-600 leading-8 mt-5">
                  HK Enterprise operates from Ahmedabad, Gujarat, India,
                  providing machinery, components, and industrial solutions
                  for customer requirements.
                </p>


                <div className="mt-8 space-y-4">

                  <div className="flex gap-4">

                    <span className="material-symbols-outlined text-[#f26522]">
                      location_on
                    </span>

                    <div>
                      <div className="font-bold">
                        HK Enterprise
                      </div>

                      <div className="text-slate-500">
                        Ahmedabad, Gujarat, India
                      </div>
                    </div>

                  </div>


                  <div className="flex gap-4">

                    <span className="material-symbols-outlined text-[#f26522]">
                      call
                    </span>

                    <div>
                      <div className="font-bold">
                        Contact
                      </div>

                      <div className="text-slate-500">
                        +91 8140068825
                      </div>
                    </div>

                  </div>


                  <div className="flex gap-4">

                    <span className="material-symbols-outlined text-[#f26522]">
                      mail
                    </span>

                    <div>
                      <div className="font-bold">
                        Email
                      </div>

                      <div className="text-slate-500">
                        hkenterprise0877@gmail.com
                      </div>
                    </div>

                  </div>

                </div>

              </div>


              {/* RIGHT SIDE DESIGN */}
              <div className="bg-[#111827] p-8 md:p-12 lg:p-14 flex items-center">

                <div>

                  <div className="text-[#f26522] text-sm font-bold uppercase tracking-widest">
                    Our Commitment
                  </div>

                  <p className="text-2xl md:text-3xl font-bold leading-relaxed text-white mt-5">
                    Your trust motivates us to deliver high-quality ultrasonic
                    machines and reliable industrial solutions.
                  </p>

                  <p className="text-slate-400 leading-7 mt-5">
                    We look forward to building long-term business
                    relationships and serving customer requirements with
                    excellence.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#f26522] text-white">

        <div className="shell py-16 md:py-20">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="max-w-3xl">

              <div className="text-sm font-bold uppercase tracking-widest text-orange-950">
                Let's Work Together
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
                Have a machinery requirement?
              </h2>

              <p className="text-orange-50 text-lg mt-4">
                Contact HK Enterprise for inquiries, orders, spare parts, or
                customized industrial solutions.
              </p>

            </div>


            <div className="flex flex-wrap gap-3">

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111827] hover:bg-slate-800 text-white font-bold px-7 py-4 rounded-lg transition"
              >
                WhatsApp Us
              </a>

              <Link
                to="/products"
                className="border-2 border-white text-white hover:bg-white hover:text-[#f26522] font-bold px-7 py-4 rounded-lg transition"
              >
                View Products
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}