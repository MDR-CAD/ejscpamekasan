import {redirect} from "next/navigation";
import {requireUser} from "@/lib/auth";
import {getAll} from "@/lib/sheets";
import {canWrite} from "@/lib/schema";
import {SETTING_ABOUT_PHOTO} from "@/lib/settings";
import {AboutPhotoForm} from "@/components/AboutPhotoForm";
import {saveAboutPhoto} from "./actions";

export const metadata = {title: "Pengaturan"};

export default async function PengaturanPage({
  searchParams,
}: {
  searchParams: Promise<{saved?: string}>;
}) {
  const user = await requireUser();
  if (!canWrite(user.role)) redirect("/dashboard");

  const {saved} = await searchParams;
  const photo =
    (await getAll("pengaturan")).find((r) => r.kunci === SETTING_ABOUT_PHOTO)
      ?.nilai ?? "";

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1>

      <section className="card max-w-2xl space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Foto bagian “Tentang Kami”
          </h2>
          <p className="text-sm text-slate-500">
            Foto ini tampil di Beranda, di samping penjelasan organisasi. Kalau
            dikosongkan, yang tampil adalah logo.
          </p>
        </div>

        {saved && (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Tersimpan. Beranda sudah diperbarui.
          </p>
        )}

        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt="Foto saat ini"
            className="aspect-5/4 w-full max-w-sm rounded-xl object-cover"
          />
        ) : (
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-500">
            Belum ada foto. Saat ini Beranda menampilkan logo.
          </p>
        )}

        <AboutPhotoForm action={saveAboutPhoto} currentPhoto={photo} />
      </section>
    </div>
  );
}
