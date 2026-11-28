"use server";

import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {requireWriter} from "@/lib/auth";
import {create, getAll, update} from "@/lib/sheets";
import {deleteImage, uploadImage} from "@/lib/upload";
import {SETTING_ABOUT_PHOTO} from "@/lib/settings";
import type {FormState} from "@/lib/form-state";

/** Simpan (atau hapus) foto bagian "Tentang Kami" di Beranda. */
export async function saveAboutPhoto(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireWriter();

  const file = fd.get("foto");
  const remove = fd.get("hapus") === "on";
  const hasFile = file instanceof File && file.size > 0;

  if (!hasFile && !remove) return {error: "Pilih foto terlebih dahulu."};

  const existing = (await getAll("pengaturan")).find(
    (r) => r.kunci === SETTING_ABOUT_PHOTO,
  );
  const old = existing?.nilai ?? "";

  let nilai = "";
  if (hasFile) {
    try {
      nilai = await uploadImage(file, "tentang");
    } catch (e) {
      return {error: (e as Error).message};
    }
  }

  if (existing)
    await update("pengaturan", existing.id, {
      kunci: SETTING_ABOUT_PHOTO,
      nilai,
    });
  else await create("pengaturan", {kunci: SETTING_ABOUT_PHOTO, nilai});

  if (old && old !== nilai) await deleteImage(old);

  revalidatePath("/");
  revalidatePath("/pengaturan");
  redirect("/pengaturan?saved=1");
}
