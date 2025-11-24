import { Search, TrendingUp } from "lucide-react";
import React from "react";

const Problem = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Masalah yang Kami Selesaikan</h2>
          <p className="text-xl text-gray-600">
            Rekrutmen tradisional memakan waktu dan tidak efisien
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: "#0000FF20" }}
            >
              <Search className="w-8 h-8" style={{ color: "#0000FF" }} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Untuk HR & Perusahaan</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Sulit menemukan kandidat yang sesuai kriteria di LinkedIn</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Menunggu lama kandidat melamar secara pasif</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Database kandidat terbatas dan tidak terorganisir</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Proses screening memakan banyak waktu</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: "#0000FF20" }}
            >
              <TrendingUp className="w-8 h-8" style={{ color: "#0000FF" }} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Untuk Kandidat</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Profil tidak terlihat oleh HR perusahaan besar</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Harus aktif mencari dan apply satu per satu</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Tidak ada visibilitas atau exposure yang cukup</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Kesempatan terbatas untuk dilirik langsung</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
