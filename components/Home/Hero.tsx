import { ArrowRight, Briefcase, CheckCircle, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 overflow-hidden relative">
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ backgroundColor: "#0000FF", filter: "blur(100px)" }}
      ></div>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Hubungkan <span style={{ color: "#0000FF" }}>Talenta Terbaik</span> dengan Perusahaan
              Impian
            </h1>
            <p className="text-xl text-gray-600">
              Platform rekrutmen yang mempertemukan HR dengan kandidat berkualitas secara langsung.
              Tanpa menunggu, tanpa ribet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={"/coming-soon"}
                className="px-8 py-4 rounded-lg text-white font-semibold hover:opacity-90 transition flex items-center justify-center space-x-2 cursor-pointer"
                style={{ backgroundColor: "#0000FF" }}
              >
                <span>Untuk Perusahaan</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href={"/coming-soon"}
                className="px-8 py-4 rounded-lg border-2 font-semibold hover:bg-blue-50 transition cursor-pointer"
                style={{ borderColor: "#0000FF", color: "#0000FF" }}
              >
                Untuk Kandidat
              </Link>
            </div>
          </div>
          <div className="relative">
            <div
              className="w-full h-96 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #0000FF 0%, #6666FF 100%)" }}
            >
              <Image
                src={"/meeting.webp"}
                alt="meeting"
                width={0}
                height={0}
                className="w-full h-full"
              />
              <Users className="w-32 h-32 text-white opacity-50" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-8 h-8" style={{ color: "#0000FF" }} />
                <div>
                  <p className="font-bold text-2xl">-</p>
                  <p className="text-sm text-gray-600">Kandidat Aktif</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl">
              <div className="flex items-center space-x-3">
                <Briefcase className="w-8 h-8" style={{ color: "#0000FF" }} />
                <div>
                  <p className="font-bold text-2xl">-</p>
                  <p className="text-sm text-gray-600">Perusahaan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
