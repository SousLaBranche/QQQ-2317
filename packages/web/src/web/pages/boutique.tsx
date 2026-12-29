import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Flower2,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { productFormats, products, money, type Product } from "../../catalog";
import { flavor, resolveCartItem, type CoffretLine } from "../../coffrets";
import { Coffrets } from "../components/coffrets";
import { DELIVERY_EXPANSION, DELIVERY_LOCATIONS, deliveryZones } from "../../delivery";
import { DeliveryGuide, DeliveryMethod } from "../components/delivery-guide";
import { SyrupGuide } from "../components/syrup-guide";
import { CommentCommander, Questions } from "../components/aide";
import { RecettesApercu, RecettesPage } from "../components/recettes";
import { moments, recettes, tastings, type Moment } from "../../degustation";
import { useOrderStatus } from "../queries/shop";

const CONTACT_EMAIL = "lessecretsdecelinepro@gmail.com";

type Cart = Record<string, number>;
type CollectionCategory = "phares" | Product["category"] | "all";

const featuredIds = ["gelee-cafe-bourbon-pointu", "patate", "ail-gingembre"];
const productsByCategory: Record<CollectionCategory, Product[]> = {
  phares: featuredIds.flatMap((id) => products.filter((product) => product.id === id)),
  confitures: products.filter((product) => product.category === "confitures"),
  sirops: products.filter((product) => product.category === "sirops"),
  all: products,
};
const collectionTabs: { id: CollectionCategory; label: string }[] = [
  { id: "all", label: "Tout découvrir" },
  { id: "confitures", label: "Les confitures" },
  { id: "sirops", label: "Les sirops" },
  { id: "phares", label: "Produits phares" },
];
const navLinks: { href: string; label: string; category?: CollectionCategory }[] = [
  { href: "/?categorie=confitures#collection", label: "Les confitures", category: "confitures" },
  { href: "/?categorie=sirops#collection", label: "Les sirops", category: "sirops" },
  { href: "/#coffrets", label: "Les coffrets" },
  { href: "/recettes", label: "Recettes" },
  { href: "/guide-des-sirops", label: "Guide des sirops" },
  { href: "/#histoire", label: "Notre histoire" },
  { href: "/#contact", label: "Contact" },
];
const univers: { title: string; text: string; image: string; href: string; category?: CollectionCategory }[] = [
  { title: "Confitures", text: "À tartiner, à partager", image: "/images/confiture-mangue.webp", href: "#collection", category: "confitures" },
  { title: "Sirops", text: "Au verre et en cuisine", image: "/images/bissap-style-coffrets.webp", href: "#collection", category: "sirops" },
  { title: "Coffrets", text: "Prêts à offrir ou à composer", image: "/images/coffret-gouter-creole-confitures.webp", href: "#coffrets" },
  { title: "Recettes", text: "Des idées toutes simples", image: "/images/hero-tropicale.jpg", href: "/recettes" },
];
// Mélange confitures et sirops affiché avant « Voir tous les produits ».
const previewIds = ["gelee-cafe-bourbon-pointu", "patate", "mangue", "bissap", "faham", "ail-gingembre"];
const pageTitles = { guide: "Guide des sirops", recettes: "Idées recettes" };
const searchable = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function FormatSelect({ product, value, onChange }: {
  product: Product;
  value: string;
  onChange: (id: string) => void;
}) {
  const formats = productFormats.get(product.id);
  if (!formats || formats.length < 2) return null;
  return (
    <label className="product-format">
      <span>Format</span>
      <select aria-label={`Format — ${product.name}`} value={value} onChange={(event) => onChange(event.target.value)}>
        {formats.map((format) => (
          <option key={format.id} value={format.id}>{format.size} · {money(format.price)}</option>
        ))}
      </select>
    </label>
  );
}

function productType(product: Product) {
  return product.kind === "gelée" ? "GELÉE" : product.category === "confitures" ? "CONFITURE" : "SIROP";
}

