"use client";

import { useLang } from "@/lib/i18n";
import { positions } from "@/data/profile";
import { researchProjects } from "@/data/skills";
import { Section, SubHeading, Entry } from "./primitives";

const start = (period: string) => period.slice(0, 7);

export default function Experience() {
  const { lang, t } = useLang();
  const present = t("Present", "현재");
  const projects = [...researchProjects].sort((a, b) => start(b.period).localeCompare(start(a.period)));
  const rnd = projects.filter((p) => p.kind === "rnd").length;

  return (
    <Section id="experience" title={t("Research Experience", "연구 경력")}>
      {positions.map((p) => (
        <Entry key={p.period} date={p.period.endsWith("– ") ? p.period + present : p.period}>
          <p className="cv-entry-title">
            {p.title[lang]}
            <span className="cv-muted">, {p.org[lang]}</span>
          </p>
          {p.bullets.length > 0 && (
            <ul className="cv-bullets">
              {p.bullets.map((b) => (
                <li key={b.en}>{b[lang]}</li>
              ))}
            </ul>
          )}
        </Entry>
      ))}

      <SubHeading>
        {t(
          `Funded research projects (${rnd} R&D, ${projects.length - rnd} commissioned)`,
          `참여 연구과제 (국가 R&D ${rnd}건, 학술연구용역 ${projects.length - rnd}건)`,
        )}
      </SubHeading>
      <div className="scroll-x">
        <table className="cv-table">
          <thead>
            <tr>
              <th scope="col">{t("Period", "기간")}</th>
              <th scope="col">{t("Project", "과제명")}</th>
              <th scope="col">{t("Funder", "지원기관")}</th>
              <th scope="col">{t("Role", "역할")}</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => {
              const pi = p.roleEn === "Principal Investigator";
              const period = p.period.trim().endsWith("–") ? `${p.period.trim()} ${present}` : p.period;
              return (
                <tr key={p.id}>
                  <td className="tabular whitespace-nowrap">{period}</td>
                  <td>
                    {lang === "en" ? p.titleEn : p.title}
                    {p.kind === "commissioned" && (
                      <span className="cv-muted"> {t("(commissioned)", "(용역)")}</span>
                    )}
                    {p.link && (
                      <a className="cv-inline-link" href={p.link} target="_blank" rel="noopener noreferrer">
                        [{t("Proposal", "계획서")}]
                      </a>
                    )}
                  </td>
                  <td>{lang === "en" ? p.funderEn : p.funder}</td>
                  <td className={pi ? "cv-strong" : undefined}>{lang === "en" ? p.roleEn : p.role}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
