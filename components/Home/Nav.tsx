"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center ">
              <span className="text-2xl font-bold" style={{ color: "#0000FF" }}>
                SemuaKerja
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#fitur"
                className="text-gray-800 hover:text-blue-600 transition cursor-pointer"
              >
                Fitur
              </a>
              <a
                href="#cara-kerja"
                className="text-gray-800 hover:text-blue-600 transition cursor-pointer"
              >
                Cara Kerja
              </a>
              <a
                href="#kontak"
                className="text-gray-800 hover:text-blue-600 transition cursor-pointer"
              >
                Kontak
              </a>
              <button
                className="px-4 py-2 rounded-lg border-2 hover:bg-blue-50 transition cursor-pointer"
                style={{ borderColor: "#0000FF", color: "#0000FF" }}
              >
                Masuk
              </button>
              <button
                className="px-6 py-2 rounded-lg text-white hover:opacity-90 transition cursor-pointer"
                style={{ backgroundColor: "#0000FF" }}
              >
                Daftar Sekarang
              </button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-16">
          <div className="flex flex-col space-y-4 p-8">
            <a href="#fitur" className="text-xl cursor-pointer">
              Fitur
            </a>
            <a href="#cara-kerja" className="text-xl cursor-pointer">
              Cara Kerja
            </a>
            <a href="#kontak" className="text-xl cursor-pointer">
              Kontak
            </a>
            <Link
              href={"/coming-soon"}
              className="px-4 py-2 rounded-lg border-2 w-full cursor-pointer"
              style={{ borderColor: "#0000FF", color: "#0000FF" }}
            >
              Masuk
            </Link>
            <Link
              href={"/coming-soon"}
              className="px-6 py-2 rounded-lg text-white w-full cursor-pointer"
              style={{ backgroundColor: "#0000FF" }}
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;
