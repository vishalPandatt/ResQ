
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Radio,
} from "lucide-react";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-full text-sm mb-8">
              <Radio size={16} />
              Disaster Awareness & Emergency Response
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Stay Prepared.
              <span className="text-orange-500">
                {" "}Stay Safe.
              </span>
              <br />
              Save Lives.
            </h1>

            <p className="text-slate-300 text-lg mt-6 leading-relaxed max-w-2xl">
              ResQ helps you stay informed about natural disasters,
              receive important alerts, and learn how to protect
              yourself and your loved ones during emergencies.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="#alerts"
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold transition"
              >
                Explore Alerts
                <ArrowRight size={18} />
              </a>

              <a
                href="#safety"
                className="flex items-center gap-2 border border-slate-500 hover:bg-slate-800 px-6 py-3 rounded-lg font-semibold transition"
              >
                Safety Guidelines
              </a>

            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-20">

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <AlertTriangle className="text-orange-500" size={30} />
              <h3 className="text-xl font-semibold mt-4">
                Disaster Alerts
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                Stay updated with important disaster information.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <ShieldCheck className="text-orange-500" size={30} />
              <h3 className="text-xl font-semibold mt-4">
                Safety Guides
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                Learn what to do before, during and after disasters.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <Radio className="text-orange-500" size={30} />
              <h3 className="text-xl font-semibold mt-4">
                Community Support
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                Connect with volunteers and support emergency response.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
