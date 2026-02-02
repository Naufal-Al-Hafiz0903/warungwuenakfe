import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/cart.store";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a]/90 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {/* Logo Icon / Text */}
          <div className="text-yellow-400 font-bold text-2xl flex items-center gap-1">
            <span>🍴</span> Warung Wuenak
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link to="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
          <Link to="/menu" className="hover:text-yellow-400 transition-colors">Menu</Link>
          <Link to="/promo" className="hover:text-yellow-400 transition-colors">Promo</Link>
          <Link to="/about" className="hover:text-yellow-400 transition-colors">Tentang Kami</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-gray-300 hover:text-yellow-400 transition-colors">
            <ShoppingBag size={24} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
              {useCartStore((state) => state.cart.reduce((acc, item) => acc + item.qty, 0))}
            </span>
          </Link>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-full transition-colors">
            Masuk
          </button>
        </div>
      </div>
    </nav>
  );
}
