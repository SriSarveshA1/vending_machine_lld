import { LineItem } from "../../entities/lineItem";
import { Transaction } from "../../entities/transaction";
import { VendingMachine } from "../../entities/vendingMachine";
import { VendingMachineStates } from "../../enums/vendingMachineStates";
import { InvalidStateException } from "../../exceptions/customException";
import { IVendingMachineState } from "../../interfaces/vendingMachineState";
import { TransactionService } from "../../services/impl/transactionService";
import { ITransactionService } from "../../services/interfaces/interface";

export class IdleState implements IVendingMachineState {
  transactionService: ITransactionService;
  vendingMachine: VendingMachine;
  constructor(vendingMachine: VendingMachine) {
    this.vendingMachine = vendingMachine;
    this.transactionService = new TransactionService(); // Ideally we will be using the transaction service passed in the constructor
  }
  startTransaction(): Transaction {
    const transaction = this.transactionService.createTransaction(
      this.vendingMachine
    );
    // We will do a state transition, ideally we should have used chain of responsibility pattern to move from one state to another
    this.vendingMachine.state = VendingMachineStates.RECEIVE_USER_INPUT;
    return transaction;
  }
  cancelTransaction(transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to cancel the transaction when  system is idle",
      {
        currentState: VendingMachineStates.IDLE,
      }
    );
  }
  getBuyingInput(lineItems?: Array<LineItem>, transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to do buying input when  system is idle",
      {
        currentState: VendingMachineStates.IDLE,
      }
    );
  }
  processPayment(transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to do process payment when  system is idle",
      {
        currentState: VendingMachineStates.IDLE,
      }
    );
  }
  dispenseItems(transaction?: Transaction): void {
    throw new InvalidStateException(
      "Trying to do dispense items when  system is idle",
      {
        currentState: VendingMachineStates.IDLE,
      }
    );
  }
}
