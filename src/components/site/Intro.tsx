"use client";

import { useLang, LINKS } from "@/lib/i18n";
import Image from "next/image";
import { profile, news, CV_FILES, PHOTO } from "@/data/profile";

export default function Intro() {
  const { lang, t } = useLang();
  const L = (b: { en: string; ko: string }) => b[lang];

  const links = [
    { label: "Email", href: `mailto:${LINKS.emailAcademic}` },
    { label: t("CV (English)", "CV (영문)"), href: CV_FILES.en },
    { label: t("CV (Korean)", "이력서 (국문)"), href: CV_FILES.ko },
    { label: "Google Scholar", href: LINKS.scholar },
    { label: "GitHub", href: LINKS.github },
    { label: "LinkedIn", href: LINKS.linkedin },
    { label: t("Blog", "블로그"), href: LINKS.blog },
  ];

  return (
    <section id="about" className="cv-intro">
      <div className="measure">
        <div className="cv-head">
          <div className="min-w-0">
            <h1 className="cv-name">
              {L(profile.name)}
              <span className="cv-name-alt">
                {lang === "en" ? profile.name.ko : profile.name.en}
              </span>
            </h1>
            <p className="cv-position">{L(profile.position)}</p>
            <p className="cv-lab">{L(profile.lab)}</p>

            <nav
              aria-label={t("Profile links", "프로필 링크")}
              className="cv-profile-links"
            >
              {links.map((l, i) => (
                <span key={l.label} className="whitespace-nowrap">
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    {l.label}
                  </a>
                  {i < links.length - 1 && (
                    <span aria-hidden className="cv-sep">
                      /
                    </span>
                  )}
                </span>
              ))}
            </nav>
          </div>
          <Image
            src={PHOTO}
            alt={t("Portrait of Heedo Choi", "최희도 사진")}
            width={480}
            height={587}
            priority
            className="cv-photo"
          />
        </div>

        <div className="cv-intro-grid">
          <div>
            {profile.bio.map((p) => (
              <p key={p.en} className="cv-bio">
                {L(p)}
              </p>
            ))}

            <h3 className="cv-h3 mt-7">
              {t("Research interests", "연구 관심")}
            </h3>
            <ul className="cv-bullets">
              {profile.interests.map((it) => (
                <li key={it.en}>{L(it)}</li>
              ))}
            </ul>
          </div>

          <aside aria-labelledby="news-h" className="cv-news">
            <h3 id="news-h" className="cv-h3">
              {t("News", "소식")}
            </h3>
            <ul>
              {news.map((n) => (
                <li key={n.text.en}>
                  <span className="cv-date tabular">{n.date}</span>
                  <span>{L(n.text)}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
