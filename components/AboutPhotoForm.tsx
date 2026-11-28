"use client";

import {useActionState} from "react";
import {ImageInput} from "@/components/ImageInput";
import {SubmitButton} from "@/components/SubmitButton";
import type {FormState} from "@/lib/form-state";

export function AboutPhotoForm({
  action,
  currentPhoto,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  currentPhoto: string;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error && <p className="error-box">{state.error}</p>}

      <div>
        <label htmlFor="foto" className="label">
          {currentPhoto ? "Ganti foto" : "Pilih foto"}
        </label>
        <ImageInput id="foto" name="foto" />
        <p className="mt-1 text-xs text-slate-500">
          Disarankan foto landscape (mendatar), mis. foto bersama pengurus.
          Bagian tepi bisa terpotong sedikit.
        </p>
      </div>

      {currentPhoto && (
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" name="hapus" /> Hapus foto (kembali menampilkan
          logo)
        </label>
      )}

      <SubmitButton>Simpan</SubmitButton>
    </form>
  );
}
