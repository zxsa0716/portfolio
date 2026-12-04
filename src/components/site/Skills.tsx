"use client";

import { useLang } from "@/lib/i18n";
import { skillClusters } from "@/data/skills";
import { certificates } from "@/data/certificates";
import { Section, SubHeading, Entry } from "./primitives";

export default function Skills() {
  const { lang, t } = useLang();
  const en = lang === "en";
  return (
    <Section id="skills" title={t("Skills and Certifications", "기술 역량 및 자격")}>
      <SubHeading>{t("Technical skills", "기술 역량")}</SubHeading>
      <dl className="cv-dl">
        {skillClusters.map((c) => (
          <div key={c.id}>
            <dt>{en ? c.labelEn : c.label}</dt>
            <dd>{c.skills.map((s) => (en ? s.nameEn : s.name)).join(", ")}</dd>
          </div>
        ))}
      </dl>

      <SubHeading>{t("Certifications", "자격")}</SubHeading>
      {certificates.map((c) => (
        <Entry key={c.id} date={c.date}>
          <p className="cv-entry-title cv-regular">
            {en ? c.nameEn : c.name}
            <span className="cv-muted">, {en ? c.issuerEn : c.issuer}</span>
          </p>
        </Entry>
      ))}
    </Section>
  );
}
