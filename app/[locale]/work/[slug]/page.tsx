import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { isProjectSlug, projectMeta, projectOrder, type ProjectSlug } from "@/lib/profile";

type ProjectCopy = {
  title: string;
  kind: string;
  summary: string;
  role: string;
  company: string;
  period: string;
  body: string[];
  outcome: string;
};

export function generateStaticParams() {
  return projectOrder.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isProjectSlug(slug)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Projects" });
  const title = t(`${slug}.title`);
  const description = t(`${slug}.summary`);

  return {
    title,
    description,
    alternates: {
      languages: {
        en: `/en/work/${slug}`,
        az: `/az/work/${slug}`,
        ru: `/ru/work/${slug}`,
      },
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;

  if (!isProjectSlug(slug)) {
    notFound();
  }

  const projects = await getTranslations("Projects");
  const copy = projects.raw(slug) as ProjectCopy;
  const t = await getTranslations("Case");
  const meta = projectMeta[slug];
  const index = projectOrder.indexOf(slug);
  const nextSlug = projectOrder[(index + 1) % projectOrder.length] as ProjectSlug;

  const facts = [
    { label: t("role"), value: copy.role },
    { label: t("company"), value: copy.company },
    { label: t("period"), value: copy.period },
    { label: t("stack"), value: meta.stack.join(" / ") },
  ].filter((fact) => fact.value);

  return (
    <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 py-12 sm:px-8 md:py-16">
      <Link
        href="/#work"
        className="text-sm text-mute transition-colors hover:text-bone"
      >
        ← {t("back")}
      </Link>

      <p className="mt-10 font-display text-sm text-signal">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h1 className="mt-3 max-w-[12ch] font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.04em]">
        {copy.title}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-mute">{copy.kind}</p>

      <div className="mt-10">
        <a
          href={meta.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-signal px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          {t("visit")}
          <span aria-hidden>↗</span>
        </a>
        <p className="mt-3 text-sm text-mute">{meta.domain}</p>
      </div>

      {meta.image ? (
        <figure className="mt-14 border border-line">
          <Image
            src={meta.image.src}
            alt={projects(`${slug}.imageAlt`)}
            width={meta.image.width}
            height={meta.image.height}
            priority
            className="h-auto w-full"
          />
        </figure>
      ) : null}

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed">
            {copy.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {copy.outcome ? (
            <div className="mt-10 border-l-2 border-signal pl-5">
              <p className="text-xs tracking-[0.18em] text-signal uppercase">{t("outcome")}</p>
              <p className="mt-3 text-xl leading-snug">{copy.outcome}</p>
            </div>
          ) : null}
        </div>
        <aside className="md:col-span-5 md:sticky md:top-28 md:self-start">
          <dl>
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-line py-4">
                <dt className="text-xs tracking-[0.18em] text-mute uppercase">{fact.label}</dt>
                <dd className="mt-2 leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <Link
        href={`/work/${nextSlug}`}
        className="group mt-20 flex items-end justify-between gap-6 border-t border-line py-8"
      >
        <span>
          <span className="block text-xs tracking-[0.18em] text-mute uppercase">{t("next")}</span>
          <span className="mt-2 block font-display text-3xl tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 md:text-5xl">
            {projects(`${nextSlug}.title`)}
          </span>
        </span>
        <span aria-hidden className="pb-1 text-2xl transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </main>
  );
}
