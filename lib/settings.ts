// Pengaturan tampilan situs yang bisa diubah lewat admin (disimpan di tab "pengaturan").
import {getAllPublic} from "./sheets";

/** Kunci pengaturan. Tambah kunci baru di sini kalau nanti ada pengaturan lain. */
export const SETTING_ABOUT_PHOTO = "tentang_foto";

/** Nilai satu pengaturan; string kosong jika belum diisi. */
export async function getSetting(key: string): Promise<string> {
  const rows = await getAllPublic("pengaturan");
  return rows.find((r) => r.kunci === key)?.nilai ?? "";
}
