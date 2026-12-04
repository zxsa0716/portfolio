"use client";

import { useLang } from "@/lib/i18n";
import { awards, scholarships } from "@/data/certificates";
import { Section, SubHeading, Entry } from "./primitives";

export default function Honors() {
  const { lang, t } = useLang();
  const en = lang === "en";
  return (
    <Section id="honors" title={t("Honors and Awards", "장학 및 수상")}>
      <SubHeading>{t("Fellowships and scholarships", "장학")}</SubHeading>
      {scholarships.map((s) => (
        <Entry key={s.id} date={s.period}>
          <p className="cv-entry-title">
            {en ? s.titleEn : s.title}
            <span className="cv-muted">, {en ? s.organizerEn : s.organizer}</span>
          </p>
          {s.note && <p className="cv-entry-sub">{en ? s.noteEn : s.note}</p>}
          {s.amount && <p className="cv-entry-sub">{en ? s.amountEn : s.amount}</p>}
        </Entry>
      ))}

      <SubHeading>{t("Honors and awards", "수상")}</SubHeading>
      {[...awards].sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
        <Entry key={a.id} date={a.date}>
          <p className="cv-entry-title">
            {en ? a.rankEn : a.rank}
            <span className="cv-muted">
              , {en ? a.competitionEn : a.competition} — {en ? a.organizerEn : a.organizer}
            </span>
          </p>
          {(a.paper || a.prize) && (
            <p className="cv-entry-sub">
              {en ? a.paperEn : a.paper}
              {a.prize && <span className="cv-muted"> · {en ? a.prizeEn : a.prize}</span>}
            </p>
          )}
        </Entry>
      ))}
    </Section>
  );
}
