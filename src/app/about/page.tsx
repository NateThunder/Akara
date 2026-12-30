import type { Metadata } from "next";
import HomeFooter from "../home-footer";
import BakeryMap from "./bakery-map";
import StoryFilm from "./story-film";
import StoryMotion from "./story-motion";

export const metadata: Metadata = {
  title: "Our Story | Akara Bakery Glasgow",
  description: "Lewa started Akara in her mother’s kitchen in 2014. Discover the story behind our neighbourhood café and bakery at 537 Duke Street, Dennistoun, Glasgow.",
};

export default function AboutPage() {
  return (
    <>
      <StoryMotion>
        <section className="story-hero" aria-labelledby="story-heading">
          <div className="story-hero-copy">
            <h1 id="story-heading"><img src="/Video/About/header.webp" alt="Our story" width={1116} height={870} /></h1>
            <p className="story-hero-intro"><em>A little about Akara</em></p>
            <p className="story-body">From celebration cakes in a home kitchen to a neighbourhood café and bakery on Duke Street. Come on in.</p>
          </div>
          <StoryFilm />
        </section>

        <section id="our-beginnings" className="story-panel story-founder" aria-labelledby="story-beginnings-heading">
          <div className="story-panel-copy">
            <h2 id="story-beginnings-heading" className="story-display">Since<br /><span>2014.</span></h2>
            <p className="story-body">Akara began in 2014 as a small online business run by Lewa from her mother’s kitchen. The ambition to open a bakery came from a rather unlikely place: years of eating disappointing cake. Having attended her fair share of birthdays and weddings, Lewa often found that the most beautiful cakes were rarely the most delicious. Surely, it didn’t have to be one or the other?</p>
            <p className="story-body">Three months before the world went into lockdown, Lewa opened Akara in the heart of Dennistoun, Glasgow. Impeccable timing, of course. As one of the few places that remained open in the early days of the pandemic, Akara soon found its place on Duke Street as the neighbourhood’s coffee and cake shop.</p>
          </div>
          <figure className="story-photo story-founder-photo">
            <img src="/Video/Lewa.webp" alt="Lewa decorating a celebration cake at Akara Bakery" width={1017} height={1344} loading="lazy" />
          </figure>
        </section>

        <section id="bakery-today" className="story-neighbourhood" aria-labelledby="story-neighbourhood-heading">
          <div className="story-welcome-copy">
            <h2 id="story-neighbourhood-heading">Good bakes.<br /><em>A warm welcome.</em></h2>
            <p className="story-body">At the heart of Akara is Lewa’s love of flavour. With her Nigerian heritage and Glasgow upbringing, she grew up appreciating both bold, striking flavours and the familiar comforts of home. Her approach to baking brings these worlds together, drawing inspiration from international flavours, childhood favourites and whatever happens to spark her curiosity.</p>
            <p className="story-body">She’s not afraid of an unexpected combination, but believes that a cake should be delicious first and interesting second.</p>
            <p className="story-body">Today, Akara continues to do what it set out to do all those years ago: make extraordinary cakes that taste every bit as good as they look.</p>
            <p className="story-closing"><em>Because life is too short for disappointing cake.</em></p>
          </div>
          <figure className="story-photo story-welcome-photo">
            <img src="/Video/shop2.webp" alt="A customer working on a laptop by the café window overlooking Duke Street" width={1000} height={667} loading="lazy" />
          </figure>
        </section>

        <section id="visit-akara" className="story-visit" aria-labelledby="story-visit-heading">
          <div className="story-visit-details">
            <div>
              <h2 id="story-visit-heading">Come on <em>in.</em></h2>
            </div>
            <div>
              <h3>Visit the bakery</h3>
              <address>537 Duke Street<br />Glasgow, G31 1DL</address>
              <a className="story-link" href="https://www.google.com/maps/dir/?api=1&destination=537+Duke+Street+Glasgow+G31+1DL">Get directions <span aria-hidden="true">&#8599;</span></a>
            </div>
            <div>
              <h3>Opening hours</h3>
              <p>Thursday&ndash;Sunday<br />9am&ndash;4pm</p>
              <a className="story-link" href="/contact">Get in touch <span aria-hidden="true">&rarr;</span></a>
            </div>
          </div>
          <BakeryMap />
        </section>
      </StoryMotion>
      <HomeFooter />
    </>
  );
}
