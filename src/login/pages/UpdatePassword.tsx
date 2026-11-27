import { useState } from 'react';
import type { PageProps } from 'keycloakify/login/pages/PageProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { Button } from '@/components/ui/button';
import type { KcContext, PageContext } from '../KcContext';
import type { I18n } from '../i18n';
import { Field } from './Field';

/** New password: after an administrator reset, from a "forgot password" e-mail link, or from Profile & settings. */
export default function UpdatePassword(props: PageProps<PageContext<'login-update-password.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { url, messagesPerField, isAppInitiatedAction } = kcContext;
  const { msg, msgStr } = i18n;
  const [busy, setBusy] = useState(false);
  const err = (f: string) => (messagesPerField.existsError(f) ? kcSanitize(messagesPerField.get(f)) : undefined);
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes}
      displayMessage={!messagesPerField.existsError('password', 'password-confirm')} headerNode={isAppInitiatedAction ? 'Change password' : 'Choose a new password'}>
      <p className="-mt-3 mb-6 text-sm text-muted-foreground">
        {isAppInitiatedAction ? 'Enter a new password for your account.' : 'Choose a password only you know to continue.'}
      </p>
      <form id="kc-passwd-update-form" action={url.loginAction} method="post" className="space-y-4" onSubmit={() => { setBusy(true); return true; }}>
        <Field id="password-new" name="password-new" label={msgStr('passwordNew')} type="password" autoComplete="new-password" autoFocus error={err('password')} />
        <Field id="password-confirm" name="password-confirm" label={msgStr('passwordConfirm')} type="password" autoComplete="new-password" error={err('password-confirm')} />
        <p className="text-xs text-muted-foreground">At least 12 characters, not your username or email.</p>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" id="logout-sessions" name="logout-sessions" value="on" defaultChecked className="size-4 accent-primary" />
          {msg('logoutOtherSessions')}
        </label>
        <div className="flex gap-2">
          <Button type="submit" className="h-10 flex-1" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</Button>
          {isAppInitiatedAction && <Button type="submit" name="cancel-aia" value="true" variant="outline" className="h-10">{msg('doCancel')}</Button>}
        </div>
      </form>
    </Template>
  );
}
