import Link from "next/link";
import type { Locale, StaffRole } from "@/types/app";
import { getMessages, roleLabels } from "@/i18n/messages";
import { PageContainer } from "@/components/ui/page-container";
import { StatusBadge } from "@/components/ui/status-badge";

type NavItem = { label: keyof ReturnType<typeof getMessages>; group: string };
const navigation: Record<StaffRole, NavItem[]> = {
  manager: [
    { group: "overview", label: "overview" },
    { group: "operations", label: "orders" },
    { group: "operations", label: "tables" },
    { group: "catalogue", label: "menu" },
    { group: "service", label: "takeaway" },
    { group: "insights", label: "reports" },
    { group: "administration", label: "team" },
  ],
  waiter: [
    { group: "service", label: "activeOrders" },
    { group: "service", label: "tables" },
    { group: "service", label: "serviceRequests" },
    { group: "service", label: "bills" },
  ],
  kitchen: [
    { group: "kitchenGroup", label: "queue" },
    { group: "kitchenGroup", label: "preparing" },
    { group: "kitchenGroup", label: "ready" },
    { group: "reference", label: "history" },
  ],
};

export function StaffShell({
  role,
  restaurantName,
  branchName,
  locale,
  children,
}: {
  role: StaffRole;
  restaurantName: string;
  branchName: string | null;
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getMessages(locale);
  const items = navigation[role];
  const groups = [...new Set(items.map((item) => item.group))];
  const roleLabel = t[roleLabels[role]];
  return (
    <div className="app-frame">
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <header className="topbar">
        <Link className="brand-lockup" href="/">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span>
            ROHI <strong>SYSTEM</strong>
          </span>
        </Link>
        <div className="topbar__meta">
          <StatusBadge tone="demo">{t.demo}</StatusBadge>
          <span className="workspace-label">
            {t.workspace} · {roleLabel}
          </span>
        </div>
      </header>
      <PageContainer className="staff-layout">
        <aside className="sidebar" aria-label={t.navigation}>
          <div className="context-card">
            <span className="eyebrow">{t.restaurant}</span>
            <strong>{restaurantName}</strong>
            {branchName ? <span>{branchName}</span> : null}
          </div>
          <nav aria-label={t.navigation}>
            {groups.map((group) => (
              <div className="nav-group" key={group}>
                <p className="nav-group__title">{t[group as keyof typeof t]}</p>
                {items
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const current = item.label === "overview";
                    return current ? (
                      <span
                        className="nav-item nav-item--current"
                        aria-current="page"
                        key={item.label}
                      >
                        {t[item.label]}
                      </span>
                    ) : (
                      <span
                        className="nav-item nav-item--disabled"
                        aria-disabled="true"
                        title={t.unavailable}
                        key={item.label}
                      >
                        {t[item.label]} <small>{t.unavailable}</small>
                      </span>
                    );
                  })}
              </div>
            ))}
          </nav>
        </aside>
        <div className="staff-content">
          <details className="mobile-navigation">
            <summary>{t.navigation}</summary>
            <nav aria-label={t.navigation}>
              {items.map((item) => (
                <span
                  className={
                    item.label === "overview"
                      ? "nav-item nav-item--current"
                      : "nav-item nav-item--disabled"
                  }
                  aria-current={item.label === "overview" ? "page" : undefined}
                  aria-disabled={item.label === "overview" ? undefined : "true"}
                  key={item.label}
                >
                  {t[item.label]}
                </span>
              ))}
            </nav>
          </details>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">{t.footer}</footer>
        </div>
      </PageContainer>
    </div>
  );
}
