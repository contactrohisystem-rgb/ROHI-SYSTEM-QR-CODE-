import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerShell } from "@/components/shell/customer-shell";
import { LocaleAttribute } from "@/components/shell/locale-attribute";
import { Card } from "@/components/ui/card";
import { StatePanel } from "@/components/ui/state-panel";
import { getLocale, getMessages } from "@/i18n/messages";
import { mockRestaurantContextService } from "@/mocks/services/restaurant-context";

export default async function CustomerPage({
  params,
  searchParams,
}: {
  params: Promise<{ restaurantSlug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ restaurantSlug }, { lang }] = await Promise.all([params, searchParams]);
  const locale = getLocale(lang);
  const t = getMessages(locale);
  let context;
  try {
    context = await mockRestaurantContextService.getBySlug(restaurantSlug);
  } catch {
    return (
      <CustomerShell restaurantName="ROHI SYSTEM" locale={locale}>
        <LocaleAttribute locale={locale} />
        <StatePanel kind="error" title={t.errorTitle}>
          {t.errorText}
        </StatePanel>
        <p>
          <Link className="text-link" href="/">
            {t.backHome}
          </Link>
        </p>
      </CustomerShell>
    );
  }
  if (!context) notFound();
  return (
    <CustomerShell restaurantName={context.restaurant.name} locale={locale}>
      <LocaleAttribute locale={locale} />
      <div className="customer-hero">
        <p className="eyebrow">{t.customer}</p>
        <h1>{t.customerTitle}</h1>
        <p className="hero__lead">{context.restaurant.name}</p>
        <p>{t.customerText}</p>
        <Card className="customer-boundary">
          <span className="eyebrow">{t.prototype}</span>
          <h2>{t.notLive}</h2>
          <p>{t.customerBoundary}</p>
        </Card>
        <p>
          <Link className="text-link" href={`/?lang=${locale}`}>
            {t.backHome}
          </Link>
        </p>
      </div>
    </CustomerShell>
  );
}
