const PORTFOLIO_URL = 'https://abdo-oraby.myftp.org';
const PORTFOLIO_LABEL = 'abdo-oraby.myftp.org';

/** Developer signature. English only, always LTR. Colors come from the theme via .dev-credit in index.css. */
export function DevCredit({ className = '' }: { className?: string }) {
  return (
    <div className={`dev-credit ${className}`} dir="ltr">
      <span className="dev-credit__label">Designed &amp; Developed by</span>
      <a className="dev-credit__link" href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" aria-label="Abdelrahman Oraby — portfolio">
        <span className="dev-credit__name">Abdelrahman Oraby</span>
        <span className="dev-credit__url">{PORTFOLIO_LABEL}</span>
      </a>
    </div>
  );
}
