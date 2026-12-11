import { useEffect, useRef, useState } from "react";
import { CutCornerButton } from "./CutCornerButton";
import { localizedPath, translator, type Locale } from "../i18n";

const languages = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "ar", name: "العربية" },
] as const;

export const LanguageSwitcher = ({ lang, currentPath, navigationOpen }: {
  lang: Locale; currentPath: string; navigationOpen: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const t = translator(lang);
  const path = currentPath.startsWith("/blog") ? "/" : currentPath;

  useEffect(() => { setOpen(false); }, [navigationOpen]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <div className="language-switcher" ref={root}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <CutCornerButton type="button" className="language-trigger"
      aria-label={`${t("Language")}: ${languages.find(item => item.code === lang)?.name}`}
      aria-expanded={open} aria-controls="language-options"
      onClick={() => setOpen(value => !value)}>
      <span className="language-trigger-content" dir="ltr">
        {lang.toUpperCase()}
        <svg className={open ? "language-chevron is-open" : "language-chevron"} aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m4 6 4 4 4-4" /></svg>
      </span>
    </CutCornerButton>
    {open && <div className="language-panel" id="language-options">
      <nav className="language-options" aria-label={t("Language")}>
        {languages.map(item => <a key={item.code}
          className="language-option" lang={item.code} hrefLang={item.code}
          href={localizedPath(item.code, path)} aria-current={item.code === lang ? "true" : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            window.location.assign(localizedPath(item.code, path) + window.location.search + window.location.hash);
          }}>
          <span className="language-code" aria-hidden="true">{item.code.toUpperCase()}</span>
          <span className="language-name" dir={item.code === "ar" ? "rtl" : "ltr"}>{item.name}</span>
          {item.code === lang && <svg className="language-check" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 8 3 3 7-7" /></svg>}
        </a>)}
      </nav>
    </div>}
  </div>;
};
