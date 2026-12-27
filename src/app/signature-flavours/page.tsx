import type { Metadata } from "next";
import { Allison } from "next/font/google";
import Link from "next/link";
import HomeFooter from "../home-footer";
import SignatureFlavours from "./flavour-list";

const handwriting = Allison({ weight: "400", subsets: ["latin"], variable: "--font-layer-note" });

export const metadata: Metadata = {
  title: "Signature Flavours | Akara Bakery",
  description: "Explore Akara Bakery’s ten signature cake flavours and their gluten-free and vegan options.",
};

export default function SignatureFlavoursPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className={`signature-page ${handwriting.variable}`}>
        <header className="signature-title">
          <h1>Flavours &amp; <em>Cake Layers</em></h1>
          <p>Where every<br />bite feels<br />mouth fun!</p>
        </header>
        <SignatureFlavours />
        <Link className="signature-page-shop" href="/shop/all?category=Cakes">
          Shop our cakes <span aria-hidden="true">&rarr;</span>
        </Link>
      </main>
      <HomeFooter />
    </>
  );
}
