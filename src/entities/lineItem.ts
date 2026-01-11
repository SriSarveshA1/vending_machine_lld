import { Item } from "./item";

export class LineItem {
  // This will be used with transaction
  item: Item;
  quantity: number; // This will tell how much quantity we want to reserve
  constructor(item: Item, quantity: number) {
    this.item = item;
    this.quantity = quantity;
  }
}
