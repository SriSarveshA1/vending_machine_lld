import { BaseException } from "./baseException";

export class InvalidStateException extends BaseException {
  constructor(shortMessage: string, longMessage?: Record<string, unknown>) {
    super("INVALID_STATE", shortMessage, longMessage);
  }
}

export class ItemsNotAvailable extends BaseException {
  constructor(shortMessage: string, longMessage?: Record<string, unknown>) {
    super("ITEMS_NOT_AVAILABLE", shortMessage, longMessage);
  }
}
