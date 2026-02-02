import type { Menu } from "./menu";

export interface CartItem extends Menu {
  qty: number;
}
