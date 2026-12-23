export class R {
  constructor(private readonly deps: any) {}
  a(db: any) {
    const { raw } = this.deps.db;
    return [this.deps.client_db.raw.put({}), this.deps.userDb.raw.get({}), db!.raw, db["raw"], raw];
  }
}
