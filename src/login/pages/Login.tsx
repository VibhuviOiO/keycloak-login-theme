import { useState } from 'react';
import type { PageProps } from 'keycloakify/login/pages/PageProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { Button } from '@/components/ui/button';
import type { KcContext, PageContext } from '../KcContext';
import type { I18n } from '../i18n';
import { Field } from './Field';

export default function Login(props: PageProps<PageContext<'login.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField, social } = kcContext;
  const { msg, msgStr } = i18n;
  const [busy, setBusy] = useState(false);
  const fieldError = messagesPerField.existsError('username', 'password') ? kcSanitize(messagesPerField.getFirstError('username', 'password')) : undefined;
  const userLabel = !realm.loginWithEmailAllowed ? msgStr('username') : realm.registrationEmailAsUsername ? msgStr('email') : msgStr('usernameOrEmail');
  const providers = social?.providers ?? [];

  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes}
      displayMessage={!messagesPerField.existsError('username', 'password')} headerNode={msg('loginAccountTitle')}
      displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
      infoNode={<span>{msg('noAccount')} <a href={url.registrationUrl} className="text-primary hover:underline">{msg('doRegister')}</a></span>}
      socialProvidersNode={providers.length > 0 && (
        <div className="space-y-3">
          {realm.password && <p className="text-center text-xs text-muted-foreground uppercase">{msg('identity-provider-login-label')}</p>}
          {providers.map((p) => (
            <Button key={p.alias} asChild variant="outline" className="h-10 w-full">
              <a id={`social-${p.alias}`} href={p.loginUrl} dangerouslySetInnerHTML={{ __html: kcSanitize(p.displayName) }} />
            </Button>
          ))}
        </div>
      )}>
      {realm.password && (
        <form id="kc-form-login" action={url.loginAction} method="post" className="space-y-4" onSubmit={() => { setBusy(true); return true; }}>
          {!usernameHidden && (
            <Field id="username" name="username" label={userLabel} defaultValue={login.username ?? ''} type="text" autoFocus autoComplete="username" error={fieldError} />
          )}
          <Field id="password" name="password" label={msgStr('password')} type="password" autoComplete="current-password" autoFocus={usernameHidden}
            error={usernameHidden ? fieldError : undefined} />
          <div className="flex items-center justify-between text-sm">
            {realm.rememberMe && !usernameHidden ? (
              <label className="flex items-center gap-2">
                <input id="rememberMe" name="rememberMe" type="checkbox" defaultChecked={!!login.rememberMe} className="size-4 rounded-sm accent-primary" />
                {msg('rememberMe')}
              </label>
            ) : <span />}
            {realm.resetPasswordAllowed && <a href={url.loginResetCredentialsUrl} className="text-primary hover:underline">{msg('doForgotPassword')}</a>}
          </div>
          <input type="hidden" id="id-hidden-input" name="credentialId" value={auth.selectedCredential} />
          <Button id="kc-login" name="login" type="submit" className="h-10 w-full" disabled={busy}>{msgStr('doLogIn')}</Button>
        </form>
      )}
    </Template>
  );
}
