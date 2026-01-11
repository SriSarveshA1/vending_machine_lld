import { LineItem } from "../../entities/lineItem";
import { Transaction } from "../../entities/transaction";
import { VendingMachine } from "../../entities/vendingMachine";
import { VendingMachineStates } from "../../enums/vendingMachineStates";
import { InvalidStateException } from "../../exceptions/customException";
import { IVendingMachineState } from "../../interfaces/vendingMachineState";
import { TransactionService } from "../../services/impl/transactionService";
import {
  IInventoryService,
  ITransactionService,
} from "../../services/interfaces/interface";

export class ReceiveUserInputState implements IVendingMachineState {
  transactionService: ITransactionService;
  vendingMachine: VendingMachine;
  inventoryService: IInventoryService;
  constructor(
    vendingMachine: VendingMachine,
    inventoryService: IInventoryService
  ) {
    this.vendingMachine = vendingMachine;
    this.inventoryService = inventoryService;
    this.transactionService = new TransactionService(); // Ideally we will be using the transaction service passed in the constructor
  }
  startTransaction(): Transaction {
    throw new InvalidStateException(
      "Trying to do start transaction when system is in Receive user input state",
      {
        currentState: VendingMachineStates.RECEIVE_USER_INPUT,
      }
    );
  }
  cancelTransaction(transaction?: Transaction): void {
    if (!transaction) {
      // Need to have custom exception
      throw new Error(
        "No transaction is passed while cancelling the transaction"
      );
    }
    // We will cancel the transaction and also move the system to the IDLE state again
    this.vendingMachine.state = VendingMachineStates.IDLE;
    this.inventoryService.rollBack(transaction);
    this.transactionService.rollBackTransaction(transaction);
  }
  getBuyingInput(lineItems?: Array<LineItem>, transaction?: Transaction): void {
    if (!transaction || !lineItems) {
      // Need to have custom exception
      throw new Error(
        "No transaction is passed while cancelling the transaction or empty line items is passed"
      );
    }
    // We will try to check for availablity, if its available, we go head or else throw error
    if (!this.inventoryService.checkForAvailability(transaction, lineItems)) {
      throw new Error("Items selected are not available");
    }

    this.inventoryService.reserve(transaction, lineItems);
  }
  processPayment(transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to do process payment when system is in Receive user input state",
      {
        currentState: VendingMachineStates.RECEIVE_USER_INPUT,
      }
    );
  }
  dispenseItems(transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to do dispense items when  system is in Receive user input state",
      {
        currentState: VendingMachineStates.RECEIVE_USER_INPUT,
      }
    );
  }
}
