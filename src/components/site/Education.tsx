"use client";

import { useLang } from "@/lib/i18n";
import { education } from "@/data/profile";
import { Section, Entry } from "./primitives";

export default function Education() {
  const { lang, t } = useLang();
  return (
    <Section id="education" title={t("Education", "학력")}>
      {education.map((e) => (
        <Entry key={e.period} date={e.period.endsWith("– ") ? e.period + t("Present", "현재") : e.period}>
          <p className="cv-entry-title">
            {e.degree[lang]}
            <span className="cv-muted">, {e.school[lang]}</span>
          </p>
          {e.details.map((d) => (
            <p key={d.en} className="cv-entry-sub">
              {d[lang]}
            </p>
          ))}
        </Entry>
      ))}
    </Section>
  );
}
