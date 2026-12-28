"use client";

import { useState, useCallback } from "react";
import { useLang } from "@/lib/i18n";
import { articles, presentations, patents, ME, type Presentation, type Patent } from "@/data/research";
import { Section, SubHeading, Authors, BracketLinks, Tag } from "./primitives";

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — the DOI link still works */
    }
  }, [text]);
  return { copied, copy };
}

function ArticleItem({ a, n }: { a: (typeof articles)[number]; n: number }) {
  const { t } = useLang();
  const { copied, copy } = useCopy(a.bibtex);
  return (
    <li className="cv-ref">
      <span className="cv-refnum">[{n}]</span>
      <Authors names={a.authors} me={ME.en} corresponding={a.correspondingIndex} /> ({a.year}).{" "}
      <span className="cv-title">{a.title}</span>.{" "}
      <em>
        {a.journal}
        {a.volume ? `, ${a.volume}` : ""}
      </em>
      {a.articleNo ? `, ${a.articleNo}` : ""}.{" "}
      <Tag tone="accent">
        {a.indexing}
        {a.indexingNote ? ` · ${a.indexingNote}` : ""}
      </Tag>{" "}
      <BracketLinks
        links={[
          { label: "DOI", href: a.doi },
          { label: copied ? t("BibTeX copied", "BibTeX 복사됨") : "BibTeX", onClick: copy },
        ]}
      />
      {a.correspondingIndex !== undefined && (
        <span className="cv-note">{t("* Corresponding author.", "* 교신저자.")}</span>
      )}
    </li>
  );
}

function PresentationItem({ p, n }: { p: Presentation; n: number }) {
  const { lang, t } = useLang();
  const intl = p.scope !== "domestic";   // presented in English
  const names = lang === "en" || intl ? p.authorsEn : p.authors;
  const me = lang === "en" || intl ? ME.en : ME.ko;
  const title = lang === "en" ? p.titleEn : p.title;
  const venue = lang === "en" ? p.venueEn : p.venue;
  const award = lang === "en" ? p.awardEn : p.award;
  const format =
    p.format === "oral"
      ? t("Oral", "구두")
      : p.format === "talk"
        ? t("Side-event talk", "부대행사 발표")
        : t("Poster", "포스터");
  const [y, m] = p.date.split(".");
  const when =
    lang === "en"
      ? `${y}, ${new Date(Number(y), Number(m) - 1).toLocaleString("en", { month: "long" })}`
      : `${y}.${m}`;

  return (
    <li className="cv-ref">
      <span className="cv-refnum">[{n}]</span>
      <Authors names={names} me={me} /> ({when}). <span className="cv-title">{title}</span>{" "}
      [{format}{p.code ? `, ${p.code}` : ""}]. <em>{venue}</em>.
      {lang === "en" && !intl && <span className="cv-muted"> (in Korean)</span>}{" "}
      {award && <Tag tone="award">{award}</Tag>}{" "}
      <BracketLinks
        links={[{ label: p.format === "poster" ? t("Poster", "포스터") : t("Slides", "발표자료"), href: p.paper }]}
      />
    </li>
  );
}

// Patents are numbered on their own ([P1]) as a CV does, and cite the filing
// by application number; the status makes clear it is an application.
function PatentItem({ pt, n }: { pt: Patent; n: number }) {
  const { lang, t } = useLang();
  const en = lang === "en";
  const [y, m, d] = pt.filed.split(".");
  const filed = en
    ? `filed ${Number(d)} ${new Date(Number(y), Number(m) - 1).toLocaleString("en", { month: "long" })} ${y}`
    : `${y}.${m}.${d} 출원`;
  return (
    <li className="cv-ref">
      <span className="cv-refnum">[P{n}]</span>
      <Authors names={en ? pt.inventorsEn : pt.inventors} me={en ? ME.en : ME.ko} /> ({y}).{" "}
      <span className="cv-title">{en ? pt.titleEn : pt.title}</span>.{" "}
      {en ? (
        <em>{pt.countryEn} No. {pt.applicationNo}</em>
      ) : (
        <em>{pt.country} 제{pt.applicationNo}호</em>
      )}
      , {filed}. {t("Applicant", "출원인")}: {en ? pt.applicantEn : pt.applicant}.{" "}
      <Tag tone="accent">{en ? pt.statusEn : pt.status}</Tag>
      <span className="cv-note">{en ? pt.summaryEn : pt.summary}.</span>
    </li>
  );
}

// A policy forum is a different kind of output from a conference paper, so it
// sits in its own block: same citation form, set off by a thin accent rule
// and the meeting's name, without the colour of an award.
function ForumItem({ p }: { p: Presentation }) {
  const { lang, t } = useLang();
  const [y, m] = p.date.split(".");
  const when =
    lang === "en"
      ? `${new Date(Number(y), Number(m) - 1).toLocaleString("en", { month: "long" })} ${y}`
      : `${y}.${m}`;
  return (
    <div className="cv-forum">
      <p className="cv-forum-label">
        UNFCCC COP31 <span className="cv-muted">· {t("Antalya, Türkiye", "튀르키예 안탈리아")} · {when}</span>
      </p>
      <p className="cv-forum-title">{p.titleEn}</p>
      <p className="cv-entry-sub">
        <Authors names={p.authorsEn} me={ME.en} />{" "}
        {t(
          "Presentation at the Korea Pavilion side event “Nature Climate Solutions: Enhancing Carbon Sinks and Climate Adaptation through Forest Restoration”, organised by the Forest Carbon Graduate School, Kookmin University.",
          "한국홍보관 부대행사 “Nature Climate Solutions: Enhancing Carbon Sinks and Climate Adaptation through Forest Restoration” 발표(국민대학교 탄소흡수원 특성화대학원 주관).",
        )}{" "}
        <BracketLinks links={[{ label: t("Slides", "발표자료"), href: p.paper }]} />
      </p>
    </div>
  );
}

export default function Publications() {
  const { t } = useLang();
  const intl = presentations.filter((p) => p.scope === "international");
  const dom = presentations.filter((p) => p.scope === "domestic");
  const forum = presentations.filter((p) => p.scope === "forum");

  return (
    <Section id="publications" title={t("Publications", "논문 및 학술발표")}>
      <SubHeading>{t("Peer-reviewed journal articles", "학술지 논문")}</SubHeading>
      <ol className="cv-reflist">
        {articles.map((a, i) => (
          <ArticleItem key={a.id} a={a} n={i + 1} />
        ))}
      </ol>

      {patents.length > 0 && (
        <>
          <SubHeading>{t("Patents", "특허")}</SubHeading>
          <ol className="cv-reflist">
            {patents.map((pt, i) => (
              <PatentItem key={pt.id} pt={pt} n={i + 1} />
            ))}
          </ol>
        </>
      )}

      {forum.length > 0 && (
        <>
          <SubHeading>{t("International policy forum", "국제 정책회의 발표")}</SubHeading>
          {forum.map((p) => (
            <ForumItem key={p.id} p={p} />
          ))}
        </>
      )}

      <SubHeading>{t("Conference presentations", "학술발표")}</SubHeading>
      <p className="cv-group">{t("International", "국제학술대회")}</p>
      <ol className="cv-reflist">
        {intl.map((p, i) => (
          <PresentationItem key={p.id} p={p} n={i + 1} />
        ))}
      </ol>
      <p className="cv-group">{t("Domestic (presented in Korean)", "국내학술대회")}</p>
      <ol className="cv-reflist">
        {dom.map((p, i) => (
          <PresentationItem key={p.id} p={p} n={intl.length + i + 1} />
        ))}
      </ol>
    </Section>
  );
}
