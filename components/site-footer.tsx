import { getTranslations } from "next-intl/server";
import { profile } from "@/lib/profile";

export async function SiteFooter() {
  const t = await getTranslations("Contact");

  const channels = [
    { label: t("email"), href: `mailto:${profile.email}`, value: profile.email, external: false },
    { label: t("phone"), href: profile.phoneHref, value: profile.phoneDisplay, external: false },
    { label: t("github"), href: profile.github, value: profile.githubLabel, external: true },
    { label: t("linkedin"), href: profile.linkedin, value: profile.linkedinLabel, external: true },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-display text-xs tracking-tight">{profile.name}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                className="text-mute hover:text-bone"
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {channel.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
