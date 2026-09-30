import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as getLocale } from "next/root-params";
import { notFound } from "next/navigation";
import { routing } from "./routing";

const messages = {
  en: () => import("../messages/en.json"),
  az: () => import("../messages/az.json"),
  ru: () => import("../messages/ru.json"),
} as const;

export default getRequestConfig(async ({ locale }) => {
  let resolved = locale;

  if (!resolved) {
    resolved = await getLocale();
  }

  if (!hasLocale(routing.locales, resolved)) {
    notFound();
  }

  return {
    locale: resolved,
    messages: (await messages[resolved]()).default,
  };
});
