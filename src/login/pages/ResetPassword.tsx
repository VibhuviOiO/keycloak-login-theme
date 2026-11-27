import type { PageProps } from 'keycloakify/login/pages/PageProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { KcContext, PageContext } from '../KcContext';
import type { I18n } from '../i18n';
import { Field } from './Field';

/** "Forgot password?": Keycloak e-mails a link to choose a new password. */
export default function ResetPassword(props: PageProps<PageContext<'login-reset-password.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { url, realm, auth, messagesPerField } = kcContext;
  const { msg, msgStr } = i18n;
  const label = !realm.loginWithEmailAllowed ? msgStr('username') : realm.registrationEmailAsUsername ? msgStr('email') : msgStr('usernameOrEmail');
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes}
      displayMessage={!messagesPerField.existsError('username')} headerNode={msg('emailForgotTitle')}>
      <form id="kc-reset-password-form" action={url.loginAction} method="post" className="space-y-4">
        <p className="text-sm text-muted-foreground">{realm.duplicateEmailsAllowed ? msg('emailInstructionUsername') : msg('emailInstruction')}</p>
        <Field id="username" name="username" label={label} defaultValue={auth.attemptedUsername ?? ''} autoFocus autoComplete="username"
          error={messagesPerField.existsError('username') ? kcSanitize(messagesPerField.get('username')) : undefined} />
        <Button type="submit" className="h-10 w-full">{msgStr('doSubmit')}</Button>
        <a href={url.loginUrl} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"><ArrowLeft className="size-4" />{msg('backToLogin')}</a>
      </form>
    </Template>
  );
}
