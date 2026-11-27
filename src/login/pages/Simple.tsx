import type { PageProps } from 'keycloakify/login/pages/PageProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { KcContext, PageContext } from '../KcContext';
import type { I18n } from '../i18n';
import { Field } from './Field';

const back = 'inline-flex items-center gap-1.5 text-sm text-primary hover:underline';

export function ErrorPage(props: PageProps<PageContext<'error.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { message, client, skipLink } = kcContext;
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} displayMessage={false} headerNode={i18n.msg('errorTitle')}>
      <div className="space-y-5">
        <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
        {!skipLink && client?.baseUrl && <a href={client.baseUrl} className={back}><ArrowLeft className="size-4" />{i18n.msg('backToApplication')}</a>}
      </div>
    </Template>
  );
}

export function InfoPage(props: PageProps<PageContext<'info.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { messageHeader, message, requiredActions, skipLink, pageRedirectUri, actionUri, client } = kcContext;
  const { msg, advancedMsgStr } = i18n;
  const html = message.summary + (requiredActions ? `<b> ${requiredActions.map((a) => advancedMsgStr(`requiredAction.${a}`)).join(', ')}</b>` : '');
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} displayMessage={false}
      headerNode={messageHeader ? <span dangerouslySetInnerHTML={{ __html: kcSanitize(messageHeader) }} /> : msg('loginAccountTitle')}>
      <div className="space-y-5">
        <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: kcSanitize(html) }} />
        {!skipLink && (pageRedirectUri || actionUri || client.baseUrl) && (
          pageRedirectUri ? <a href={pageRedirectUri} className={back}><ArrowLeft className="size-4" />{msg('backToApplication')}</a>
            : actionUri ? <Button asChild className="h-10 w-full"><a href={actionUri}>{msg('proceedWithAction')}</a></Button>
              : <a href={client.baseUrl} className={back}><ArrowLeft className="size-4" />{msg('backToApplication')}</a>
        )}
      </div>
    </Template>
  );
}

export function LogoutConfirm(props: PageProps<PageContext<'logout-confirm.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { url, client, logoutConfirm } = kcContext;
  const { msg, msgStr } = i18n;
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} headerNode={msg('logoutConfirmTitle')}>
      <form action={url.logoutConfirmAction} method="POST" className="space-y-5">
        <p className="text-sm text-muted-foreground">{msg('logoutConfirmHeader')}</p>
        <input type="hidden" name="session_code" value={logoutConfirm.code} />
        <Button id="kc-logout" name="confirmLogout" type="submit" className="h-10 w-full">{msgStr('doLogout')}</Button>
        {!logoutConfirm.skipLink && client.baseUrl && <a href={client.baseUrl} className={back}><ArrowLeft className="size-4" />{msg('backToApplication')}</a>}
      </form>
    </Template>
  );
}

export function PageExpired(props: PageProps<PageContext<'login-page-expired.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { url } = kcContext;
  const { msg } = i18n;
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} displayMessage={false} headerNode={msg('pageExpiredTitle')}>
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">This sign-in page was open too long. Start again, or continue where you left off.</p>
        <Button asChild className="h-10 w-full"><a id="loginRestartLink" href={url.loginRestartFlowUrl}>Start sign-in again</a></Button>
        <Button asChild variant="outline" className="h-10 w-full"><a id="loginContinueLink" href={url.loginAction}>Continue</a></Button>
      </div>
    </Template>
  );
}

export function LoginOtp(props: PageProps<PageContext<'login-otp.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { otpLogin, url, messagesPerField } = kcContext;
  const { msg, msgStr } = i18n;
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes}
      displayMessage={!messagesPerField.existsError('totp')} headerNode={msg('doLogIn')}>
      <form id="kc-otp-login-form" action={url.loginAction} method="post" className="space-y-4">
        <p className="text-sm text-muted-foreground">Enter the code from your authenticator app.</p>
        {otpLogin.userOtpCredentials.length > 1 && (
          <fieldset className="space-y-2">
            {otpLogin.userOtpCredentials.map((c) => (
              <label key={c.id} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                <input type="radio" name="selectedCredentialId" value={c.id} defaultChecked={c.id === otpLogin.selectedCredentialId} className="accent-primary" />
                {c.userLabel}
              </label>
            ))}
          </fieldset>
        )}
        <Field id="otp" name="otp" label={msgStr('loginOtpOneTime')} autoComplete="one-time-code" inputMode="numeric" autoFocus
          error={messagesPerField.existsError('totp') ? kcSanitize(messagesPerField.get('totp')) : undefined} />
        <Button id="kc-login" name="login" type="submit" className="h-10 w-full">{msgStr('doLogIn')}</Button>
      </form>
    </Template>
  );
}
