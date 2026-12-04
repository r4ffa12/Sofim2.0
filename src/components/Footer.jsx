import { BRAND } from '../data/content';
import { DiamondDivider, SofimSeal } from './BrandElements';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="main-footer">
      <div className="footer-content">
        <SofimSeal light className="footer-seal" />
        <p className="footer-note">
          Social Media feita de perto por Maria &amp; Sofia — do primeiro roteiro ao resultado.
        </p>
        <DiamondDivider light className="footer-divider" />
        <p className="copyright">
          &copy; {year} {BRAND.name} Social Media &middot; {BRAND.handle} &middot; Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
