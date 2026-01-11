import { CommonUtils } from "../common/utils/utils";
import { TransactionStatus } from "../enums/vendingMachineStates";
import { LineItem } from "./lineItem";
import { VendingMachine } from "./vendingMachine";

export class Transaction {
  id: string;
  lineItems: Array<LineItem>;
  status: TransactionStatus;
  vendingMachine: VendingMachine;

  constructor(vendingMachine: VendingMachine) {
    this.id = CommonUtils.generateUuid();
    this.lineItems = [];
    this.vendingMachine = vendingMachine;
    this.status = TransactionStatus.OPEN;
  }

  //Todo: We will have getters and setters and method to add to lineItems
}
