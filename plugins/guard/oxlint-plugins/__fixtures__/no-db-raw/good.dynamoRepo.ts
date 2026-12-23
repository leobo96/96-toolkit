export class R {
  constructor(private readonly deps: any) {}
  a(row: any) {
    return [this.deps.db.get({}), row.raw];
  }
}
