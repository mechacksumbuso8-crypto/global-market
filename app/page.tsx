
import {
  getMarketplaceCategories,
  getApprovedProducts,
} from "@/lib/supabase";

type HomeProps = {
  searchParams?: Promise<{ recherche?: string }>;
};

const categories = [
  { icon: "👕", name: "Mode" },
  { icon: "📱", name: "Électronique" },
  { icon: "🏠", name: "Maison" },
  { icon: "✨", name: "Beauté" },
  { icon: "📚", name: "Produits numériques" },
];

const products = [
  {
    icon: "🎒",
    name: "Sac urbain",
    category: "Mode",
    description: "Exemple de produit physique",
    price: "Prix à confirmer",
  },
  {
    icon: "🎧",
    name: "Écouteurs sans fil",
    category: "Électronique",
    description: "Exemple de produit physique",
    price: "Prix à confirmer",
  },
  {
    icon: "💡",
    name: "Lampe de bureau",
    category: "Maison",
    description: "Exemple de produit physique",
    price: "Prix à confirmer",
  },
  {
    icon: "📘",
    name: "Guide marketing avec l'IA",
    category: "Numérique",
    description: "Exemple de produit numérique",
    price: "Prix à confirmer",
  },
];

const iconByCategory: Record<string, string> = {
  mode: "👕",
  electronique: "📱",
  maison: "🏠",
  beaute: "✨",
  "produits-numeriques": "📚",
};

const steps = [
  {
    number: "01",
    title: "Demande du vendeur",
    description:
      "Le vendeur crée une demande et présente son activité à GLOBAL MARKET.",
  },
  {
    number: "02",
    title: "Vérification",
    description:
      "Notre équipe examine la demande avant d'autoriser la publication.",
  },
  {
    number: "03",
    title: "Publication",
    description:
      "Après approbation, le vendeur pourra proposer ses produits.",
  },
];

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const searchTerm = (params?.recherche ?? "").trim();
  const normalizedSearch = searchTerm.toLocaleLowerCase("fr");

  const [liveCategories, liveProducts] = await Promise.all([
    getMarketplaceCategories(),
    getApprovedProducts(),
  ]);

  const displayedCategories =
    liveCategories.length > 0
      ? liveCategories.map((category) => ({
          icon: iconByCategory[category.slug] ?? "🛍️",
          name: category.name,
        }))
      : categories;

  const allDisplayedProducts =
    liveProducts.length > 0
      ? liveProducts.map((product) => ({
          icon: product.product_type === "digital" ? "📘" : "🛍️",
          name: product.title,
          category:
            product.product_type === "digital"
              ? "Produit numérique"
              : "Produit physique",
          description: product.description,
          price: `${Number(product.price).toFixed(2)} ${product.currency}`,
          isDemo: false,
        }))
      : products.map((product) => ({
          ...product,
          isDemo: true,
        }));

  const displayedProducts = normalizedSearch
    ? allDisplayedProducts.filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLocaleLowerCase("fr")
          .includes(normalizedSearch)
      )
    : allDisplayedProducts;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="logo">
            GLOBAL <span>MARKET.</span>
          </a>

          <nav className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#categories">Catégories</a>
            <a href="#produits">Produits</a>
            <a href="#vendeurs">Vendeurs</a>
          </nav>

          <a href="#vendeurs" className="btn btn-primary">
            Devenir vendeur
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="container">
            <div className="hero-content">
              <span className="hero-tag">
                🌍 Une marketplace ouverte sur le monde
              </span>

              <h1>
                Le monde entier,
                <br />
                à portée de main.
              </h1>

              <p>
                Découvrez des produits physiques et numériques proposés
                par des vendeurs du monde entier. Achetez, explorez et
                développez votre activité avec GLOBAL MARKET.
              </p>

              <div className="hero-actions">
                <a href="#produits" className="btn btn-primary">
                  Découvrir les produits
                </a>
                <a href="#vendeurs" className="btn btn-accent">
                  Vendre sur la plateforme
                </a>
              </div>

              <form action="/" method="get" className="search-box">
                <input
                  type="search"
                  name="recherche"
                  defaultValue={searchTerm}
                  placeholder="Que recherchez-vous aujourd'hui ?"
                  aria-label="Rechercher un produit"
                />
                <button type="submit" className="btn btn-primary">
                  Rechercher
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="container">
            <div className="section-heading">
              <h2>Explorez nos catégories</h2>
              <p>
                Différents univers de produits réunis sur une seule
                plateforme.
              </p>
            </div>

            <div className="category-grid">
              {displayedCategories.map((category) => (
                <a
                  href="#produits"
                  className="category-card"
                  key={category.name}
                >
                  <span className="category-icon">
                    {category.icon}
                  </span>
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="produits">
          <div className="container">
            <div className="section-heading">
              <h2>
                {searchTerm
                  ? `Résultats pour : ${searchTerm}`
                  : "Découvrez des produits"}
              </h2>
              <p>
                {liveProducts.length > 0
                  ? "Produits publiés et approuvés sur GLOBAL MARKET."
                  : "Les annonces réelles apparaîtront ici après approbation des vendeurs."}
              </p>
            </div>

            {displayedProducts.length > 0 ? (
              <div className="product-grid">
                {displayedProducts.map((product) => (
                  <article className="product-card" key={product.name}>
                    <div className="product-image" aria-hidden="true">
                      {product.icon}
                    </div>

                    <div className="product-info">
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="product-price">
                        {product.price}
                      </div>

                      {product.isDemo && (
                        <span className="demo-label">
                          Produit de démonstration
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p>
                Aucun produit ne correspond à votre recherche.
                Essayez un autre mot.
              </p>
            )}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Comment fonctionne GLOBAL MARKET ?</h2>
              <p>
                Un processus de validation pour organiser les publications
                des vendeurs.
              </p>
            </div>

            <div className="info-grid">
              {steps.map((step) => (
                <article className="info-card" key={step.number}>
                  <span className="hero-tag">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="seller-section" id="vendeurs">
          <div className="container">
            <h2>Vous souhaitez vendre dans le monde entier ?</h2>
            <p>
              GLOBAL MARKET accueille les vendeurs de différents pays.
              Soumettez votre demande d'accès. Après vérification et
              approbation, vous pourrez préparer vos annonces.
            </p>

            <a
              href="mailto:contact@globalmarket.example"
              className="btn btn-accent"
            >
              Nous contacter
            </a>

            <p>
              Les paiements et les commandes seront organisés directement
              entre acheteurs et vendeurs au lancement. Les paiements
              intégrés seront étudiés dans une prochaine version.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <a href="#" className="logo">
              GLOBAL <span>MARKET.</span>
            </a>
            <p>Le commerce international sans frontières.</p>
          </div>

          <p>Fondé par Mechack Sumbuso · © 2026 GLOBAL MARKET</p>
        </div>
      </footer>
    </>
  );
}
