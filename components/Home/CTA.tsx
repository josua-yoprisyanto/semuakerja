import Link from "next/link";
import React from "react";

const CTA = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Siap Memulai?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Bergabunglah dengan ribuan perusahaan dan kandidat yang telah menemukan match sempurna
          mereka
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={"/coming-soon"}
            className="px-10 py-4 rounded-lg text-white font-semibold hover:opacity-90 transition text-lg cursor-pointer"
            style={{ backgroundColor: "#0000FF" }}
          >
            Daftar sebagai Perusahaan
          </Link>
          <Link
            href={"/coming-soon"}
            className="px-10 py-4 rounded-lg border-2 font-semibold hover:bg-blue-50 transition text-lg cursor-pointer"
            style={{ borderColor: "#0000FF", color: "#0000FF" }}
          >
            Daftar sebagai Kandidat
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
