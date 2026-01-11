export class Item {
  // Todo: we need to have seperate methods for updating the total quantity and the reserved quantities which will have basic
  // validaitons along with it

  private _name: string;
  public get name(): string {
    return this._name;
  }
  public set name(value: string) {
    this._name = value;
  }

  private _code: string; // which will be unique across the table
  public get code(): string {
    return this._code;
  }
  public set code(value: string) {
    this._code = value;
  }

  private _totalQuantity: number;
  public get totalQuantity(): number {
    return this._totalQuantity;
  }
  public set totalQuantity(value: number) {
    this._totalQuantity = value;
  }

  private _reservedQuantity: number;
  public get reservedQuantity(): number {
    return this._reservedQuantity;
  }
  public set reservedQuantity(value: number) {
    this._reservedQuantity = value;
  }

  constructor(
    name: string,
    code: string,
    totalQuantity: number,
    reservedQuantity: number
  ) {
    this._name = name;
    this._code = code;
    this._totalQuantity = totalQuantity;
    this._reservedQuantity = reservedQuantity;
  }
}
