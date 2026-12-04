import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { TopArtists } from "@/components/top-artists";
import { Link } from "@/i18n/navigation";
import { profile, projectMeta, projectOrder, skillGroups } from "@/lib/profile";

type Job = {
  role: string;
  company: string;
  period: string;
  stack: string;
  points: string[];
};

type Study = {
  period: string;
  degree: string;
  field: string;
  school: string;
};

export default async function HomePage() {
  const hero = await getTranslations("Hero");
  const stats = await getTranslations("Stats");
  const work = await getTranslations("Work");
  const projects = await getTranslations("Projects");
  const experience = await getTranslations("Experience");
  const skills = await getTranslations("Skills");
  const background = await getTranslations("Background");
  const football = await getTranslations("Football");
  const contact = await getTranslations("Contact");

  const jobs = experience.raw("jobs") as Job[];
  const studies = background.raw("studies") as Study[];
  const spoken = background.raw("spoken") as string[];

  const figures = [
    { value: stats("years"), label: stats("yearsLabel") },
    // { value: stats("score"), label: stats("scoreLabel") },
    // { value: stats("led"), label: stats("ledLabel") },
    // { value: stats("mentored"), label: stats("mentoredLabel") },
  ];

  const skillLabels = {
    core: skills("core"),
    state: skills("state"),
    tools: skills("tools"),
  } as const;

  const channels = [
    {
      label: contact("email"),
      href: `mailto:${profile.email}`,
      value: profile.email,
      external: false,
    },
    {
      label: contact("phone"),
      href: profile.phoneHref,
      value: profile.phoneDisplay,
      external: false,
    },
    {
      label: contact("github"),
      href: profile.github,
      value: profile.githubLabel,
      external: true,
    },
    {
      label: contact("linkedin"),
      href: profile.linkedin,
      value: profile.linkedinLabel,
      external: true,
    },
  ];

  return (
    <main>
      <section className="mx-auto grid w-full max-w-[1120px] items-end gap-12 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-12 md:pt-20 md:pb-24">
        <div className="md:col-span-7">
          <p className="hero-in text-xs tracking-[0.22em] text-mute uppercase">
            {hero("eyebrow")}
          </p>
          <div className="draw mt-4 h-px w-16 bg-signal" />
          <h1 className="hero-in delay-1 mt-6 max-w-[14ch] font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.94] tracking-[-0.03em]">
            {hero.rich("headline", {
              em: (chunks) => <em className="text-signal not-italic">{chunks}</em>,
            })}
          </h1>
          <p className="hero-in delay-2 mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            {hero("lede")}
          </p>
          <div className="hero-in delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="bg-signal px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {hero("ctaWork")}
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-bone"
            >
              {hero("ctaContact")}
            </a>
            <a
              href="/Nihad-Abbasov-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-bone"
            >
              {hero("ctaCv")}
            </a>
          </div>
        </div>
        <div className="hero-in delay-4 md:col-span-5">
          <div className="relative">
            <div className="slab absolute top-8 -right-3 bottom-0 left-8 bg-signal" aria-hidden />
            <div className="relative mr-5 mb-5 border border-line">
              <Portrait alt={hero("portraitAlt")} />
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-mute">
            <span className="size-1.5 bg-signal" aria-hidden />
            {hero("location")}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">{hero("status")}</p>
        </div>
      </section>

      <section className="border-y border-line" aria-label={stats("yearsLabel")}>
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-2 md:grid-cols-4">
          {figures.map((figure, index) => (
            <div
              key={figure.label}
              className={`px-5 py-6 sm:px-8 ${index % 2 === 0 ? "border-r border-line md:border-r" : ""} ${index < 2 ? "border-b border-line md:border-b-0" : ""} ${index === 2 ? "md:border-r md:border-line" : ""}`}
            >
              <p className="font-display text-3xl tracking-tight md:text-4xl">{figure.value}</p>
              <p className="mt-2 text-sm leading-snug text-mute">{figure.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* <section id="work" className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-signal uppercase">{work("index")}</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">{work("title")}</h2>
        </Reveal>
        <div className="mt-10 border-b border-line">
          {projectOrder.map((slug, index) => (
            <Link
              key={slug}
              href={`/work/${slug}`}
              className="group grid gap-3 border-t border-line py-7 transition-colors duration-200 hover:bg-signal hover:text-ink md:grid-cols-12 md:items-end md:gap-6 md:py-8 md:pr-2 md:pl-3"
            >
              <span className="font-display text-sm text-signal transition-colors group-hover:text-ink md:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="md:col-span-5">
                <span className="block font-display text-3xl leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 md:text-5xl">
                  {projects(`${slug}.title`)}
                </span>
              </span>
              <span className="text-sm text-mute transition-colors group-hover:text-ink md:col-span-3">
                {projects(`${slug}.kind`)}
              </span>
              <span className="flex items-center justify-between text-sm md:col-span-3 md:justify-end md:gap-4">
                <span className="text-mute transition-colors group-hover:text-ink">
                  {projectMeta[slug].domain}
                </span>
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section> */}

      <section id="experience" className="border-t border-line">
        <div className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-signal uppercase">
              {experience("index")}
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
              {experience("title")}
            </h2>
          </Reveal>
          <div className="mt-12">
            {jobs.map((job) => (
              <article key={job.company + job.period} className="border-t border-line py-10">
                <div className="grid gap-6 md:grid-cols-12">
                  <p className="text-sm text-mute md:col-span-3">{job.period}</p>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-2xl tracking-tight md:text-3xl">{job.role}</h3>
                    <p className="mt-1 text-mute">{job.company}</p>
                    <ul className="mt-6 space-y-3">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3 leading-relaxed">
                          <span className="mt-2.5 size-1.5 shrink-0 bg-signal" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm tracking-wide text-mute">{job.stack}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-signal uppercase">{skills("index")}</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
              {skills("title")}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="text-xs tracking-[0.18em] text-mute uppercase">
                  {skillLabels[group.id]}
                </h3>
                <ul className="mt-4 space-y-2 text-lg">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid w-full max-w-[1120px] gap-16 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-signal uppercase">
              {background("index")}
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-tight">
              {background("education")}
            </h2>
            <div className="mt-8 space-y-8">
              {studies.map((study) => (
                <article key={study.school}>
                  <p className="text-sm text-mute">{study.period}</p>
                  <h3 className="mt-2 font-display text-2xl tracking-tight">
                    {study.degree}
                    <span className="text-signal"> · </span>
                    {study.field}
                  </h3>
                  <p className="mt-2 leading-relaxed text-mute">{study.school}</p>
                </article>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-4xl tracking-tight md:mt-10">
              {background("languages")}
            </h2>
            <ul className="mt-8 space-y-3 text-lg">
              {spoken.map((language) => (
                <li key={language} className="border-t border-line pt-3">
                  {language}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid w-full max-w-[1120px] items-end gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
          <div className="md:col-span-6">
            <div className="draw flex h-2 w-28" aria-hidden>
              <span className="h-full flex-1 bg-[#004D98]" />
              <span className="h-full flex-1 bg-[#A50044]" />
            </div>
            <p className="mt-6 font-display text-[clamp(4.5rem,12vw,8.5rem)] leading-[0.82] tracking-[-0.045em]">
              Barça
            </p>
            <a
              href="https://www.fcbarcelona.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm text-mute transition-colors hover:text-bone"
            >
              fcbarcelona.com
            </a>
          </div>
          <div className="md:col-span-6">
            <Reveal>
              <p className="text-xs tracking-[0.22em] text-signal uppercase">{football("index")}</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
                {football("title")}
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">{football("lede")}</p>
              <p className="mt-6 max-w-md text-lg leading-relaxed">{football("fan")}</p>
              <p className="mt-6 text-xs tracking-[0.22em] text-mute uppercase">{football("motto")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <TopArtists />
      </Suspense>

      <section id="contact" className="border-t border-line">
        <div className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-signal uppercase">{contact("index")}</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
              {contact("title")}
            </h2>
            <p className="mt-4 max-w-md text-mute">{contact("line")}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 block max-w-full font-display text-[clamp(1.35rem,4vw,3rem)] leading-[1.05] tracking-tight break-all underline decoration-signal decoration-2 underline-offset-[6px] hover:text-signal"
            >
              {profile.email}
            </a>
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {channels.map((channel) => (
              <li key={channel.label} className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline">
                <span className="text-xs tracking-[0.18em] text-mute uppercase sm:col-span-3">
                  {channel.label}
                </span>
                <a
                  href={channel.href}
                  className="break-all hover:text-signal sm:col-span-9"
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
