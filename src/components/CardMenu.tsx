import type { Menu } from "@/types/menu";
import { Star, ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/cart.store";
import toast from "react-hot-toast";

interface Props {
  menu: Menu;
}

export default function CardMenu({ menu }: Props) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(menu);
    toast.success(`Ditambahkan: ${menu.nama}`);
  };

  return (
    <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden border border-white/5 hover:border-yellow-500/50 transition-all group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={menu.image} 
          alt={menu.nama} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {menu.kategori && (
          <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
            {menu.kategori}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-white">{menu.nama}</h3>
          <p className="text-yellow-400 font-bold">
            Rp {menu.harga.toLocaleString("id-ID")}
          </p>
        </div>
        
        <div className="flex items-center gap-1 text-sm text-gray-400 mb-4">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-white">{menu.rating}</span>
          <span>({menu.reviews}+)</span>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full bg-[#2a2a2a] hover:bg-yellow-500 hover:text-black text-white py-2 rounded-lg flex items-center justify-center gap-2 transition-all font-medium"
        >
          <ShoppingBag size={18} />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}
