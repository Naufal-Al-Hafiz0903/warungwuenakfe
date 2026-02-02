## 2️⃣ Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### `tailwind.config.ts`

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
```

### `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 3️⃣ Install Library Utama

```bash
npm install \
zustand \
axios \
react-router-dom \
react-hot-toast \
clsx \
lucide-react
```

(TS sudah include type bawaan untuk sebagian besar library di atas)

---

## 4️⃣ Struktur Folder (TypeScript-Friendly)

```txt
src/
│
├── assets/
├── components/
│   ├── Navbar.tsx
│   ├── CardMenu.tsx
│
├── pages/
│   ├── Home.tsx
│   ├── Menu.tsx
│   ├── Cart.tsx
│   └── Checkout.tsx
│
├── store/
│   ├── cart.store.ts
│   └── auth.store.ts
│
├── services/
│   └── api.ts
│
├── types/
│   ├── menu.ts
│   ├── cart.ts
│   └── user.ts
│
├── routes/
│   └── AppRoutes.tsx
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## 5️⃣ Type Definition

### `src/types/menu.ts`

```ts
export interface Menu {
  id: number;
  nama: string;
  harga: number;
  gambar?: string;
}
```

### `src/types/cart.ts`

```ts
import { Menu } from "./menu";

export interface CartItem extends Menu {
  qty: number;
}
```

---

## 6️⃣ Zustand Store (Cart)

### `src/store/cart.store.ts`

```ts
import { create } from "zustand";
import { CartItem } from "../types/cart";
import { Menu } from "../types/menu";

interface CartState {
  cart: CartItem[];
  addToCart: (menu: Menu) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  addToCart: (menu) =>
    set((state) => {
      const existing = state.cart.find((i) => i.id === menu.id);

      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === menu.id ? { ...i, qty: i.qty + 1 } : i,
          ),
        };
      }

      return {
        cart: [...state.cart, { ...menu, qty: 1 }],
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((i) => i.id !== id),
    })),

  clearCart: () => set({ cart: [] }),
}));
```

---

## 7️⃣ Komponen Menu Card

### `src/components/CardMenu.tsx`

```tsx
import { Menu } from "../types/menu";
import { useCartStore } from "../store/cart.store";

interface Props {
  menu: Menu;
}

export default function CardMenu({ menu }: Props) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="border rounded-xl p-4 shadow">
      <h3 className="font-bold">{menu.nama}</h3>
      <p className="text-sm text-gray-600">Rp {menu.harga.toLocaleString()}</p>
      <button
        onClick={() => addToCart(menu)}
        className="mt-3 bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600"
      >
        Tambah
      </button>
    </div>
  );
}
```

---

## 8️⃣ Routing (TypeScript)

### `src/routes/AppRoutes.tsx`

```tsx
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import Cart from "../pages/Cart";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}
```

---

## 9️⃣ Axios Service

### `src/services/api.ts`

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
```

---
