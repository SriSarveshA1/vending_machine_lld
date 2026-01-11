export class BaseException extends Error {
  code: string;
  shortMessage: string;
  longMessage?: Record<string, unknown>;
  constructor(
    code: string,
    shortMessage: string,
    longMessage?: Record<string, unknown>
  ) {
    super(shortMessage);
    this.code = code;
    this.shortMessage = shortMessage;
    this.longMessage = longMessage;
  }
}
