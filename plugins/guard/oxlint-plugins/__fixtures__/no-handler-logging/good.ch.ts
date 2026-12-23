export class A {
  constructor(private readonly deps: any) {}
  execute() {
    return this.deps.repo.log.find();
  }
}
