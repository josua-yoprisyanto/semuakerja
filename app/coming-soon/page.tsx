"use client";

import React, { useState } from "react";
import { Mail, Users, Building2, CheckCircle, Rocket } from "lucide-react";
import { push, ref } from "firebase/database";
import Link from "next/link";
import { db } from "../../services/firebase";

const ComingSoon = () => {
  const [email, setEmail] = useState("");
  const [userType, setUserType] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    userType: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && userType) {
      const messagesRef = ref(db, "coming-soon");
      push(messagesRef, {
        email: email,
        type: userType,
        timestamp: new Date().toISOString(),
      });

      setIsSubmitted(true);
      setErrors({
        email: "",
        userType: "",
      });

      setTimeout(() => {
        setEmail("");
        setUserType("");
        setIsSubmitted(false);
      }, 3000);
    } else {
      const newErrors = {
        email: "",
        userType: "",
      };

      if (!email) {
        newErrors.email = "Email harus diisi";
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        newErrors.email = "Email tidak valid";
      }

      if (!userType) {
        newErrors.userType = "Pilih tipe pengguna";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-blue-50 to-white flex items-center justify-center px-4 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-20"
        style={{ backgroundColor: "#0000FF", filter: "blur(120px)" }}
      ></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{ backgroundColor: "#0000FF", filter: "blur(120px)" }}
      ></div>

      <div
        className="absolute top-20 left-20 w-20 h-20 rounded-full bg-blue-100 opacity-50 animate-bounce"
        style={{ animationDuration: "3s" }}
      ></div>
      <div
        className="absolute bottom-32 right-32 w-16 h-16 rounded-full bg-blue-200 opacity-50 animate-bounce"
        style={{ animationDuration: "4s", animationDelay: "1s" }}
      ></div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="flex justify-center my-5">
          <div className="flex items-center space-x-3">
            <Link href="/" className="text-4xl font-bold text-primary">
              SemuaKerja
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-lg border border-gray-100">
          {!isSubmitted ? (
            <>
              <div className="text-center mb-8 gap-3">
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full "
                  style={{ backgroundColor: "#0000FF20" }}
                >
                  <Rocket className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-1xl md:text-2xl font-bold  text-gray-800">Segera Hadir!</h1>

                <p className="text-gray-500">
                  Daftarkan email Anda untuk mendapatkan akses early bird
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-2 transition text-black ${
                        errors.email
                          ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                          : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Daftar Sebagai
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setUserType("applicant")}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        userType === "applicant"
                          ? "border-blue-500 bg-blue-50 shadow-lg"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            userType === "applicant" ? "bg-blue-500" : "bg-gray-200"
                          }`}
                        >
                          <Users
                            className={`w-6 h-6 ${
                              userType === "applicant" ? "text-white" : "text-gray-500"
                            }`}
                          />
                        </div>
                        <span
                          className={`font-semibold ${
                            userType === "applicant" ? "text-blue-700" : "text-gray-700"
                          }`}
                        >
                          Kandidat
                        </span>
                        <span className="text-xs text-gray-500 text-center">
                          Cari pekerjaan impian
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUserType("company")}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        userType === "company"
                          ? "border-blue-500 bg-blue-50 shadow-lg"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            userType === "company" ? "bg-blue-500" : "bg-gray-200"
                          }`}
                        >
                          <Building2
                            className={`w-6 h-6 ${
                              userType === "company" ? "text-white" : "text-gray-500"
                            }`}
                          />
                        </div>
                        <span
                          className={`font-semibold ${
                            userType === "company" ? "text-blue-700" : "text-gray-700"
                          }`}
                        >
                          Perusahaan
                        </span>
                        <span className="text-xs text-gray-500 text-center">
                          Cari talenta terbaik
                        </span>
                      </div>
                    </button>
                  </div>
                  {errors.userType && (
                    <p className="text-red-500 text-sm mt-2">{errors.userType}</p>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-xl text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  style={{ backgroundColor: "#0000FF" }}
                >
                  Daftar Sekarang
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Terima Kasih!</h2>
              <p className="text-lg text-gray-600 mb-2">Pendaftaran Anda berhasil</p>
              <p className="text-gray-500">Kami akan mengirimkan informasi update melalui email</p>
              <div className="flex justify-center mt-5">
                <Link
                  href={"/"}
                  className="bg-primary text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-5 text-gray-600">
          <p>
            Ada pertanyaan? Email kami di{" "}
            <a
              href="mailto:info@semuakerja.com"
              className="font-semibold hover:text-blue-600 transition"
              style={{ color: "#0000FF" }}
            >
              info@semuakerja.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
