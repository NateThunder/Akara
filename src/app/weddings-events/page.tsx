import type { Metadata } from "next";
import HomeFooter from "../home-footer";
import WeddingGallery from "./wedding-gallery";
import WeddingEnquiry from "./wedding-enquiry";

export const metadata: Metadata = {
  title: "Wedding Cakes & Celebrations | Akara Bakery",
  description: "Explore our wedding and celebration cakes, handmade in Glasgow, and enquire about a bespoke cake for your event.",
};

export default function WeddingsPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="wedding-page">
        <header className="wedding-intro">
          <h1>Wedding Cakes <em>&amp; Celebrations</em></h1>
          <p>Bespoke, flavourful cakes for weddings and special events, made with care and creativity.</p>
        </header>
        <div className="wedding-layout">
          <WeddingGallery />
          <WeddingEnquiry />
        </div>
      </main>
      <HomeFooter />
    </>
  );
}
