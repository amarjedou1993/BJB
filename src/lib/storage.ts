import "server-only";
import { createReadStream } from "node:fs";
import { mkdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";

/**
 * Where uploaded files live. On this computer they go to .storage/ (git ignores it).
 * At go-live the same two functions will write to Cloudflare R2 instead.
 */
const ROOT = path.resolve(process.env.STORAGE_DIR ?? ".storage");

export const MAX_UPLOAD = 50 * 1024 * 1024;

function safeName(name: string) {
  return name.replace(/[^\p{L}\p{N}._ -]+/gu, "_").slice(-120) || "file";
}

/** Saves a file and returns its storage key. */
export async function putFile(file: File, prefix: string) {
  const key = `${prefix}/${randomUUID()}-${safeName(file.name)}`;
  const full = path.join(ROOT, key);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, Buffer.from(await file.arrayBuffer()));
  return key;
}

/** Opens a stored file for download, or null if it is missing. */
export async function openFile(key: string) {
  const full = path.join(ROOT, key);
  if (!full.startsWith(ROOT + path.sep)) return null;
  try {
    const s = await stat(full);
    return { size: s.size, body: Readable.toWeb(createReadStream(full)) as ReadableStream };
  } catch {
    return null;
  }
}

/** Where a stored file is on disk, or null for a key outside storage. */
export function filePath(key: string) {
  const full = path.join(ROOT, key);
  return full.startsWith(ROOT + path.sep) ? full : null;
}

/** Size of a stored file in bytes, or null if it is missing. */
export async function statFile(key: string) {
  const full = filePath(key);
  if (!full) return null;
  try {
    return (await stat(full)).size;
  } catch {
    return null;
  }
}

/** Deletes a stored file. A file that is already gone is not an error. */
export async function removeFile(key: string) {
  const full = path.join(ROOT, key);
  if (!full.startsWith(ROOT + path.sep)) return;
  await rm(full, { force: true });
}
