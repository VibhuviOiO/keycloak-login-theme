import type { PageProps } from 'keycloakify/login/pages/PageProps';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { Button } from '@/components/ui/button';
import type { KcContext, PageContext } from '../KcContext';
import type { I18n } from '../i18n';
import { Field } from './Field';

/** Two-step verification setup (Keycloak required action CONFIGURE_TOTP). */
export default function ConfigTotp(props: PageProps<PageContext<'login-config-totp.ftl'>, I18n>) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { url, isAppInitiatedAction, totp, mode, messagesPerField } = kcContext;
  const { msg, msgStr } = i18n;
  const manual = mode === 'manual';
  const codeError = messagesPerField.existsError('totp') ? kcSanitize(messagesPerField.get('totp')) : undefined;
  const labelError = messagesPerField.existsError('userLabel') ? kcSanitize(messagesPerField.get('userLabel')) : undefined;
  return (
    <Template kcContext={kcContext as KcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes}
      displayMessage={!messagesPerField.existsError('totp', 'userLabel')} headerNode={msg('loginTotpTitle')}>
      <div className="space-y-5">
        <ol className="space-y-4 text-sm">
          <li className="space-y-1">
            <p className="font-medium">1. Install an authenticator app</p>
            <p className="text-muted-foreground">{totp.supportedApplications.map((a) => msgStr(a as never)).join(', ')}</p>
          </li>
          <li className="space-y-2">
            <p className="font-medium">2. {manual ? 'Enter this key in the app' : 'Scan this code with the app'}</p>
            {manual ? (
              <div className="space-y-2">
                <code className="block rounded-lg border bg-muted/50 px-3 py-2 font-mono text-sm tracking-wider break-all">{totp.totpSecretEncoded}</code>
                <p className="text-xs text-muted-foreground">
                  {totp.policy.type === 'totp' ? 'Time-based' : 'Counter-based'} · {totp.policy.algorithm.replace('Hmac', '')} · {totp.policy.digits} digits
                  {totp.policy.type === 'totp' ? ` · ${totp.policy.period} s` : ''}
                </p>
                <a href={totp.qrUrl} className="text-sm text-primary hover:underline">Scan a QR code instead</a>
              </div>
            ) : (
              <div className="space-y-2">
                <img src={`data:image/png;base64,${totp.totpSecretQrCode}`} alt="QR code for the authenticator app" className="size-44 rounded-lg border bg-white p-2" />
                <a href={totp.manualUrl} className="text-sm text-primary hover:underline">Can&apos;t scan? Enter a key instead</a>
              </div>
            )}
          </li>
          <li className="font-medium">3. Enter the {totp.policy.digits}-digit code the app shows</li>
        </ol>
        <form id="kc-totp-settings-form" action={url.loginAction} method="post" className="space-y-4">
          <Field id="totp" name="totp" label={msgStr('authenticatorCode')} autoComplete="one-time-code" inputMode="numeric" autoFocus error={codeError} />
          <input type="hidden" id="totpSecret" name="totpSecret" value={totp.totpSecret} />
          {mode && <input type="hidden" id="mode" value={mode} />}
          <Field id="userLabel" name="userLabel" label={msgStr('loginTotpDeviceName')} placeholder="e.g. Work phone" error={labelError} />
          <div className="flex gap-2">
            <Button id="saveTOTPBtn" type="submit" className="h-10 flex-1">{msgStr('doSubmit')}</Button>
            {isAppInitiatedAction && (
              <Button id="cancelTOTPBtn" type="submit" name="cancel-aia" value="true" variant="outline" className="h-10">{msg('doCancel')}</Button>
            )}
          </div>
        </form>
      </div>
    </Template>
  );
}
