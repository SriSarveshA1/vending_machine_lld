import { Item } from "../../entities/item";
import { LineItem } from "../../entities/lineItem";
import { Transaction } from "../../entities/transaction";
import { ItemsNotAvailable } from "../../exceptions/customException";
import { IInventoryService } from "../interfaces/interface";

export class InventoryService implements IInventoryService {
  inventoryMap: Record<string, Item>;
  constructor() {
    this.inventoryMap = {};
  }

  loadItems(items: Array<Item>): void {
    for (let item of items) {
      this.inventoryMap[item.code] = item;
    }
  }

  checkForAvailability(
    transaction: Transaction,
    lineItems: Array<LineItem>
  ): boolean {
    // 1. Check whether if all the all the lineItems set quantity are present for each of the item
    // we derive availableQuantity = totalQuantity - reservedQuantity
    // 2. If for each item availableQuantity> quantity then its true
    // 3. else false
    let isAllItemsAvailable = true;
    for (let lineItem of lineItems) {
      const availableQuantity =
        lineItem.item.totalQuantity - lineItem.item.reservedQuantity;
      if (availableQuantity < lineItem.quantity) {
        isAllItemsAvailable = false;
        break;
      }
    }
    return isAllItemsAvailable;
  }

  reserve(transaction: Transaction, lineItems: Array<LineItem>): void {
    if (!this.checkForAvailability(transaction, lineItems)) {
      throw new ItemsNotAvailable("Some of the given items are not available");
    }
    // Iterate each lineItem and go that item and add the quantity
    for (let lineItem of lineItems) {
      lineItem.item.reservedQuantity += lineItem.quantity;
      lineItem.item.totalQuantity -= lineItem.quantity;
    }
  }

  allocate(transaction: Transaction): void {
    const lineItems = transaction.lineItems;

    // This is like give the reserved quanties to the user, so remove the
    // quantities which was reservered for an item

    for (let lineItem of lineItems) {
      lineItem.item.reservedQuantity -= lineItem.quantity; // Remove it from reserved and give it to user
    }
  }

  rollBack(transaction: Transaction): void {
    const lineItems = transaction.lineItems;

    // Take the quantities set in the reserved
    // And the quantities set back to the total quantities
    for (let lineItem of lineItems) {
      lineItem.item.reservedQuantity -= lineItem.quantity; // Remove it from reserved
      lineItem.item.totalQuantity += lineItem.quantity; // Give it back to the user
    }
  }

  getItemById(itemId: string): Item {
    return this.inventoryMap[itemId];
  }
}
