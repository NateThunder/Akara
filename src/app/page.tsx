import HomeMotion from "./home-motion";
import HomeFooter from "./home-footer";
import HomeFlavourCarousel from "./home-flavour-carousel";

const categories = [
  { name: "Celebration Cakes", image: "/signature-flavours/cerealsprinklecake.webp", alt: "Cereal Sprinkle Cake with vanilla buttercream and colourful sprinkles", href: "/shop/all?category=Cakes", description: "Hand-piped cakes for life's sweetest moments.", action: "Shop celebration cakes" },
  { name: "Custom Cakes", image: "/custom-cakes.webp", alt: "Square cake topped with colourful flowers and fresh fruit", href: "/custom-cakes", description: "Choose your flavour, colours and finishing touches.", action: "Explore custom cakes" },
  { name: "Wedding Cakes", image: "/wedding-cake.webp", alt: "Tiered wedding cake decorated with fresh flowers", href: "/contact?enquiry=wedding-cake", description: "Bespoke designs for your wedding day.", action: "Enquire about wedding cakes" },
];

export default function Home() {
  return <>
    <main id="main-content" tabIndex={-1} className="editorial-home">
      <HomeMotion />
      <section className="editorial-hero" aria-labelledby="joy-heading">
        <div className="editorial-hero-copy">
          <h1 id="joy-heading">Our cake<br /> philosophy<br /> is <em>joy.</em></h1>
          <p>Extraordinary cakes. Unexpected flavours.<br />Made with a little imagination in Dennistoun, Glasgow.</p>
          <a className="hero-button hero-button-primary home-flavour-link" href="#home-signature-flavours">
            Discover our signature flavours <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="editorial-hero-photo"><img src="/Carosel3/bannerhero1.webp" alt="Handmade celebration cakes with chocolate and berry buttercream, fresh fruit and piped decorations" width={1672} height={941} fetchPriority="high" /></div>
      </section>

      <div className="editorial-home-content">
        <section className="favourites favourites-three" aria-labelledby="favourites-heading">
          <header className="favourites-heading">
            <h2 id="favourites-heading">Shop our favourites</h2>
            <p>From show-stopping celebration cakes to sweet little treats.</p>
          </header>
          <div className="favourites-grid">
            {categories.map(({ name, image, alt, href, description, action }) => (
              <article className="favourite" key={name}>
                <a className="favourite-card-link" href={href}>
                  <div className="favourite-image"><img src={image} alt={alt} width={640} height={640} loading="lazy" /></div>
                  <div className="favourite-caption">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <span className="favourite-shop">{action} <span aria-hidden="true">&rarr;</span></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>
        <HomeFlavourCarousel />

        <section className="home-story-grid" id="home-signature-flavours" tabIndex={-1} aria-labelledby="home-intro-heading">
          <div className="editorial-intro home-story-copy">
            <h2 id="home-intro-heading">Because life&apos;s sweetest moments deserve <em>extraordinary flavour,</em> effortless beauty &amp; overflowing <em>joy.</em></h2>
            <p>We are based in the heart of Dennistoun in Glasgow. Here, you can order your celebration cakes, enquire about wedding cakes or come by the bakery for a slice of our cake specials and a cup of coffee.</p>
            <a className="hero-button hero-button-primary home-flavour-link" href="/signature-flavours">
              Explore our flavours <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
          <div className="editorial-slice-image home-slice-photo">
            <img src="/home-cake-tray.webp" alt="A tray of Akara's cake slices with layers of sponge and buttercream" width={1448} height={1086} />
          </div>
        </section>
      </div>
    </main>
    <HomeFooter />
  </>;
}
