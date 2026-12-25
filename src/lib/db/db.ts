import type { DBSchema } from "idb";
import { clearStores } from "./mutations.ts";
import { createDBOpener } from "./open.ts";
import type { FuelEntry, ScanJob } from "./types.ts";

export interface TankzettelSchema extends DBSchema {
  entries: {
    key: string;
    value: FuelEntry;
    indexes: { byDate: string };
  };
  scanQueue: {
    key: string;
    value: ScanJob;
  };
}

// Alias for the web-base storage template's owned barrel (src/lib/db/index.ts),
// which re-exports the schema under this name.
export type AppSchema = TankzettelSchema;

export const getDB = createDBOpener<TankzettelSchema>({
  // Never rename: a new name starts every user with an empty database.
  name: "tankzettel",
  version: 1,
  upgrade(db, oldVersion) {
    // The migration ladder. Never edit a step that has shipped: bump `version`
    // and add a new `if (oldVersion < N)` below the last one.
    if (oldVersion < 1) {
      const store = db.createObjectStore("entries", { keyPath: "id" });
      store.createIndex("byDate", "date");
      db.createObjectStore("scanQueue", { keyPath: "id" });
    }
  },
});

/** Test helper: wipe all stores in the current DB. */
export async function clearAll(): Promise<void> {
  await clearStores(await getDB());
}

export { notifyMutation } from "./mutations.ts";
