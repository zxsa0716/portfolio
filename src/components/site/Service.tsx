"use client";

import { useLang } from "@/lib/i18n";
import { activities, volunteer, military } from "@/data/profile";
import { Section, SubHeading, Entry } from "./primitives";

export default function Service() {
  const { lang, t } = useLang();
  return (
    <Section id="service" title={t("Leadership and Service", "대외활동 및 봉사")}>
      {activities.map((a) => (
        <Entry key={a.period} date={a.period}>
          <p className="cv-entry-title">
            {a.title[lang]}
            <span className="cv-muted">, {a.org[lang]}</span>
          </p>
          {a.note && <p className="cv-entry-sub">{a.note[lang]}</p>}
        </Entry>
      ))}

      <SubHeading>
        {t(`Volunteer service (${volunteer.totalHours} hours)`, `봉사활동 (총 ${volunteer.totalHours}시간)`)}
      </SubHeading>
      <p className="cv-entry-body">
        {volunteer.rows.map((r) => `${r.org[lang]} ${r.hours}${t(" h", "시간")}`).join(" · ")}
      </p>

      <SubHeading>{t("Military service", "병역")}</SubHeading>
      <Entry date={military.period}>
        <p className="cv-entry-title cv-regular">{military.text[lang]}</p>
      </Entry>
    </Section>
  );
}
