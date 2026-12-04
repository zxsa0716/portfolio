"use client";

import { useLang } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { Section, Entry, BracketLinks, Tag } from "./primitives";

export default function Projects() {
  const { lang, t } = useLang();
  return (
    <Section id="projects" title={t("Selected Projects", "주요 프로젝트")}>
      <p className="cv-lead">
        {t(
          "Software and web systems built from the research — most of them competition entries, with live demos and code.",
          "연구를 바탕으로 만든 시스템과 웹 서비스입니다. 대부분 공모전 출품작이며 데모와 코드를 공개했습니다.",
        )}
      </p>
      {projects.map((p) => (
        <Entry key={p.id} date={p.year}>
          <p className="cv-entry-title">{lang === "en" ? p.titleEn : p.title}</p>
          {p.award && (
            <p className="cv-entry-sub">
              <Tag tone="award">{lang === "en" ? p.awardEn : p.award}</Tag>
            </p>
          )}
          <p className="cv-entry-body">{lang === "en" ? p.descriptionEn : p.description}</p>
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
          <details className="cv-details">
            <summary>{t("Details", "자세히")}</summary>
            <p>{lang === "en" ? p.longDescriptionEn : p.longDescription}</p>
          </details>
        </Entry>
      ))}
    </Section>
  );
}
