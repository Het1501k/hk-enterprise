import { Link } from 'react-router-dom';

const Applications = () => {
  const applications = [
    {
      title: 'Non-Woven Bag Manufacturing',
      desc: 'Machines designed for efficient non-woven bag production with accurate cutting, strong sealing, consistent output, and reliable performance for continuous manufacturing.',
      icon: 'shopping_bag',
      features: ['Bag production', 'High-volume output', 'Consistent finishing'],
    },
    {
      title: 'U-Cut Bag Production',
      desc: 'Efficient production of U-cut non-woven bags with strong sealing and clean finishing. Suitable for shopping bags, carry bags, packaging, and large-scale production.',
      icon: 'content_cut',
      features: ['U-cut bags', 'Strong sealing', 'Clean edges'],
    },
    {
      title: 'W-Cut Handle Punching',
      desc: 'Precise punching of W-cut patterns for creating clean and strong handle openings in non-woven carry bags.',
      icon: 'precision_manufacturing',
      features: ['Handle punching', 'Accurate cutting', 'Smooth finishing'],
    },
    {
      title: 'Roll-to-Sheet Cutting',
      desc: 'Precise cutting of non-woven fabric rolls into uniform sheets with accurate length control, clean edges, and consistent output.',
      icon: 'cut',
      features: ['Uniform sheets', 'Length control', 'Low material wastage'],
    },
    {
      title: 'Shopping & Carry Bags',
      desc: 'Production solutions for durable daily-use shopping and carry bags using non-woven materials.',
      icon: 'local_mall',
      features: ['Shopping bags', 'Carry bags', 'Daily-use production'],
    },
    {
      title: 'Packaging Industry',
      desc: 'Non-woven cutting, sealing, punching, and sheet preparation solutions for packaging and bag manufacturing operations.',
      icon: 'inventory_2',
      features: ['Bag manufacturing', 'Sheet cutting', 'Sealing operations'],
    },
    {
      title: 'Textile & Fabric Processing',
      desc: 'Roll-to-sheet cutting and ultrasonic processing solutions suitable for non-woven fabric preparation and textile processing.',
      icon: 'texture',
      features: ['Fabric processing', 'Material preparation', 'Precise cutting'],
    },
    {
      title: 'Industrial Production',
      desc: 'Robust machinery designed for continuous operation, stable performance, high productivity, and large-scale manufacturing environments.',
      icon: 'factory',
      features: ['Continuous production', 'High productivity', 'Industrial use'],
    },
  ];

  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-orange-500" />
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-orange-500">
                Machine Applications
              </span>
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              Industrial Solutions for
              <span className="block text-orange-500">
                Non-Woven Manufacturing
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              HK Enterprise provides machinery for non-woven bag
              manufacturing, U-cut bag production, W-cut handle punching,
              roll-to-sheet cutting and other industrial production
              requirements.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-md bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Explore Our Machines
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-7 py-4 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-400"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Built for Production
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              Machinery for Real Industrial Applications
            </h2>
          </div>

          <div>
            <p className="text-base leading-7 text-slate-600">
              Our machines are designed for manufacturers requiring accurate
              cutting, reliable sealing, efficient punching and consistent
              production of non-woven products.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              From raw non-woven fabric processing to finished carry bags,
              HK Enterprise provides machinery for different stages of the
              manufacturing process.
            </p>
          </div>
        </div>
      </section>

      {/* APPLICATION CARDS */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-14 max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-orange-500" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Applications
              </span>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              Where Our Machines Are Used
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              HK Enterprise machinery supports non-woven bag production,
              fabric preparation, punching, cutting and high-volume industrial
              manufacturing.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {applications.map((application, index) => (
              <article
                key={application.title}
                className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-orange-50 transition group-hover:bg-orange-100" />

                <div className="relative">

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-slate-950 text-orange-500">
                    <span className="material-symbols-outlined text-3xl">
                      {application.icon}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {application.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {application.desc}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {application.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Production Process
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              From Fabric Roll to Finished Product
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Our machine range supports important stages of non-woven
              manufacturing and bag production.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {[
              {
                number: '01',
                title: 'Material Preparation',
                text: 'Prepare non-woven fabric rolls for further processing.',
              },
              {
                number: '02',
                title: 'Cutting',
                text: 'Cut rolls into required sheet or bag dimensions.',
              },
              {
                number: '03',
                title: 'Sealing & Forming',
                text: 'Create strong and consistent bag seams and shapes.',
              },
              {
                number: '04',
                title: 'Punching & Finishing',
                text: 'Produce handle openings and complete the finished bag.',
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-t border-slate-700 pt-6"
              >
                <span className="text-4xl font-black text-orange-500">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {step.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY HK */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Why HK Enterprise
              </span>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
                Machinery Built for Reliable Production
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                We focus on industrial machinery designed for durability,
                consistent operation and practical manufacturing requirements.
              </p>
            </div>

            <div className="grid gap-4">

              {[
                {
                  title: 'High-Quality Ultrasonic Components',
                  text: 'Engineered with precision for durability, consistent performance and long service life.',
                },
                {
                  title: 'Competitive & Transparent Pricing',
                  text: 'Cost-effective machinery solutions with clear and transparent pricing.',
                },
                {
                  title: 'Timely Delivery Commitment',
                  text: 'Efficient production and logistics to help deliver orders on schedule.',
                },
                {
                  title: 'Industrial-Grade Materials',
                  text: 'Machines built using robust materials for strength, reliability and long-term usage.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-lg border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <span className="material-symbols-outlined">
                      check
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-950">
                HK Enterprise
              </p>

              <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
                Looking for a Machine for Your Production Requirement?
              </h2>

              <p className="mt-4 text-lg text-orange-50">
                Contact HK Enterprise for inquiries, orders or customized
                machinery solutions.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-md bg-slate-950 px-7 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                Contact Us
              </Link>

              <Link
                to="/quote"
                className="rounded-md border-2 border-white px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-orange-600"
              >
                Get a Quote
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Applications;