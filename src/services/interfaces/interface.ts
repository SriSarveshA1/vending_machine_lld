import { Item } from "../../entities/item";
import { LineItem } from "../../entities/lineItem";
import { Transaction } from "../../entities/transaction";
import { VendingMachine } from "../../entities/vendingMachine";

export interface ITransactionService {
  createTransaction(vendingMachine: VendingMachine): Transaction;
  addItemsInTransaction(transaction: Transaction, item: LineItem): void;
  commitTransaction(transaction: Transaction): void;
  rollBackTransaction(transaction: Transaction): void;
  getTransactionById(id: string): Transaction;
}

export interface IInventoryService {
  loadItems(items: Array<Item>): void;
  checkForAvailability(
    transaction: Transaction,
    lineItems: Array<LineItem>
  ): boolean;
  reserve(transaction: Transaction, lineItems: Array<LineItem>): void;
  allocate(transaction: Transaction): void; // We remove the reserved quantities from total quantities
  rollBack(transaction: Transaction): void; // We will add the reserved quantities back to the totalQuantities
  getItemById(itemId: string): Item;
}
