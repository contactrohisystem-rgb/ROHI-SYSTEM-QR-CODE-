import Link from "next/link";
import { notFound } from "next/navigation";
import { StaffShell } from "@/components/shell/staff-shell";
import { LocaleAttribute } from "@/components/shell/locale-attribute";
import { Card } from "@/components/ui/card";
import { StatePanel } from "@/components/ui/state-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { getLocale, getMessages } from "@/i18n/messages";
import type { StaffRole } from "@/types/app";
import { mockRestaurantContextService } from "@/mocks/services/restaurant-context";

const validRoles: StaffRole[] = ["manager", "waiter", "kitchen"];
const roleDetails: Record<
  StaffRole,
  {
    eyebrow: keyof ReturnType<typeof getMessages>;
    intro: keyof ReturnType<typeof getMessages>;
    cards: (keyof ReturnType<typeof getMessages>)[];
  }
> = {
  manager: {
    eyebrow: "overview",
    intro: "prototypeNote",
    cards: ["orders", "tables", "menu", "reports"],
  },
  waiter: {
    eyebrow: "service",
    intro: "prototypeNote",
    cards: ["activeOrders", "tables", "serviceRequests", "bills"],
  },
  kitchen: {
    eyebrow: "kitchenGroup",
    intro: "prototypeNote",
    cards: ["queue", "preparing", "ready", "history"],
  },
};

export default async function StaffPage({
  params,
  searchParams,
}: {
  params: Promise<{ restaurantSlug: string; role: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ restaurantSlug, role: rawRole }, { lang }] = await Promise.all([params, searchParams]);
  if (!validRoles.includes(rawRole as StaffRole)) notFound();
  const role = rawRole as StaffRole;
  const locale = getLocale(lang);
  const t = getMessages(locale);
  let context;
  try {
    context = await mockRestaurantContextService.getBySlug(restaurantSlug);
  } catch {
    return (
      <StaffShell role={role} restaurantName="ROHI SYSTEM" branchName={null} locale={locale}>
        <LocaleAttribute locale={locale} />
        <StatePanel kind="error" title={t.errorTitle}>
          {t.errorText}
        </StatePanel>
      </StaffShell>
    );
  }
  if (!context) notFound();
  const details = roleDetails[role];
  const roleLabel = t[role];
  return (
    <StaffShell
      role={role}
      restaurantName={context.restaurant.name}
      branchName={context.branch?.name ?? null}
      locale={locale}
    >
      <LocaleAttribute locale={locale} />
      <div className="workspace-heading">
        <div>
          <p className="eyebrow">{t[details.eyebrow]}</p>
          <h1>{roleLabel}</h1>
          <p className="workspace-intro">{t[details.intro]}</p>
        </div>
        <StatusBadge tone="demo">{t.prototype}</StatusBadge>
      </div>
      <div className="workspace-notice">
        <strong>{t.notLive}</strong>
        <span>{t.prototypeNote}</span>
      </div>
      <div className="workspace-grid">
        {details.cards.map((key) => (
          <Card key={key}>
            <span className="eyebrow">{t.unavailable}</span>
            <h2>{t[key]}</h2>
            <p>{t.emptyText}</p>
            <span className="placeholder-line" aria-hidden="true" />
          </Card>
        ))}
      </div>
      <StatePanel kind="empty" title={t.emptyTitle}>
        {t.emptyText}
      </StatePanel>
      <p>
        <Link className="text-link" href={`/?lang=${locale}`}>
          {t.backHome}
        </Link>
      </p>
    </StaffShell>
  );
}
