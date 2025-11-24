import Link from "next/link";

const Footer = () => {
  return (
    <footer id="kontak" className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:flex md:justify-between gap-8 mb-8">
          <div className="w-1/3">
            <div className="flex items-center  mb-4">
              <span className="text-xl font-bold">SemuaKerja</span>
            </div>
            <p className="text-gray-400">
              Platform rekrutmen yang menghubungkan talenta terbaik dengan perusahaan impian.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/coming-soon" className="hover:text-white transition cursor-pointer">
                  Untuk Perusahaan
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="hover:text-white transition cursor-pointer">
                  Untuk Kandidat
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Tentang Kami</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#fitur" className="hover:text-white transition cursor-pointer">
                  Fitur
                </a>
              </li>
              <li>
                <a href="#cara-kerja" className="hover:text-white transition cursor-pointer">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-white transition cursor-pointer">
                  Kontak
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: official.semuakerja@gmail.com</li>
              <li>Phone: +62 896-2680-7878</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SemuaKerja. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
