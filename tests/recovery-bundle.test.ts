import { afterEach, it, expect } from "vitest";
import { mkdtemp, mkdir, rm, writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { createDatabase, type Database } from "../src/server/database";
import { exportDatabase, restoreDatabase } from "../src/server/backup";
import { createRecoveryBundle, readRecoveryBundle } from "../src/server/recovery-bundle";
let root: string | undefined;
const handles: Database[] = [];
afterEach(async () => {
  for (const db of handles.splice(0)) await db.close();
  if (root && root.startsWith(resolve(".local/.data/recovery-test-")))
    await rm(root, { recursive: true, force: true });
  root = undefined;
});
it("round-trips object bytes and relational media metadata and refuses corruption", async () => {
  await mkdir(".local/.data", { recursive: true });
  root = await mkdtemp(resolve(".local/.data/recovery-test-"));
  const source = await createDatabase({ url: "", sqlitePath: resolve(root, "source.sqlite") });
  handles.push(source);
  const id = randomUUID(),
    bytes = Buffer.from("synthetic recovery object");
  await source.execute(
    "INSERT INTO media(id,object_key,url,storage,width,height,bytes,content_type,alt,owner,created_at,state) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
    [
      id,
      id + ".webp",
      "/api/media/" + id + ".webp",
      "local",
      1,
      1,
      bytes.length,
      "image/webp",
      "Example",
      "test",
      "2026-10-14T00:00:00.000Z",
      "active",
    ],
  );
  const snapshot = await exportDatabase(source),
    directory = resolve(root, "bundle");
  await createRecoveryBundle(snapshot, directory, async () => bytes);
  const bundle = await readRecoveryBundle(directory);
  expect(bundle.objects.get(id)).toEqual(bytes);
  const target = await createDatabase({
    url: "",
    sqlitePath: resolve(root, "target.sqlite"),
    autoMigrate: false,
  });
  handles.push(target);
  await restoreDatabase(target, bundle.backup);
  expect((await exportDatabase(target)).payload.tables).toEqual(snapshot.payload.tables);
  await writeFile(resolve(directory, id + ".webp"), Buffer.from("corrupt"));
  await expect(readRecoveryBundle(directory)).rejects.toThrow("checksum");
});
it("refuses a manifest containing a traversal filename", async () => {
  await mkdir(".local/.data", { recursive: true });
  root = await mkdtemp(resolve(".local/.data/recovery-test-"));
  const db = await createDatabase({ url: "", sqlitePath: resolve(root, "source.sqlite") });
  handles.push(db);
  const directory = resolve(root, "bundle");
  await createRecoveryBundle(await exportDatabase(db), directory, async () => Buffer.alloc(0));
  const manifest = JSON.parse(await readFile(resolve(directory, "manifest.json"), "utf8"));
  manifest.objects = [{ id: randomUUID(), file: "../secret", bytes: 0, checksum: "0".repeat(64) }];
  await writeFile(resolve(directory, "manifest.json"), JSON.stringify(manifest));
  await expect(readRecoveryBundle(directory)).rejects.toThrow("inventory");
});
