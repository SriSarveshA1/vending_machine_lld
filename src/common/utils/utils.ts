export class CommonUtils {
  static generateUuid(): string {
    return crypto.randomUUID();
  }
}
