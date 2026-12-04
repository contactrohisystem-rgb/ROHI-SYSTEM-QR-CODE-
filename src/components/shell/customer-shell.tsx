import Link from "next/link";
import type { Locale } from "@/types/app";
import { getMessages } from "@/i18n/messages";
import { PageContainer } from "@/components/ui/page-container";
import { StatusBadge } from "@/components/ui/status-badge";

export function CustomerShell({
  restaurantName,
  locale,
  children,
}: {
  restaurantName: string;
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getMessages(locale);
  return (
    <div className="customer-frame">
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <header className="customer-header">
        <PageContainer className="customer-header__inner">
          <Link className="brand-lockup" href="/">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>
              ROHI <strong>SYSTEM</strong>
            </span>
          </Link>
          <span className="customer-header__restaurant">{restaurantName}</span>
          <StatusBadge tone="demo">{t.demo}</StatusBadge>
        </PageContainer>
      </header>
      <PageContainer>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">{t.footer}</footer>
      </PageContainer>
    </div>
  );
}
