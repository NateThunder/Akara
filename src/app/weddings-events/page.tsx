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
        <div className="wedding-layout">
          <header className="wedding-intro">
            <h1>Wedding Cakes &amp; Celebrations</h1>
            <p>From a small gathering to a whole room of guests, we’ll make a cake to suit your celebration. Tell us about your plans, your favourite flavours and how many people you’re inviting.</p>
            <p>Explore our <a href="/signature-flavours">signature flavours</a> or ask us about a sample box when you enquire.</p>
          </header>
          <WeddingGallery />
          <WeddingEnquiry />
        </div>
      </main>
      <HomeFooter />
    </>
  );
}
