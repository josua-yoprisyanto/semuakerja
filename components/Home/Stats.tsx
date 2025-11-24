import React from "react";

const Stats = () => {
  return (
    <section className="py-20 px-4 text-white relative overflow-hidden background-blue">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Dipercaya oleh Ribuan Pengguna</h2>
          <p className="text-xl opacity-90">Platform rekrutmen yang terus berkembang</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            { num: "-", label: "Kandidat Aktif" },
            { num: "-", label: "Perusahaan Partner" },
            { num: "-", label: "Posisi Terisi" },
            { num: "-", label: "Tingkat Kepuasan" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg p-8 rounded-xl">
              <p className="text-5xl font-bold mb-2">{stat.num}</p>
              <p className="text-lg opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
