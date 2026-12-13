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
      </div>
    </footer>
  );
}
