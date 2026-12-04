"use client";

import { useLang } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { Section, Entry, BracketLinks } from "./primitives";

export default function Projects() {
  const { lang, t } = useLang();
  const en = lang === "en";
  return (
    <Section id="projects" title={t("Selected Projects", "주요 프로젝트")}>
      <p className="cv-lead">
        {t(
          "Software and web systems developed from the research; most were entered in national competitions and are released with demos and source code.",
          "연구를 바탕으로 개발한 분석 시스템과 웹 서비스이다. 대부분 국가 공모전 출품작이며, 데모와 소스 코드를 공개하였다.",
        )}
      </p>
      {projects.map((p) => (
        <Entry key={p.id} date={p.year}>
          <p className="cv-entry-title">
            {en ? p.titleEn : p.title}
            {p.role && <span className="cv-muted">, {en ? p.roleEn : p.role}</span>}
          </p>
          {p.award && <p className="cv-entry-award">{en ? p.awardEn : p.award}</p>}
          <p className="cv-entry-body">{en ? p.summaryEn : p.summary}</p>
          <p className="cv-entry-meta">
            {p.tech.join(" · ")}{" "}
            <BracketLinks
              links={[
                { label: t("Demo", "데모"), href: p.links.demo },
                { label: t("Code", "코드"), href: p.links.github },
                { label: t("Slides", "발표자료"), href: p.links.paper },
                { label: t("Video", "영상"), href: p.links.video },
              ]}
            />
          </p>
          {p.details && (
            <details className="cv-details">
              <summary>{t("Methods and results", "방법 및 결과")}</summary>
              <p>{en ? p.detailsEn : p.details}</p>
            </details>
          )}
        </Entry>
      ))}
    </Section>
  );
}
