export default function Home() {
  return (
    <main>
      <header style={{ padding: "25px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        <h1>🔥 FIREWOOD EUROPE</h1>
        <nav>🇫🇷 Français | 🇩🇪 Deutsch</nav>
      </header>

      <section style={{ background: "#174d32", color: "white", padding: "70px 8%", textAlign: "center" }}>
        <h1 style={{ fontSize: "38px" }}>Votre bois de chauffage, en toute confiance.</h1>
        <p>Achetez et vendez du bois de chauffage auprès de professionnels en Europe.</p>
        <p>Allemagne • France • Belgique</p>
        <button style={{ background: "#e58b32", color: "white", padding: "15px 25px", border: "none", borderRadius: "8px" }}>
          Découvrir les annonces
        </button>
      </section>

      <section style={{ padding: "45px 8%", textAlign: "center" }}>
        <h2>Bienvenue sur Firewood Europe</h2>
        <p>Une marketplace spécialisée dans le bois de chauffage.</p>
        <h3>🔥 Des vendeurs professionnels</h3>
        <p>Des entreprises vérifiées pour acheter avec davantage de confiance.</p>
        <h3>🚚 Des offres de livraison</h3>
        <p>Comparez les offres selon votre région et vos besoins.</p>
        <h3>🌍 Deux langues disponibles</h3>
        <p>Français et allemand pour faciliter les échanges.</p>
      </section>

      <section style={{ background: "#ffffff", padding: "40px 8%", textAlign: "center" }}>
        <h2>Vous êtes vendeur professionnel ?</h2>
        <p>Rejoignez notre marketplace et développez votre activité.</p>
        <button style={{ background: "#e58b32", color: "white", padding: "15px 25px", border: "none", borderRadius: "8px" }}>
          Devenir vendeur
        </button>
      </section>

      <footer style={{ padding: "25px", textAlign: "center" }}>
        <p>© 2026 FIREWOOD EUROPE</p>
        <p>Allemagne • France • Belgique</p>
        <p>Confidentialité | Conditions générales | Contact</p>
      </footer>
    </main>
  );
}
