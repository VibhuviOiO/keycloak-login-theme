import { Suspense, lazy } from 'react';
import type { ClassKey } from 'keycloakify/login';
import DefaultPage from 'keycloakify/login/DefaultPage';
import type { KcContext } from './KcContext';
import { useI18n } from './i18n';
import Template from './Template';
import Login from './pages/Login';
import ResetPassword from './pages/ResetPassword';
import ConfigTotp from './pages/ConfigTotp';
import UpdatePassword from './pages/UpdatePassword';
import { ErrorPage, InfoPage, LoginOtp, LogoutConfirm, PageExpired } from './pages/Simple';

const UserProfileFormFields = lazy(() => import('keycloakify/login/UserProfileFormFields'));

// Pages drawn here use the shadcn components; every other Keycloak page renders inside the same frame (.kit-fallback).
const classes = {} satisfies { [key in ClassKey]?: string };

export default function KcPage({ kcContext }: { kcContext: KcContext }) {
  const { i18n } = useI18n({ kcContext });
  const common = { i18n, Template, classes, doUseDefaultCss: false } as const;
  return (
    <Suspense>
      {(() => {
        switch (kcContext.pageId) {
          case 'login.ftl': return <Login kcContext={kcContext} {...common} />;
          case 'login-reset-password.ftl': return <ResetPassword kcContext={kcContext} {...common} />;
          case 'error.ftl': return <ErrorPage kcContext={kcContext} {...common} />;
          case 'info.ftl': return <InfoPage kcContext={kcContext} {...common} />;
          case 'logout-confirm.ftl': return <LogoutConfirm kcContext={kcContext} {...common} />;
          case 'login-page-expired.ftl': return <PageExpired kcContext={kcContext} {...common} />;
          case 'login-otp.ftl': return <LoginOtp kcContext={kcContext} {...common} />;
          case 'login-config-totp.ftl': return <ConfigTotp kcContext={kcContext} {...common} />;
          case 'login-update-password.ftl': return <UpdatePassword kcContext={kcContext} {...common} />;
          default:
            return <DefaultPage kcContext={kcContext} {...common} UserProfileFormFields={UserProfileFormFields} doMakeUserConfirmPassword />;
        }
      })()}
    </Suspense>
  );
}
