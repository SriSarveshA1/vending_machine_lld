import { LineItem } from "../../entities/lineItem";
import { Transaction } from "../../entities/transaction";
import { VendingMachine } from "../../entities/vendingMachine";
import { TransactionStatus } from "../../enums/vendingMachineStates";
import { ITransactionService } from "../interfaces/interface";

export class TransactionService implements ITransactionService {
  transactionMap: Record<string, Transaction>;
  constructor() {
    this.transactionMap = {};
  }
  createTransaction(vendingMachine: VendingMachine): Transaction {
    const transaction = new Transaction(vendingMachine);
    this.transactionMap[transaction.id] = transaction;
    return transaction;
  }

  addItemsInTransaction(transaction: Transaction, item: LineItem): void {
    transaction.lineItems.push(item);
  }

  getTransactionById(id: string): Transaction {
    return this.transactionMap[id];
  }

  commitTransaction(transaction: Transaction): void {
    transaction.status = TransactionStatus.COMPLETED;
  }
  rollBackTransaction(transaction: Transaction): void {
    transaction.status = TransactionStatus.STOPPED;
  }
}
