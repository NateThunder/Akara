import type { Metadata } from "next";
import HomeFooter from "../home-footer";
import SiteHeader from "../site-header";
import SignatureFlavours from "./flavour-list";

export const metadata: Metadata = {
  title: "Signature Flavours | Akara Bakery",
  description: "Explore Akara Bakery’s ten signature cake flavours and their gluten-free and vegan options.",
};

export default function SignatureFlavoursPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="signature-page">
        <h1>Signature Flavours</h1>
        <SignatureFlavours />
        <a className="signature-page-shop" href="/shop/all?category=Cakes">
          Shop our cakes <span aria-hidden="true">&rarr;</span>
        </a>
      </main>
      <HomeFooter />
    </>
  );
}
