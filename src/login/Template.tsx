import { useEffect } from 'react';
import type { TemplateProps } from 'keycloakify/login/TemplateProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { CircleAlert, CircleCheck, Info, RotateCcw, TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { KcContext } from './KcContext';
import type { I18n } from './i18n';
import { useBrand } from './brand';

const MESSAGE_ICON = { success: CircleCheck, warning: TriangleAlert, error: CircleAlert, info: Info } as const;

function Logo({ name, logoUrl, className }: { name: string; logoUrl: string; className?: string }) {
  if (logoUrl) return <img src={logoUrl} alt="" className={className} />;
  return <span className={`grid place-items-center rounded-lg bg-white/15 font-semibold ring-1 ring-white/25 ${className}`}>{name.slice(0, 1).toUpperCase()}</span>;
}

/** Every page: brand panel (large screens) + form column. Keycloak still serves and processes the forms. */
export default function Template(props: TemplateProps<KcContext, I18n>) {
  const { displayInfo = false, displayMessage = true, headerNode, socialProvidersNode, infoNode, documentTitle, kcContext, i18n, children } = props;
  const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
  const { auth, url, message, isAppInitiatedAction } = kcContext;
  const { brand, ready } = useBrand(kcContext);

  useEffect(() => {
    document.title = documentTitle ?? `${msgStr('loginTitle', brand.name)}`;
    document.documentElement.style.setProperty('--brand', brand.color);
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => document.documentElement.classList.toggle('dark', dark.matches);
    apply();
    dark.addEventListener('change', apply);
    return () => dark.removeEventListener('change', apply);
  }, [documentTitle, msgStr, brand.name, brand.color]);

  // Until the realm's brand is known (at most 1.5 s, usually one quick request), show an empty page: no flash of
  // another brand, and nothing that animates in late.
  if (!ready) return <div className="min-h-screen bg-background" />;

  const showMessage = displayMessage && message !== undefined && (message.type !== 'warning' || !isAppInitiatedAction);
  const Icon = message ? MESSAGE_ICON[message.type] : Info;

  return (
    <div className="flex min-h-screen">
      <aside className="relative hidden w-[40%] max-w-lg flex-col overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />
        <div className="relative flex items-center gap-2.5">
          <Logo name={brand.name} logoUrl={brand.logoUrl} className="size-9" />
          <span className="text-lg font-semibold tracking-tight">{brand.name}</span>
        </div>
        {brand.tagline && <h2 className="relative my-auto max-w-sm text-3xl leading-tight font-semibold tracking-tight">{brand.tagline}</h2>}
        {brand.notice && <p className="relative mt-auto text-xs opacity-70">{brand.notice}</p>}
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <span className="rounded-lg bg-primary text-primary-foreground"><Logo name={brand.name} logoUrl={brand.logoUrl} className="size-8" /></span>
          <span className="text-base font-semibold">{brand.name}</span>
        </div>
        <div className="w-full max-w-sm space-y-6">
          <header className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight">{headerNode}</h1>
            {auth?.showUsername && !auth.showResetCredentials && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{auth.attemptedUsername}</span>
                <a href={url.loginRestartFlowUrl} className="inline-flex items-center gap-1 text-primary hover:underline" aria-label={msgStr('restartLoginTooltip')}>
                  <RotateCcw className="size-3.5" /> {msg('restartLoginTooltip')}
                </a>
              </div>
            )}
          </header>

          {showMessage && message && (
            <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
              <Icon />
              <AlertDescription><span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} /></AlertDescription>
            </Alert>
          )}

          <div className="kit-fallback">{children}</div>

          {auth?.showTryAnotherWayLink && (
            <form action={url.loginAction} method="post">
              <input type="hidden" name="tryAnotherWay" value="on" />
              <button type="submit" className="text-sm text-primary hover:underline">{msg('doTryAnotherWay')}</button>
            </form>
          )}
          {socialProvidersNode}
          {displayInfo && infoNode && <div className="border-t pt-4 text-sm text-muted-foreground">{infoNode}</div>}
          {enabledLanguages.length > 1 && (
            <nav aria-label={msgStr('languages')} className="flex flex-wrap gap-x-3 gap-y-1 border-t pt-4 text-xs text-muted-foreground">
              {enabledLanguages.map((l) => (
                <a key={l.languageTag} href={l.href} className={l.languageTag === currentLanguage.languageTag ? 'font-medium text-foreground' : 'hover:underline'}>{l.label}</a>
              ))}
            </nav>
          )}
        </div>
        {brand.notice && <p className="mt-12 max-w-sm text-center text-xs text-muted-foreground lg:hidden">{brand.notice}</p>}
      </main>
    </div>
  );
}
