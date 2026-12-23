export class R {
  #db: any;
  constructor(private readonly deps: any) {}
  a(db: any) {
    return [db.raw.get({}), this.deps.db.raw.delete({}), this.#db.raw.query({})];
  }
}
