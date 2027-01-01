import type { Metadata } from "next";
import Image from "next/image";
import BakeryMap from "../about/bakery-map";
import HomeFooter from "../home-footer";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Find Us | Akara Bakery",
  description: "Visit our Dennistoun café for coffee and cake at 537 Duke Street, Glasgow, G31 1DL. Thursday–Sunday: 9am–4pm.",
};

const directions = "https://www.google.com/maps/dir/?api=1&destination=537+Duke+Street+Glasgow+G31+1DL";

export default function ContactPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="contact-page">
        <section className="find-hero" aria-labelledby="contact-heading">
          <div className="find-facts">
            <h1 id="contact-heading">Find us in Dennistoun</h1>
            <p>Come in for a slice of cake and a cup of coffee at our neighbourhood café on Duke Street.</p>
            <dl>
              <div>
                <dt>Our café</dt>
                <dd className="find-contact"><a href={directions}>537 Duke Street, Glasgow, G31 1DL</a></dd>
              </div>
              <div>
                <dt>Opening hours</dt>
                <dd>Thursday to Sunday, 9am – 4pm</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd className="find-contact">
                  <a href="tel:+441412374414">0141 237 4414</a>
                  <a href="mailto:orders@akarabakery.co.uk">orders@akarabakery.co.uk</a>
                </dd>
              </div>
            </dl>
            <div className="find-actions">
              <a className="contact-form-submit" href={directions}>Get directions</a>
              <a href="#contact-form">Get in touch</a>
            </div>
          </div>
          <Image className="find-storefront" unoptimized loading="eager" src="/Video/About/akara-storefront.webp" alt="Akara Bakery’s glass-fronted café on Duke Street" width={720} height={946} />
        </section>
        <section className="find-counter" aria-labelledby="counter-heading">
          <Image unoptimized src="/cake-slices.webp" alt="A tray of layered cakes cut into slices" width={1400} height={1050} />
          <div>
            <h2 id="counter-heading">By the <em>slice</em></h2>
            <p>Choose a favourite from the counter or try one of our monthly specials. We serve coffee from The Good Coffee Cartel.</p>
            <p>Found a slice you love? Ask us to make it into a celebration cake.</p>
            <a className="contact-form-submit" href="/shop/all?category=Cakes">Shop celebration cakes</a>
          </div>
          <Image unoptimized src="/coffee-pour.webp" alt="A barista pouring milk into a coffee" width={1400} height={2100} />
        </section>
        <div className="contact-layout">
          <section className="contact-map" aria-labelledby="map-heading">
            <h2 id="map-heading">How to find us</h2>
            <BakeryMap muted />
            <address><a href={directions}>537 Duke Street, Glasgow, G31 1DL</a></address>
          </section>
          <ContactForm />
        </div>
      </main>
      <HomeFooter />
    </>
  );
}
