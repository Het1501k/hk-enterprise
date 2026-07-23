import { Link, useParams } from "react-router-dom";
import { products, spares } from "../data/products";
import {
  getWhatsAppLink,
  SECONDARY_WHATSAPP,
} from "../utils/whatsapp";

export default function ProductDetail() {
  const { id } = useParams();

  // Search both machines and spare parts
  const allProducts = [...products, ...spares];

  const product = allProducts.find(
    (item) => String(item.id) === String(id)
  );

  // Product not found
  if (!product) {
    return (
      <section className="min-h-[70vh] flex items-center bg-slate-50">
        <div className="shell text-center py-20">
          <div className="text-[#f26522] text-sm font-bold uppercase tracking-wider">
            Product Not Found
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 mt-3">
            We couldn't find this product.
          </h1>

          <p className="text-slate-600 mt-4">
            The product may have been removed or the link may be incorrect.
          </p>

          <Link
            to="/products"
            className="btn btn-primary mt-7 inline-block"
          >
            View All Products
          </Link>
        </div>
      </section>
    );
  }

  const specifications =
    product.specs ||
    product.specifications ||
    {};

  return (
    <>
      {/* BREADCRUMB */}
      <section className="bg-slate-100 border-b">
        <div className="shell py-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">

            <Link
              to="/"
              className="hover:text-[#f26522]"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              to="/products"
              className="hover:text-[#f26522]"
            >
              Products
            </Link>

            <span>/</span>

            <span className="text-slate-800 font-medium">
              {product.name}
            </span>

          </div>
        </div>
      </section>


      {/* PRODUCT HERO */}
      <section className="py-14 md:py-20 bg-white">
        <div className="shell">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* PRODUCT IMAGE */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-10">

              <div className="h-[350px] md:h-[500px] flex items-center justify-center">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />

              </div>

            </div>


            {/* PRODUCT INFO */}
            <div>

              <div className="eyebrow">
                {product.category || "HK Enterprise"}
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mt-3">
                {product.name}
              </h1>


              {product.description && (
                <p className="text-lg text-slate-600 leading-8 mt-6">
                  {product.description}
                </p>
              )}


              {/* QUICK INFORMATION */}
              <div className="mt-8 grid sm:grid-cols-2 gap-3">

                <div className="bg-slate-50 border rounded-xl p-4">

                  <div className="text-xs font-bold uppercase text-slate-400">
                    Brand
                  </div>

                  <div className="font-bold text-slate-900 mt-1">
                    H K Enterprise
                  </div>

                </div>


                <div className="bg-slate-50 border rounded-xl p-4">

                  <div className="text-xs font-bold uppercase text-slate-400">
                    Location
                  </div>

                  <div className="font-bold text-slate-900 mt-1">
                    Ahmedabad, Gujarat
                  </div>

                </div>

              </div>


              {/* WHATSAPP BUTTONS */}
              <div className="mt-8">

                <p className="text-sm font-semibold text-slate-500 mb-3">
                  Interested in this product?
                </p>

                <div className="flex flex-col sm:flex-row gap-3">

                  {/* PRIMARY WHATSAPP */}
                  <a
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-4 rounded-lg font-bold transition"
                  >
                    <span className="material-symbols-outlined">
                      chat
                    </span>

                    Send Inquiry
                  </a>


                  {/* SECONDARY WHATSAPP */}
                  <a
                    href={getWhatsAppLink(
                      product.name,
                      SECONDARY_WHATSAPP
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-50 px-7 py-4 rounded-lg font-bold transition"
                  >
                    <span className="material-symbols-outlined">
                      chat
                    </span>

                    Alternate WhatsApp
                  </a>

                </div>


                <p className="text-xs text-slate-400 mt-3">
                  Product name will automatically be added to your WhatsApp
                  inquiry.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* SPECIFICATIONS */}
      {Object.keys(specifications).length > 0 && (

        <section className="py-16 bg-slate-50">

          <div className="shell">

            <div className="max-w-4xl">

              <div className="eyebrow">
                Technical Information
              </div>

              <h2 className="section-title mt-3 mb-8">
                Product Specifications
              </h2>


              <div className="overflow-hidden bg-white border border-slate-200 rounded-2xl">

                {Object.entries(specifications).map(
                  ([key, value], index) => (

                    <div
                      key={key}
                      className={`grid sm:grid-cols-2 gap-2 sm:gap-6 px-6 py-4 ${
                        index !==
                        Object.entries(specifications).length - 1
                          ? "border-b"
                          : ""
                      }`}
                    >

                      <div className="font-semibold text-slate-500">
                        {key}
                      </div>

                      <div className="font-bold text-slate-900">
                        {value}
                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        </section>

      )}


      {/* APPLICATIONS */}
      {product.applications &&
        product.applications.length > 0 && (

          <section className="py-16 bg-white">

            <div className="shell">

              <div className="max-w-4xl">

                <div className="eyebrow">
                  Applications
                </div>

                <h2 className="section-title mt-3">
                  Where This Product Is Used
                </h2>


                <div className="grid sm:grid-cols-2 gap-4 mt-8">

                  {product.applications.map(
                    (application, index) => (

                      <div
                        key={index}
                        className="flex gap-3 border border-slate-200 rounded-xl p-5"
                      >

                        <div className="text-[#f26522] font-bold">
                          ✓
                        </div>

                        <div className="text-slate-700">
                          {application}
                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            </div>

          </section>

        )}


      {/* FINAL CTA */}
      <section className="py-16 bg-[#111827] text-white">

        <div className="shell">

          <div className="flex flex-col lg:flex-row gap-8 lg:items-center lg:justify-between">

            <div>

              <div className="text-[#f26522] text-sm font-bold uppercase tracking-wider">
                HK Enterprise
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
                Interested in {product.name}?
              </h2>

              <p className="text-slate-400 mt-3">
                Send us your requirement and get product details,
                availability and quotation.
              </p>

            </div>


            <a
              href={getWhatsAppLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-[#f26522] hover:bg-[#db571c] text-white px-8 py-4 rounded-lg font-bold transition text-center"
            >
              Request Quote on WhatsApp
            </a>

          </div>

        </div>

      </section>
    </>
  );
}