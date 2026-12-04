"use client";

import { useLang, LINKS } from "@/lib/i18n";
import { LAST_UPDATED } from "@/data/profile";

export default function Footer() {
  const { lang, t } = useLang();
  return (
    <footer id="contact" className="cv-footer">
      <div className="measure">
        <p>
          {t("Contact", "연락처")}:{" "}
          <a href={`mailto:${LINKS.emailAcademic}`}>{LINKS.emailAcademic}</a>
          <span className="cv-sep">/</span>
          {t(
            "CLIM Lab, Kookmin University, 77 Jeongneung-ro, Seongbuk-gu, Seoul 02707, Korea",
            "(02707) 서울특별시 성북구 정릉로 77 국민대학교 글로벌기후변화연구실",
          )}
        </p>
        <p className="cv-muted">
          © 2026 {t("Heedo Choi", "최희도")} · {t("Last updated", "최종 수정")} {LAST_UPDATED[lang]}
        </p>
      </div>
    </footer>
  );
}
