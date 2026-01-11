import { LineItem } from "../entities/lineItem";
import { Transaction } from "../entities/transaction";

export interface IVendingMachineState {
  // Defines the operations that each of the states will perform and handle
  startTransaction(): Transaction;
  cancelTransaction(transaction?: Transaction): void;
  getBuyingInput(lineItems?: Array<LineItem>, transaction?: Transaction): void; // This will reserve the items and updates its quantities
  processPayment(transaction?: Transaction): void; // If this is success(we move the state to DISPENSE_ITEMS and its a successfull transaction, or else we roll back to IDLE state, and cancel the transaction)
  dispenseItems(transaction?: Transaction): void;
}
