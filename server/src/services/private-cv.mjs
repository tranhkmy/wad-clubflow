import { lstat, open, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';

const storageKey = /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.pdf$/;

// Only use after the repository has authorized the caller and returned a stored key.
export async function openPrivateCv(uploadDir, key) {
  if (typeof key !== 'string' || !storageKey.test(key)) return null;
  let handle;
  try {
    const root = resolve(await realpath(uploadDir), 'clubflow');
    const directory = await lstat(root);
    if (!directory.isDirectory() || directory.isSymbolicLink()) return null;
    const realRoot = await realpath(root);
    const relativeKey = key.startsWith('clubflow/') ? key.slice('clubflow/'.length) : key;
    const file = await realpath(resolve(realRoot, relativeKey));
    const pathFromRoot = relative(realRoot, file);
    if (
      !pathFromRoot ||
      isAbsolute(pathFromRoot) ||
      pathFromRoot === '..' ||
      pathFromRoot.startsWith(`..${sep}`)
    )
      return null;
    if (!(await lstat(file)).isFile()) return null;
    handle = await open(file, 'r');
    const info = await handle.stat();
    if (!info.isFile()) {
      await handle.close();
      return null;
    }
    return { handle, size: info.size };
  } catch (error) {
    await handle?.close();
    if (['ENOENT', 'ENOTDIR', 'ELOOP'].includes(error.code)) return null;
    throw error;
  }
}
