import LnpLogo from '@/components/LnpLogo';
import { EMAILS, PHONE_NUMBERS, WEBSITE_DOMAIN } from '@/data/services';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <a className="brand footer-brand" href="#home" aria-label="Laxmi Narayan Printers home">
          <LnpLogo variant="compact" />
        </a>

        <div className="footer-meta-copy">
          <p>Thoughtfully printed. Professionally presented.</p>
          <div className="footer-links-row">
            {PHONE_NUMBERS.map((phone) => (
              <a key={phone.short} href={`tel:${phone.e164}`}>
                {phone.short}
              </a>
            ))}
            <span>·</span>
            <a href={`mailto:${EMAILS[0]}`}>{EMAILS[0]}</a>
            <span>·</span>
            <span>{WEBSITE_DOMAIN}</span>
          </div>
        </div>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
        <small className="copyright">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Laxmi Narayan
          Printers (LNP). C-38, Nehru Vihar, Kalyanpur, Lucknow - 226022.
        </small>

        <div className="developer-credit" aria-label="Website developer information">
          <div className="dev-profile">
            <img
              src="/assets/developer-avatar.png"
              alt="Harshal Nailwal profile avatar"
              className="dev-avatar"
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
            />
            <div className="dev-identity">
              <span className="dev-kicker">SITE DEVELOPED BY</span>
              <strong className="dev-name">Harshal Nailwal</strong>
            </div>
          </div>

          <div className="dev-links">
            <a
              href="mailto:harshalnailwal18@gmail.com"
              className="dev-pill"
              title="Email Harshal Nailwal"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                <path d="m3.5 6 6.5 4.8L16.5 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>harshalnailwal18@gmail.com</span>
            </a>

            <span className="dev-pill dev-pill--discord" title="Discord username">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
              </svg>
              <span>alt.zyro</span>
            </span>

            <a
              href="https://github.com/4ANSHU07"
              target="_blank"
              rel="noopener noreferrer"
              className="dev-pill dev-pill--github"
              title="GitHub profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub · 4ANSHU07 ↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
