import Link from "next/link";
import { LocaleAttribute } from "@/components/shell/locale-attribute";
import { PageContainer } from "@/components/ui/page-container";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { StatePanel } from "@/components/ui/state-panel";
import { getLocale, getMessages } from "@/i18n/messages";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const locale = getLocale(lang);
  const t = getMessages(locale);
  const langPath = locale === "pt" ? "?lang=en" : "/";
  return (
    <div className="home-frame">
      <LocaleAttribute locale={locale} />
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <header className="topbar topbar--home">
        <PageContainer className="topbar__inner">
          <Link className="brand-lockup" href="/">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>
              ROHI <strong>SYSTEM</strong>
            </span>
          </Link>
          <div className="topbar__meta">
            <StatusBadge tone="demo">{t.phase}</StatusBadge>
            <Link className="language-link" href={langPath}>
              {locale === "pt" ? "EN" : "PT"}
            </Link>
          </div>
        </PageContainer>
      </header>
      <PageContainer className="home-content">
        <main id="main-content" tabIndex={-1}>
          <section className="hero">
            <p className="eyebrow">{t.demo}</p>
            <h1>
              {t.title}
              <span className="hero__period">.</span>
            </h1>
            <p className="hero__lead">{t.subtitle}</p>
            <p className="hero__copy">{t.intro}</p>
            <p className="truth-note">{t.noBackend}</p>
          </section>
          <section className="preview-section" aria-labelledby="preview-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.prototype}</p>
                <h2 id="preview-title">{t.workspace}</h2>
              </div>
              <StatusBadge tone="warning">{t.notLive}</StatusBadge>
            </div>
            <div className="preview-grid">
              <Card>
                <span className="preview-icon">01</span>
                <h3>{t.customer}</h3>
                <p>{t.customerDescription}</p>
                <Link
                  className="text-link"
                  href={`/r/rohi-demo?lang=${locale}`}
                  aria-label={`${t.openPreview}: ${t.customer}`}
                >
                  {t.openPreview} <span aria-hidden="true">↗</span>
                </Link>
              </Card>
              <Card>
                <span className="preview-icon">02</span>
                <h3>{t.manager}</h3>
                <p>{t.prototypeNote}</p>
                <Link
                  className="text-link"
                  href={`/app/rohi-demo/manager?lang=${locale}`}
                  aria-label={`${t.openPreview}: ${t.manager}`}
                >
                  {t.openPreview} <span aria-hidden="true">↗</span>
                </Link>
              </Card>
              <Card>
                <span className="preview-icon">03</span>
                <h3>{t.waiter}</h3>
                <p>{t.prototypeNote}</p>
                <Link
                  className="text-link"
                  href={`/app/rohi-demo/waiter?lang=${locale}`}
                  aria-label={`${t.openPreview}: ${t.waiter}`}
                >
                  {t.openPreview} <span aria-hidden="true">↗</span>
                </Link>
              </Card>
              <Card>
                <span className="preview-icon">04</span>
                <h3>{t.kitchen}</h3>
                <p>{t.prototypeNote}</p>
                <Link
                  className="text-link"
                  href={`/app/rohi-demo/kitchen?lang=${locale}`}
                  aria-label={`${t.openPreview}: ${t.kitchen}`}
                >
                  {t.openPreview} <span aria-hidden="true">↗</span>
                </Link>
              </Card>
            </div>
          </section>
          <section className="states-section" aria-labelledby="states-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">P1-08</p>
                <h2 id="states-title">
                  {locale === "pt" ? "Estados da interface" : "Interface states"}
                </h2>
              </div>
            </div>
            <div className="state-grid">
              <StatePanel kind="empty" title={t.emptyTitle}>
                {t.emptyText}
              </StatePanel>
              <StatePanel kind="offline" title={t.offlineTitle}>
                {t.offlineText}
              </StatePanel>
              <StatePanel kind="confirmation" title={t.confirmationTitle}>
                {t.confirmationText}
              </StatePanel>
            </div>
          </section>
        </main>
        <footer className="site-footer">{t.footer}</footer>
      </PageContainer>
    </div>
  );
}
