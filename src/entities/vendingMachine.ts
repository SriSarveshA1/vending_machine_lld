import { VendingMachineStates } from "../enums/vendingMachineStates";

export class VendingMachine {
  private _id: string;
  public get id(): string {
    return this._id;
  }
  public set id(value: string) {
    this._id = value;
  }

  private _state: VendingMachineStates;
  public get state(): VendingMachineStates {
    return this._state;
  }
  public set state(value: VendingMachineStates) {
    this._state = value;
  }

  constructor(id: string, state: VendingMachineStates) {
    this._id = id;
    this._state = state;
  }
}
