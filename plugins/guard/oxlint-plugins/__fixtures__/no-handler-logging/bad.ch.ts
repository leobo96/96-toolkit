export class A {
  constructor(private readonly deps: any) {}
  execute(logger: any) {
    this.deps.logger.log("info", "x");
    logger.error("y");
    console.info("z");
  }
}
