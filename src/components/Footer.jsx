import { BRAND } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="main-footer">
      <div className="footer-content">
        <p className="footer-logo">SofiM — Sofia &amp; Maria</p>
        <p className="footer-note">Social Media feita de perto, com estratégia e identidade real.</p>
        <p className="copyright">
          &copy; {year} {BRAND.name} Social Media. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