function ProductImage({ product }: { product: Product }) {
  return product.image ? (
    <img src={product.image} alt={product.name} loading="lazy" style={product.imageFit ? { objectFit: product.imageFit, objectPosition: "center", background: "#f1eee6" } : undefined} />
  ) : (
    <div className="missing-photo" style={{ background: product.color }}>
      <Flower2 size={42} strokeWidth={1} />
      <span>Photo à venir</span>
    </div>
  );
}
export default function Boutique({ page }: { page?: keyof typeof pageTitles }) {
  const [category, setCategory] = useState<CollectionCategory>(() => {
    const requested = new URLSearchParams(window.location.search).get("categorie");
    return collectionTabs.find(({ id }) => id === requested)?.id ?? "all";
  });
  const [search, setSearch] = useState("");
  const [moment, setMoment] = useState<Moment | null>(null);
  const [showAll, setShowAll] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<Cart>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("celine-cart") || "{}") as Cart;
      return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
        Number.isInteger(quantity) && quantity > 0 && quantity <= 99 && resolveCartItem(id),
      ));
    } catch {
      return {};
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [formatIds, setFormatIds] = useState<Record<string, string>>({});
  const chosenFormat = (product: Product) =>
    productFormats.get(product.id)?.find((format) => format.id === formatIds[product.id]) ?? product;
  const chooseFormat = (product: Product, id: string) =>
    setFormatIds((previous) => ({ ...previous, [product.id]: id }));
  const selectedFormat = selected ? chosenFormat(selected) : null;
  const [deliveryCommune, setDeliveryCommune] = useState("");
  const [toast, setToast] = useState("");
  const [info, setInfo] = useState("");
  const orderId = new URLSearchParams(window.location.search).get("order") || "";
  const order = useOrderStatus(orderId);
  const cartDialog = useRef<HTMLDialogElement>(null);
  const productDialog = useRef<HTMLDialogElement>(null);
  const infoDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (page) {
      const previousTitle = document.title;
      document.title = `${pageTitles[page]} | Les Secrets de Céline`;
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
      return () => { document.title = previousTitle; };
    }
    if (hash === "guide-des-sirops") {
      window.location.replace("/guide-des-sirops");
      return;
    }
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
  }, [page]);
  useEffect(() => {
    localStorage.setItem("celine-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    if (cartOpen) cartDialog.current?.showModal();
    else cartDialog.current?.close();
  }, [cartOpen]);
  useEffect(() => {
    if (selected) productDialog.current?.showModal();
    else productDialog.current?.close();
  }, [selected]);
  useEffect(() => {
    if (info) infoDialog.current?.showModal();
    else infoDialog.current?.close();
  }, [info]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (order.data?.status === "PAID") {
      setCart({});
      setInfo(
        "Paiement confirmé par SumUp. Merci pour votre commande ! Contactez Céline au 06 93 86 73 50 pour convenir des modalités de votre commande.",
      );
    }
  }, [order.data?.status]);
  const cartItems = Object.keys(cart).flatMap((id) => {
    const item = resolveCartItem(id);
    return item ? [item] : [];
  });
  const count = cartItems.reduce((sum, item) => sum + cart[item.id], 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  const selectedZone = deliveryZones.find((zone) => zone.code === deliveryCommune);
  const deliveryFee = selectedZone?.fee;
  const orderEmailBody = [
    "Bonjour Céline,",
    "",
    "Je souhaite commander :",
    ...cartItems.map((item) => "contents" in item
      ? `- ${cart[item.id]} × ${item.name} — ${item.contents.map(flavor).join(" + ")} (${money(item.price)} / coffret)`
      : `- ${cart[item.id]} × ${item.name} (${item.size})`),
    "",
    `Livraison souhaitée à : ${selectedZone?.name ?? "[votre commune]"}`,
    "",
    "Merci !",
  ].join("\r\n");
  const orderEmailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Commande — Les Secrets de Céline")}&body=${encodeURIComponent(orderEmailBody)}`;
  const change = (id: string, by: number) =>
    setCart((old) => {
      const next = { ...old };
      next[id] = Math.min(99, Math.max(0, (next[id] || 0) + by));
      if (!next[id]) delete next[id];
      return next;
    });
  const add = (p: Product) => {
    change(p.id, 1);
    setToast(`${p.name} (${p.size}) : ajouté au panier`);
  };
  const addCoffret = (line: CoffretLine) => {
    if ((cart[line.id] || 0) >= 99) {
      setToast("Quantité maximale atteinte pour ce coffret.");
      return;
    }
    change(line.id, 1);
    setToast(`${line.name} : ajouté au panier`);
  };
  const navigate = (cat: CollectionCategory) => {
    setCategory(cat);
    setMoment(null);
    setSearch("");
    setMobileMenu(false);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };
  const matching = productsByCategory[category].filter((product) =>
    (!moment || tastings[product.id]?.moment === moment) && searchable(product.name).includes(searchable(search.trim())),
  );
  const preview = category === "all" && !moment && !search && !showAll;
  const visible = preview ? products.filter((product) => previewIds.includes(product.id)) : matching;
  const selectedTasting = selected && tastings[selected.id];
  const selectedRecipe = selected && recettes.find((recette) => recette.productId === selected.id);
  const alsoLike = selectedTasting
    ? products.filter((product) => product.id !== selected.id && tastings[product.id]?.moment === selectedTasting.moment).slice(0, 2)
    : [];
  return (
    <>
      <div className="announcement">
        <span>Un petit goût de La Réunion, un grand moment de douceur.</span>
        <span>
          <MapPin size={12} /> Saint-Joseph · La Réunion
        </span>
      </div>
      <header className="header shell" id="accueil">
        <a href={page ? "/" : "#accueil"} className="brand">
          <img className="brand-mark" src="/images/monogramme-celine.png" alt="" width={242} height={284} />
          <span>
            Les Secrets de Céline<small>CONFITURES & SIROPS</small>
          </span>
        </a>
        <nav className={mobileMenu ? "nav mobile-open" : "nav"}>
          {navLinks.map(({ href, label, category: target }) => (
            <a
              key={label}
              href={page || !target ? href : "#collection"}
              aria-current={page && href === window.location.pathname ? "page" : undefined}
              onClick={() => (page || !target ? setMobileMenu(false) : navigate(target))}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          {!page && <button
            className="search-toggle"
            aria-label="Rechercher un produit"
            onClick={() => {
              navigate("all");
              searchInput.current?.focus({ preventScroll: true });
            }}
          >
            <Search size={21} />
          </button>}
          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
            aria-label={`Ouvrir le panier, ${count} articles`}
          >
            <ShoppingBag size={21} />
            <span>{count}</span>
          </button>
          <button
            className="menu-button"
            aria-label="Menu"
            onClick={() => setMobileMenu((v) => !v)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main>
        {page === "guide" ? (
          <SyrupGuide onDiscover={setSelected} />
        ) : page === "recettes" ? (
          <RecettesPage onDiscover={setSelected} />
        ) : (
          <>
            <section className="hero shell">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="tiny-line" /> UNE ÎLE. MILLE SAVEURS.
                </div>
                <h1>
                  Les secrets
                  <br />
                  de Céline<span>Une île à savourer.</span>
                </h1>
                <p>
                  Des confitures gourmandes, des sirops surprenants.
                  <br className="desktop-br" /> Et toute la douceur de La Réunion, dans un petit pot.
                </p>
                <button className="button lemon" onClick={() => navigate("confitures")}>
                  Découvrir les confitures <ArrowRight size={18} />
                </button>
                <a className="hero-gift" href="#coffrets">Offrir un coffret</a>
                <div className="hero-location">
                  <MapPin size={15} /> Saint-Joseph · La Réunion
                </div>
              </div>
              <div className="hero-photo">
                <img
                  src="/images/douceurs-ambiance.jpg"
                  alt="Composition d’ambiance tropicale de confitures, sirops, mangue et fruits de la passion"
                />
                <span className="hero-note">Les petits plaisirs font les grands bonheurs.</span>
                <button
                  className="scroll-circle"
                  aria-label="Voir la collection"
                  onClick={() => navigate("all")}
                >
                  <ArrowDown size={24} />
                </button>
              </div>
            </section>
            <div className="values shell">
              <span>
                <Leaf /> Des saveurs à découvrir
              </span>
              <span>
                <Flower2 /> Confitures & sirops de Céline
              </span>
              <span>
                <MapPin /> Livraison à {DELIVERY_LOCATIONS}
              </span>
            </div>
            {orderId && order.data?.status !== "PAID" && (
              <div className="order-status shell">
                {order.isLoading
                  ? "Vérification du paiement…"
                  : order.isError
                    ? "Le paiement n’a pas pu être vérifié. Contactez Céline."
                    : order.data?.status === "FAILED"
                      ? "Le paiement a échoué. Aucun paiement confirmé."
                      : "Paiement non confirmé. Vérifiez le statut avant de réessayer."}
                <button onClick={() => order.refetch()} disabled={order.isFetching}>
                  Actualiser
                </button>
              </div>
            )}
            <nav className="univers shell" aria-label="Nos univers">
              {univers.map(({ title, text, image, href, category: target }) => (
                <a key={title} href={href} onClick={target ? () => navigate(target) : undefined}>
                  <img src={image} alt="" width={600} height={600} />
                  <span><strong>{title}</strong>{text}</span>
                </a>
              ))}
            </nav>
            <section className="collection shell" id="collection">
              <div className="section-heading">
                <div>
                  <div className="eyebrow green">LES PETITS BONHEURS EN POT</div>
                  <h2>Une collection pleine de soleil</h2>
                </div>
                <p>
                  Des fruits, des fleurs, des découvertes.
                  <br />
                  Trouvez votre prochaine douceur.
                </p>
              </div>
              <div className="collection-toolbar">
                <div className="tabs" role="tablist" aria-label="Catégories de produits">
                  {collectionTabs.map(({ id, label }) => (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={category === id}
                      className={category === id ? "active" : ""}
                      onClick={() => {
                        setCategory(id);
                        setMoment(null);
                      }}
                    >
                      {label} {id !== "all" && <span>{String(productsByCategory[id].length).padStart(2, "0")}</span>}
                    </button>
                  ))}
                </div>
                <span className="collection-count" aria-live="polite">{matching.length} {matching.length > 1 ? "douceurs" : "douceur"} à découvrir</span>
              </div>
              <div className="collection-filters">
                <fieldset className="moment-chips" aria-label="Choisir selon le moment">
                  <span>Une envie…</span>
                  {moments.map(({ id, label }) => (
                    <button
                      key={id}
                      aria-pressed={moment === id}
                      onClick={() => {
                        setCategory("all");
                        setMoment(moment === id ? null : id);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </fieldset>
                <label className="search-field">
                  <Search size={18} />
                  <input
                    ref={searchInput}
                    aria-label="Rechercher une saveur"
                    placeholder="Rechercher une saveur…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button type="button" aria-label="Effacer la recherche" onClick={() => setSearch("")}>
                      <X size={18} />
                    </button>
                  )}
                </label>
              </div>
              <div className="product-grid">
                {visible.map((p) => {
                  const format = chosenFormat(p);
                  return (
                    <article className="product" key={p.id}>
                      <button
                        className={p.generated ? "product-image reconstructed-image" : "product-image"}
                        onClick={() => setSelected(p)}
                        aria-label={`Découvrir ${p.name}`}
                      >
                        <ProductImage product={p} />
                        <span className="size-pill">{format.size}</span>
                        {p.id === featuredIds[0] && (category === "phares" || category === "confitures") && (
                          <span className="discovery-pill">À découvrir</span>
                        )}
                      </button>
                      <div className="product-type">
                        {productType(p)}
                      </div>
                      <button className="product-name" onClick={() => setSelected(p)}>
                        {p.name}
                      </button>
                      <p>{p.note.split("\n\n")[0]}</p>
                      <FormatSelect product={p} value={format.id} onChange={(id) => chooseFormat(p, id)} />
                      <div className="product-bottom">
                        <strong>{money(format.price)}</strong>
                        <button onClick={() => add(format)} aria-label={`Ajouter ${p.name} au panier`}>
                          <Plus size={16} /> Ajouter
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              {preview && (
                <button className="button forest show-all" onClick={() => setShowAll(true)}>
                  Voir les {products.length} produits <ArrowDown size={18} />
                </button>
              )}
              {!visible.length && (
                <div className="empty-results">
                  Aucune saveur ne correspond à votre recherche.
                  <button
                    onClick={() => {
                      setSearch("");
                      setMoment(null);
                      setCategory("all");
                    }}
                  >
                    Voir tous les produits
                  </button>
                </div>
              )}
              <div className="collection-footer">
                <span>Petit format, grand plaisir. À offrir… ou à garder pour soi.</span>
                <Leaf size={20} />
              </div>
            </section>
            <Coffrets onAdd={addCoffret} />
            <RecettesApercu />
            <section className="story shell" id="histoire">
              <div className="story-image">
                <img
                  src="/images/hero-tropicale.jpg"
                  alt="Composition tropicale de fruits, confitures et sirops — composition d’ambiance"
                  loading="lazy"
                />
                <span>Les vraies douceurs de Céline.</span>
              </div>
              <div className="story-copy">
                <div className="eyebrow green">DE SAINT-JOSEPH, AVEC DOUCEUR</div>
                <h2>
                  Derrière chaque pot,
                  <br />
                  un secret à partager.
                </h2>
                <p>
                  Bienvenue chez Les Secrets de Céline. À Saint-Joseph, à La Réunion, Céline vous fait
                  découvrir ses confitures et ses sirops : des associations tropicales, des fleurs et
                  des saveurs qui éveillent la curiosité.
                </p>
                <p>
                  Une envie de goûter, une question sur une recette ou un cadeau à composer ? Le plus
                  simple, c’est d’en parler ensemble.
                </p>
                <a href="tel:+262693867350" className="text-link">
                  Échanger avec Céline <ArrowRight size={18} />
                </a>
              </div>
            </section>
            <CommentCommander />
            <DeliveryGuide />
            <Questions />
            <section className="contact shell" id="contact">
              <Flower2 size={42} strokeWidth={1} />
              <div>
                <div className="eyebrow">ON EN PARLE ?</div>
                <h2>Votre prochaine douceur vous attend.</h2>
                <p>Livraison à {DELIVERY_LOCATIONS}.</p>
                <p>{DELIVERY_EXPANSION}</p>
                <p>Pour commander par e-mail : <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              </div>
              <a className="button lemon" href="tel:+262693867350">
                <Phone size={17} /> 06 93 86 73 50
              </a>
            </section>
          </>
        )}
      </main>
      <footer className="footer shell">
        <div>
          <a href={page ? "/" : "#accueil"} className="footer-brand">
            <img src="/images/logo-les-secrets-de-celine.png" alt="Les Secrets de Céline" width={407} height={393} loading="lazy" />
          </a>
          <p>Des confitures, des sirops. Et une île à savourer.</p>
        </div>
        <div>
          {navLinks.map(({ href, label, category: target }) => (
            <a key={label} href={page || !target ? href : "#collection"} onClick={page || !target ? undefined : () => navigate(target)}>
              {label}
            </a>
          ))}
          <a href="/#commander">Comment commander</a>
          <a href="/#questions">Vos questions</a>
        </div>
        <div>
          <MapPin size={15} /> Saint-Joseph, La Réunion
          <br />
          <a href="tel:+262693867350">06 93 86 73 50</a>
          <br />
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Les Secrets de Céline</span>
          <button
            onClick={() =>
              setInfo(
                "Informations de la boutique : Les Secrets de Céline, Saint-Joseph, La Réunion. Téléphone : 06 93 86 73 50. Les mentions légales complètes, les conditions générales de vente et la politique de confidentialité doivent être renseignées avant l’ouverture des paiements. Les ingrédients et allergènes sont à confirmer auprès de Céline avant achat.",
              )
            }
          >
            Informations de la boutique
          </button>
        </div>
      </footer>
      {toast && (
        <output className="toast">
          <Check size={18} />
          {toast}
          <button
            onClick={() => {
              setToast("");
              setCartOpen(true);
            }}
          >
            Voir le panier
          </button>
        </output>
      )}
      <dialog
        ref={productDialog}
        className="product-dialog"
        onCancel={() => setSelected(null)}
      >
        {selected && selectedFormat && (
          <>
            <button
              className="close-dialog"
              aria-label="Fermer la fiche"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>
            <div className={selected.generated ? "detail-image reconstructed-detail" : "detail-image"}>
              <ProductImage product={selected} />
            </div>
            <div className="detail-copy">
              <div className="eyebrow green">
                {productType(selected)} · {selectedFormat.size}
              </div>
              <h2>{selected.name}</h2>
              <p>{selected.note}</p>
              <FormatSelect product={selected} value={selectedFormat.id} onChange={(id) => chooseFormat(selected, id)} />
              <strong className="detail-price">{money(selectedFormat.price)}</strong>
              {selected.ingredients && <p className="detail-ingredients"><strong>Ingrédients :</strong> {selected.ingredients}.</p>}
              <p className="small-note">
                {selected.generated ? "Image d’illustration créée avec l’aide de l’IA." : "Photo du produit fournie par Céline. Le format photographié peut différer du petit format proposé."} Format choisi : {selectedFormat.size}. {selected.ingredients ? "Allergènes" : "Ingrédients, allergènes"} et
                conservation : contactez Céline avant achat.
              </p>
              <button className="button forest" onClick={() => add(selectedFormat)}>
                <ShoppingBag size={18} /> Ajouter au panier
              </button>
              {selectedTasting && (
                <div className="detail-tasting">
                  <h3>Comment le savourer</h3>
                  <p>{selectedTasting.serving}</p>
                  {selectedRecipe && page !== "recettes" && (
                    <a href={`/recettes#${selectedRecipe.id}`}>Voir la recette : {selectedRecipe.name}</a>
                  )}
                  <h3>À goûter aussi</h3>
                  <div className="detail-also">
                    {alsoLike.map((product) => (
                      <button key={product.id} onClick={() => { setSelected(product); productDialog.current?.scrollTo(0, 0); }}>
                        <img src={product.image} alt="" />
                        {product.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <a href="tel:+262693867350" className="detail-phone">
                Une question ? 06 93 86 73 50
              </a>
            </div>
          </>
        )}
      </dialog>
      <dialog ref={cartDialog} className="cart-dialog" onCancel={() => setCartOpen(false)}>
        <div className="cart-head">
          <div className="eyebrow green">VOS PETITS BONHEURS</div>
          <button aria-label="Fermer le panier" onClick={() => setCartOpen(false)}>
            <X />
          </button>
        </div>
        <h2>
          Votre panier <span>({count})</span>
        </h2>
        {count === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={45} strokeWidth={1} />
            <h3>Une petite douceur ?</h3>
            <p>Votre panier attend ses premières saveurs.</p>
            <button
              className="button forest"
              onClick={() => {
                setCartOpen(false);
                navigate("all");
              }}
            >
              Découvrir la collection <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((p) => {
                const isCoffret = "contents" in p;
                const detail = isCoffret ? p.contents.map(flavor).join(" · ") : p.size;
                return (
                  <div className="cart-item" key={p.id}>
                    <div className="cart-thumb">
                      {isCoffret ? <img src={p.image} alt="" loading="lazy" /> : <ProductImage product={p} />}
                    </div>
                    <div>
                      <h3>{p.name}</h3>
                      <small>{detail} · {money(p.price)}</small>
                      <div className="quantity">
                        <button aria-label={`Diminuer ${p.name} (${detail})`} onClick={() => change(p.id, -1)}>
                          <Minus size={13} />
                        </button>
                        <span>{cart[p.id]}</span>
                        <button
                          aria-label={`Augmenter ${p.name} (${detail})`}
                          disabled={cart[p.id] >= 99}
                          onClick={() => change(p.id, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                    <strong>{money(p.price * cart[p.id])}</strong>
                  </div>
                );
              })}
            </div>
            <section className="delivery-estimator" aria-labelledby="cart-delivery-title">
              <h3 id="cart-delivery-title"><Truck size={19} aria-hidden="true" /> Livraison locale</h3>
              <p>{DELIVERY_EXPANSION}</p>
              <label htmlFor="delivery-commune">Commune de livraison</label>
              <select id="delivery-commune" value={deliveryCommune} onChange={(event) => setDeliveryCommune(event.target.value)}>
                <option value="">Choisir une commune</option>
                {deliveryZones.map((zone) => <option key={zone.code} value={zone.code}>{zone.name}</option>)}
              </select>
              <div aria-live="polite">
                {deliveryFee != null ? (
                  <>
                    <p><strong>Livraison :</strong> créneau à convenir avec Céline selon la prochaine tournée.</p>
                    <dl className="delivery-totals">
                      <div><dt>Sous-total produits</dt><dd>{money(total)}</dd></div>
                      <div><dt>Forfait livraison indicatif</dt><dd>{money(deliveryFee)}</dd></div>
                      <div className="delivery-grand-total"><dt>Total estimé</dt><dd>{money(total + deliveryFee)}</dd></div>
                    </dl>
                  </>
                ) : selectedZone ? (
                  <p>Pour {selectedZone.name}, le tarif et le créneau de livraison sont à confirmer avec Céline.</p>
                ) : (
                  <p>Choisissez une commune pour connaître les conditions de livraison.</p>
                )}
              </div>
              <details className="delivery-cart-method">
                <summary>Comment est calculé le total ?</summary>
                <DeliveryMethod />
              </details>
            </section>
            {deliveryFee == null && (
              <div className="cart-total">
                <span>Sous-total · hors livraison</span>
                <strong>{money(total)}</strong>
              </div>
            )}
            <div className="checkout-note">
              <p>Céline vous confirme la commande et le créneau de livraison par téléphone ou par e-mail. Le paiement en ligne n’est pas disponible.</p>
              <a href="tel:+262693867350" className="button forest">
                <Phone size={17} /> Commander par téléphone
              </a>
            </div>
            <div className="checkout-note">
              <a className="button forest" href={orderEmailHref}>
                <Mail size={17} /> Commander par e-mail
              </a>
              <p><a className="contact-email" href={orderEmailHref}>{CONTACT_EMAIL}</a></p>
              <p>Votre message s’ouvre avec le détail du panier. Céline vous confirmera la commande.</p>
            </div>
          </>
        )}
      </dialog>
      <dialog ref={infoDialog} className="info-dialog" onCancel={() => setInfo("")}>
        <button className="close-dialog" onClick={() => setInfo("")} aria-label="Fermer">
          <X />
        </button>
        <Flower2 size={32} />
        <h2>Les Secrets de Céline</h2>
        <p>{info}</p>
        <button className="button forest" onClick={() => setInfo("")}>
          Fermer
        </button>
      </dialog>
    </>
  );
}
