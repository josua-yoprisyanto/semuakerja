import { ArrowRight, Bell, Filter, Users } from "lucide-react";
import React from "react";

const How = () => {
  return (
    <section id="cara-kerja" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Cara Kerja SemuaKerja</h2>
          <p className="text-xl text-gray-600">Proses rekrutmen yang simpel dan efektif</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Upload & Buat Profil",
              desc: "Kandidat upload CV dan lengkapi profil mereka. HR daftar dan tentukan kriteria kandidat yang dibutuhkan.",
              icon: <Users className="w-8 h-8" />,
            },
            {
              step: "02",
              title: "Filter & Cari Kandidat",
              desc: "HR menggunakan filter canggih untuk menemukan kandidat yang sesuai dengan kebutuhan perusahaan.",
              icon: <Filter className="w-8 h-8" />,
            },
            {
              step: "03",
              title: "Langsung Connect",
              desc: "HR dapat langsung menghubungi kandidat tanpa batas. Kandidat mendapat notifikasi dan dapat merespon.",
              icon: <Bell className="w-8 h-8" />,
            },
          ].map((item, idx) => (
            <div key={idx} className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-blue-200">
                <div
                  className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: "#0000FF" }}
                >
                  {item.step}
                </div>
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 mt-4"
                  style={{ backgroundColor: "#0000FF20", color: "#0000FF" }}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
              {idx < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform translate-x-full -translate-y-1/2">
                  <ArrowRight className="w-8 h-8 text-gray-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default How;
