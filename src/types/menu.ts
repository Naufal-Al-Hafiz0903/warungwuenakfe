export interface Menu {
  id: number;
  nama: string;
  harga: number;
  rating: number;
  reviews: number;
  kategori: "Terlaris" | "Baru" | null;
  image: string;
}
