export class Q {
  constructor(private readonly auditLogger: any) {}
  handle() {
    this.auditLogger.log("info", "x");
  }
}
