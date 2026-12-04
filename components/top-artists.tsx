import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/reveal";
import { getTopArtists } from "@/lib/spotify";

export async function TopArtists() {
  const artists = await getTopArtists();
  if (artists.length === 0) return null;

  const t = await getTranslations("Listening");

  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-signal uppercase">{t("index")}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl tracking-tight md:text-5xl">{t("title")}</h2>
            {/* <p className="text-sm text-mute">{t("range")}</p> */}
          </div>
          <p className="mt-4 max-w-md text-mute">{t("lede")}</p>
        </Reveal>
        <ul className="mt-12 grid grid-cols-4 lg:grid-cols-8 xl:grid-cols-8 gap-x-5 gap-y-10 sm:grid-cols-4">
          {artists.map((artist, index) => (
            <li key={artist.id}>
              <a
                href={artist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <span className="relative block aspect-square overflow-hidden bg-panel rounded-xl">
                  {artist.image ? (
                    <Image
                      src={artist.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, 240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04] group-hover:rotate-5"
                    />
                  ) : null}
                  <span className="absolute top-3 left-3 bg-ink/85 px-1.5 py-0.5 font-display text-xs text-signal rounded-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-3 block font-display text-sm leading-tight tracking-tight transition-colors group-hover:text-signal">
                  {artist.name}
                </span>
                {artist.genre ? (
                  <span className="mt-1 block text-sm text-mute">{artist.genre}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
