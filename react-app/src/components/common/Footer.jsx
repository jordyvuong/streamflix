
/**
 * Composant Footer - Pied de page de StreamFlix
 * Affiche les liens d'aide, légaux et réseaux sociaux
 */
function Footer() {
  return (
    <footer className="streamflix-footer">
      <div className="container">
        <div className="row g-4">
          {/* Section Aide */}
          <div className="col-md-4">
            <h3 className="h5 mb-3">Aide</h3>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">Centre d'aide</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Contact</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Section Légal */}
          <div className="col-md-4">
            <h3 className="h5 mb-3">Légal</h3>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">Mentions légales</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Conditions d'utilisation</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Politique de confidentialité</a>
              </li>
            </ul>
          </div>

          {/* Section Réseaux sociaux */}
          <div className="col-md-4">
            <h3 className="h5 mb-3">Suivez-nous</h3>
            <p className="text-muted">Restez connectés sur nos réseaux</p>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="text-center">
          <p className="mb-0 text-muted">
            &copy; 2025 StreamFlix. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
