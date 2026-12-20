import { constants } from "node:fs";
import { open } from "node:fs/promises";

/**
 * Open a regular file once with O_NOFOLLOW (where supported) and enforce both
 * file-type and byte-size limits against the open descriptor to prevent TOCTOU
 * races between stat()/lstat() and readFile().
 */
export async function readRegularFile(
  path: string,
  maximum: number,
  message = "Unsafe or oversized file",
): Promise<Buffer> {
  const flags = constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0);
  const handle = await open(path, flags);
  try {
    const info = await handle.stat();
    if (!info.isFile() || info.size > maximum) throw new Error(message);
    const chunks: Buffer[] = [];
    const scratch = Buffer.allocUnsafe(Math.min(64 * 1024, Math.max(1, maximum + 1)));
    let total = 0;
    while (true) {
      const { bytesRead } = await handle.read(scratch, 0, scratch.length, null);
      if (bytesRead === 0) break;
      total += bytesRead;
      if (total > maximum) throw new Error(message);
      chunks.push(Buffer.from(scratch.subarray(0, bytesRead)));
    }
    return Buffer.concat(chunks, total);
  } finally {
    await handle.close();
  }
}
