import { Link } from "react-router-dom";
import {
  getWhatsAppLink,
  SECONDARY_WHATSAPP,
} from "../utils/whatsapp";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#111827] text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-[#f26522]/10 blur-3xl" />
          <div className="absolute -left-40 -bottom-40 w-[450px] h-[450px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="shell relative z-10 py-20 md:py-28">
          <div className="max-w-4xl">

            <div className="eyebrow mb-5">
              Contact HK Enterprise
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Let's discuss your
              <span className="text-[#f26522]">
                {" "}machinery requirement.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-8 mt-6 max-w-3xl">
              Looking for an ultrasonic machine, non-woven bag making
              machine, spare part, or customized industrial solution?
              Contact HK Enterprise and tell us your requirement.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-4 rounded-lg transition"
              >
                <span className="material-symbols-outlined">
                  chat
                </span>

                WhatsApp Us
              </a>

              <a
                href="tel:+918140068825"
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-bold px-6 py-4 rounded-lg transition"
              >
                <span className="material-symbols-outlined">
                  call
                </span>

                Call Us
              </a>

            </div>

          </div>
        </div>
      </section>


      {/* CONTACT INFORMATION */}
      <section className="py-20 md:py-24 bg-white">

        <div className="shell">

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">

            {/* LEFT */}
            <div>

              <div className="eyebrow">
                Get In Touch
              </div>

              <h2 className="section-title mt-3">
                Talk directly with HK Enterprise.
              </h2>

              <p className="text-slate-600 leading-8 mt-6">
                For product inquiries, machine quotations, orders, spare
                parts, or customized solutions, contact our team directly.
              </p>

              <p className="text-slate-600 leading-8 mt-4">
                If you're asking about a specific machine, you can also use
                the Send Inquiry button on that product page. The machine
                name will automatically be included in your WhatsApp message.
              </p>


              {/* BUSINESS INFO */}
              <div className="mt-10 space-y-4">

                {/* LOCATION */}
                <div className="flex gap-4 p-5 rounded-xl border border-slate-200">

                  <div className="w-11 h-11 shrink-0 rounded-lg bg-orange-50 text-[#f26522] flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      location_on
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </div>

                    <div className="font-bold text-slate-900 mt-1">
                      Ahmedabad, Gujarat, India
                    </div>
                  </div>

                </div>


                {/* PRIMARY PHONE */}
                <div className="flex gap-4 p-5 rounded-xl border border-slate-200">

                  <div className="w-11 h-11 shrink-0 rounded-lg bg-orange-50 text-[#f26522] flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      call
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Primary Contact
                    </div>

                    <a
                      href="tel:+918140068825"
                      className="font-bold text-slate-900 hover:text-[#f26522] transition block mt-1"
                    >
                      +91 8140068825
                    </a>
                  </div>

                </div>


                {/* SECOND PHONE */}
                <div className="flex gap-4 p-5 rounded-xl border border-slate-200">

                  <div className="w-11 h-11 shrink-0 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      chat
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Alternate WhatsApp
                    </div>

                    <a
                      href={getWhatsAppLink(
                        "",
                        SECONDARY_WHATSAPP
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-900 hover:text-green-600 transition block mt-1"
                    >
                      +91 8734010298
                    </a>
                  </div>

                </div>


                {/* EMAIL */}
                <div className="flex gap-4 p-5 rounded-xl border border-slate-200">

                  <div className="w-11 h-11 shrink-0 rounded-lg bg-orange-50 text-[#f26522] flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      mail
                    </span>
                  </div>

                  <div className="min-w-0">

                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </div>

                    <a
                      href="mailto:hkenterprise0877@gmail.com"
                      className="font-bold text-slate-900 hover:text-[#f26522] transition block mt-1 break-all"
                    >
                      hkenterprise0877@gmail.com
                    </a>

                  </div>

                </div>

              </div>

            </div>


            {/* RIGHT SIDE */}
            <div>

              <div className="bg-[#111827] text-white rounded-3xl p-7 md:p-10 lg:p-12">

                <div className="text-[#f26522] text-sm font-bold uppercase tracking-widest">
                  Quick Inquiry
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                  Need a quotation?
                </h2>

                <p className="text-slate-400 leading-7 mt-4">
                  Send your requirement directly through WhatsApp. Our
                  contact details and product inquiry options make it easy
                  to discuss the machine or spare part you need.
                </p>


                {/* PRIMARY WHATSAPP */}
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center gap-4 bg-green-600 hover:bg-green-700 rounded-xl p-5 transition group"
                >

                  <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center shrink-0">

                    <span className="material-symbols-outlined text-2xl">
                      chat
                    </span>

                  </div>

                  <div className="flex-1">

                    <div className="text-xs uppercase tracking-wider text-green-100">
                      WhatsApp
                    </div>

                    <div className="font-bold text-lg">
                      +91 8140068825
                    </div>

                  </div>

                  <span className="material-symbols-outlined group-hover:translate-x-1 transition">
                    arrow_forward
                  </span>

                </a>


                {/* SECONDARY WHATSAPP */}
                <a
                  href={getWhatsAppLink(
                    "",
                    SECONDARY_WHATSAPP
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-4 border border-white/10 hover:border-green-500/50 hover:bg-white/5 rounded-xl p-5 transition group"
                >

                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">

                    <span className="material-symbols-outlined text-2xl text-green-400">
                      chat
                    </span>

                  </div>

                  <div className="flex-1">

                    <div className="text-xs uppercase tracking-wider text-slate-500">
                      Alternate WhatsApp
                    </div>

                    <div className="font-bold text-lg">
                      +91 8734010298
                    </div>

                  </div>

                  <span className="material-symbols-outlined group-hover:translate-x-1 transition">
                    arrow_forward
                  </span>

                </a>


                {/* CALL */}
                <a
                  href="tel:+918140068825"
                  className="mt-3 flex items-center gap-4 border border-white/10 hover:border-[#f26522]/50 hover:bg-white/5 rounded-xl p-5 transition group"
                >

                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">

                    <span className="material-symbols-outlined text-[#f26522]">
                      call
                    </span>

                  </div>

                  <div className="flex-1">

                    <div className="text-xs uppercase tracking-wider text-slate-500">
                      Call Directly
                    </div>

                    <div className="font-bold">
                      +91 8140068825
                    </div>

                  </div>

                  <span className="material-symbols-outlined group-hover:translate-x-1 transition">
                    arrow_forward
                  </span>

                </a>


                {/* EMAIL */}
                <a
                  href="mailto:hkenterprise0877@gmail.com"
                  className="mt-3 flex items-center gap-4 border border-white/10 hover:border-[#f26522]/50 hover:bg-white/5 rounded-xl p-5 transition group"
                >

                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">

                    <span className="material-symbols-outlined text-[#f26522]">
                      mail
                    </span>

                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="text-xs uppercase tracking-wider text-slate-500">
                      Email
                    </div>

                    <div className="font-bold text-sm md:text-base break-all">
                      hkenterprise0877@gmail.com
                    </div>

                  </div>

                  <span className="material-symbols-outlined hidden sm:block group-hover:translate-x-1 transition">
                    arrow_forward
                  </span>

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* HOW TO INQUIRE */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">

        <div className="shell">

          <div className="text-center max-w-3xl mx-auto">

            <div className="eyebrow">
              Simple & Direct
            </div>

            <h2 className="section-title mt-3">
              How to send your requirement
            </h2>

            <p className="text-slate-600 mt-5 leading-8">
              We've made it easy to inquire about our machines and spare
              parts directly through WhatsApp.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6 mt-12">

            {/* STEP 1 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7">

              <div className="text-4xl font-black text-[#f26522]">
                01
              </div>

              <h3 className="text-xl font-bold mt-5">
                Choose Your Product
              </h3>

              <p className="text-slate-600 leading-7 mt-3">
                Browse our ultrasonic machines, non-woven machinery, and
                spare parts to find the product you require.
              </p>

            </div>


            {/* STEP 2 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7">

              <div className="text-4xl font-black text-[#f26522]">
                02
              </div>

              <h3 className="text-xl font-bold mt-5">
                Send Inquiry
              </h3>

              <p className="text-slate-600 leading-7 mt-3">
                Click Send Inquiry on the product page. WhatsApp will open
                with the selected product name already included.
              </p>

            </div>


            {/* STEP 3 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7">

              <div className="text-4xl font-black text-[#f26522]">
                03
              </div>

              <h3 className="text-xl font-bold mt-5">
                Discuss Your Requirement
              </h3>

              <p className="text-slate-600 leading-7 mt-3">
                Send the WhatsApp message and discuss pricing,
                specifications, availability, and delivery requirements
                directly with HK Enterprise.
              </p>

            </div>

          </div>


          <div className="text-center mt-10">

            <Link
              to="/products"
              className="btn btn-primary"
            >
              Browse Products
            </Link>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#f26522] text-white">

        <div className="shell py-16 md:py-20">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="max-w-3xl">

              <div className="text-sm font-bold uppercase tracking-widest text-orange-950">
                HK Enterprise
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
                Ready to discuss your requirement?
              </h2>

              <p className="text-orange-50 text-lg mt-4">
                Contact us for machinery, spare parts, orders, quotations,
                or customized industrial solutions.
              </p>

            </div>


            <div className="flex flex-wrap gap-3">

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#111827] hover:bg-slate-800 text-white font-bold px-7 py-4 rounded-lg transition"
              >

                <span className="material-symbols-outlined">
                  chat
                </span>

                WhatsApp Now

              </a>


              <a
                href="mailto:hkenterprise0877@gmail.com"
                className="inline-flex items-center gap-2 border-2 border-white hover:bg-white hover:text-[#f26522] text-white font-bold px-7 py-4 rounded-lg transition"
              >

                <span className="material-symbols-outlined">
                  mail
                </span>

                Send Email

              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}