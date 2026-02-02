import { ArrowRight, Clock, Leaf, Truck } from "lucide-react";
import CardMenu from "../components/CardMenu";
import type { Menu } from "@/types/menu";

// Mock Data
const MENUS: Menu[] = [
  {
    id: 1,
    nama: "Sate Ayam Madura",
    harga: 35000,
    rating: 4.8,
    reviews: 120,
    kategori: "Terlaris",
    image: "https://images.unsplash.com/photo-1696385793103-71f51f6fd3b7?q=80&w=874&auto=format&fit=crop", // Coffee placeholder replaced with Sate like
  },
  {
    id: 2,
    nama: "Rendang Daging",
    harga: 45000,
    rating: 4.9,
    reviews: 80,
    kategori: null,
    image: "https://images.unsplash.com/photo-1677921755291-c39158477b8e?q=80&w=870&auto=format&fit=crop", // Pizza placeholder replaced with Rendang like
  },
  {
    id: 3,
    nama: "Gado-Gado Spesial",
    harga: 28000,
    rating: 4.7,
    reviews: 50,
    kategori: null,
    image: "https://assets-cloudflare.segari-ops.id/recipes/gado-gado-lsbaguxy4BVZ2.jpg",
  },
  {
    id: 4,
    nama: "Nasi Goreng Kampung",
    harga: 30000,
    rating: 4.6,
    reviews: 210,
    kategori: "Baru",
    image: "https://images.unsplash.com/photo-1578160112054-954a67602b88?q=80&w=774&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="bg-[#1a1a1a] min-h-screen text-white pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#2d2d2d] px-4 py-2 rounded-full border border-yellow-500/20">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
            <span className="text-yellow-500 text-xs font-bold tracking-widest uppercase">Pilihan No. 1 di Indonesia</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Cita Rasa <br />
            <span className="text-yellow-500 italic">Autentik</span> <br />
            Nusantara.
          </h1>
          
          <p className="text-gray-400 text-lg md:max-w-md">
            Nikmati kelezatan masakan tradisional Indonesia dengan bahan segar pilihan dan 
            resep warisan leluhur yang diantar langsung ke depan pintu Anda.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-full transition-all transform hover:scale-105">
              Pesan Sekarang
            </button>
            <button className="border border-gray-600 hover:border-yellow-500 hover:text-yellow-500 px-8 py-3 rounded-full transition-all font-medium">
              Lihat Menu
            </button>
          </div>

          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-800">
            <div className="flex -space-x-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gray-700 border-2 border-[#1a1a1a] flex items-center justify-center text-xs">
                    User
                </div>
              ))}
            </div>
            <div>
                 <p className="text-sm text-gray-400">
                    "Makan paling enak yang pernah saya coba!"<br />
                    <span className="text-yellow-500 font-bold">4.9/5</span> dari 10rb+ Pelanggan
                 </p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-yellow-500/20 blur-[100px] rounded-full"></div>
          <img 
            src="https://images.unsplash.com/photo-1578160112054-954a67602b88?q=80&w=774&auto=format&fit=crop" 
            alt="Nasi Goreng Spesial" 
            className="relative z-10 w-full rounded-3xl shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-500 border-4 border-white/5"
          />
          <div className="absolute bottom-10 -left-10 z-20 bg-[#2d2d2d]/90 backdrop-blur p-4 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4 animate-bounce">
             <div className="bg-yellow-500 p-2 rounded-lg text-black">
                 <Clock size={20} />
             </div>
             <div>
                 <p className="text-xs text-gray-400">Pengiriman</p>
                 <p className="text-sm font-bold">25 - 35 Menit</p>
             </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Kenapa Memilih Kami?</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Leaf className="text-yellow-500" size={32} />,
              title: "Bahan Segar Setiap Hari",
              desc: "Kami menggunakan bahan-bahan terbaik yang dipetik langsung dari pasar lokal setiap pagi untuk menjaga kesegaran rasa."
            },
            {
              icon: <div className="text-yellow-500 font-bold text-2xl">👨‍🍳</div>,
              title: "Koki Berpengalaman",
              desc: "Dimasak oleh ahli kuliner yang memahami rahasia bumbu tradisional nusantara secara turun temurun."
            },
            {
              icon: <Truck className="text-yellow-500" size={32} />,
              title: "Pengiriman Cepat",
              desc: "Layanan antar yang sigap memastikan makanan sampai di tangan Anda tetap hangat dan menggugah selera."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-[#1e1e1e] p-8 rounded-2xl border border-white/5 hover:border-yellow-500/30 transition-all">
              <div className="w-14 h-14 bg-[#2d2d2d] rounded-full flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Menu Section */}
      <section className="container mx-auto px-4 py-20 bg-[#151515]">
        <div className="flex justify-between items-center mb-12">
            <div>
               <h2 className="text-3xl font-bold mb-2">Menu Terpopuler</h2>
               <p className="text-gray-400">Pilihan hidangan yang paling dicintai oleh pelanggan kami.</p>
            </div>
            <button className="flex items-center gap-2 text-yellow-500 font-bold hover:gap-4 transition-all">
                Lihat Semua Menu <ArrowRight size={18} />
            </button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
            {MENUS.map(menu => (
                <CardMenu key={menu.id} menu={menu} />
            ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-3xl p-12 text-center text-black relative overflow-hidden">
             {/* Background Pattern */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             
             <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                 <h2 className="text-4xl font-bold">Siap Untuk Menikmati Hidangan Lezat?</h2>
                 <p className="text-lg font-medium opacity-80">
                    Daftar sekarang dan dapatkan promo gratis ongkir untuk pesanan pertama Anda! Masakan hangat langsung dari dapur kami.
                 </p>
                 <div className="flex justify-center gap-4 pt-4">
                     <button className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
                        Daftar Sekarang
                     </button>
                     <button className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                        Download App
                     </button>
                 </div>
             </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] border-t border-gray-800 text-gray-400 py-16 text-sm">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
                <div className="text-white font-bold text-2xl flex items-center gap-2">
                    <span>🍴</span> Warung Wuenak
                </div>
                <p>Membawa kehangatan dapur Indonesia ke meja makan Anda. Kami berkomitmen menyajikan keaslian rasa nusantara.</p>
                <div className="flex gap-4">
                    {/* Social Icons Placeholders */}
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-colors">S</div>
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-colors">F</div>
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-colors">I</div>
                </div>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6">Navigasi</h4>
                <ul className="space-y-3">
                    <li><a href="#" className="hover:text-yellow-500">Beranda</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Menu</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Promo</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Tentang Kami</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Hubungi Kami</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6">Layanan</h4>
                <ul className="space-y-3">
                    <li><a href="#" className="hover:text-yellow-500">Catering</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Membership</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Bantuan</a></li>
                    <li><a href="#" className="hover:text-yellow-500">Syarat & Ketentuan</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6">Langganan Newsletter</h4>
                <p className="mb-4">Dapatkan info promo menarik langsung di email Anda.</p>
                <div className="flex">
                    <input 
                        type="email" 
                        placeholder="Email Anda" 
                        className="bg-gray-800 rounded-l-lg px-4 py-2 w-full outline-none focus:ring-1 focus:ring-yellow-500"
                    />
                    <button className="bg-yellow-500 text-black px-4 rounded-r-lg hover:bg-yellow-600 transition-colors">
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 flex justify-between items-center text-xs">
            <p>&copy; 2026 Warung Wuenak. Hak Cipta Dilindungi.</p>
            <div className="flex gap-6">
                <a href="#">Kebijakan Privasi</a>
                <a href="#">Keamanan</a>
                <a href="#">Peta Situs</a>
            </div>
        </div>
      </footer>
    </div>
  );
}
