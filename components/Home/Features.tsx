import { Bell, CheckCircle, Filter, Search, TrendingUp, Users } from "lucide-react";
import React from "react";

const Features = () => {
  return (
    <section id="fitur" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Fitur Unggulan</h2>
          <p className="text-xl text-gray-600">
            Semua yang Anda butuhkan untuk rekrutmen yang efektif
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Filter />,
              title: "Advanced Filtering",
              desc: "Filter kandidat berdasarkan skill, pengalaman, lokasi, dan kriteria lainnya",
            },
            {
              icon: <Search />,
              title: "Smart Search",
              desc: "Pencarian cerdas dengan AI untuk menemukan kandidat yang paling cocok",
            },
            {
              icon: <Bell />,
              title: "Real-time Notification",
              desc: "Notifikasi instan untuk setiap update dan pesan dari HR atau kandidat",
            },
            {
              icon: <Users />,
              title: "Unlimited Reach",
              desc: "Hubungi kandidat sebanyak yang Anda mau tanpa batasan",
            },
            {
              icon: <TrendingUp />,
              title: "Profile Visibility",
              desc: "Tingkatkan visibilitas profil kandidat ke ribuan perusahaan",
            },
            {
              icon: <CheckCircle />,
              title: "Verified Profiles",
              desc: "Profil terverifikasi untuk memastikan kualitas kandidat",
            },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: "#0000FF", color: "white" }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
