import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-5 py-24 sm:px-8">
      <p className="text-xs tracking-[0.22em] text-signal uppercase">404</p>
      <h1 className="mt-4 max-w-xl font-display text-4xl leading-none tracking-tight sm:text-6xl">
        {t("title")}
      </h1>
      <Link href="/" className="mt-8 w-fit text-sm underline decoration-signal underline-offset-4">
        {t("back")}
      </Link>
    </main>
  );
}
