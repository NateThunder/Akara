import Image from "next/image";
import Link from "next/link";
import { flavourMenus } from "../custom-cakes/cake-options";
import { signatureCatalogue } from "./catalogue";
import FlavourReveals from "./flavour-reveals";

type Slug = (typeof signatureCatalogue)[number][0];
type Layer = [label: string, arrow: string];

// The arrows share a 1000-unit canvas with each photograph. Their endpoints
// follow that cake's actual sponge, filling and frosting as the figure scales.
const layers: Record<Slug, Layer[]> = {
  creamvictoria: [
    ["Swiss meringue buttercream", "M130 169 Q149 257 296 288"],
    ["Mascarpone cream", "M894 174 Q869 253 728 261"],
    ["Stewed raspberry compote", "M568 520 Q557 424 444 402"],
  ],
  "red-velvet-cake": [
    ["Buttermilk sponge", "M140 180 C129 260 189 313 303 335"],
    ["Vanilla cream cheese frosting", "M875 183 Q872 245 783 258"],
  ],
  chocolateganachecake: [
    ["Cocoa-rich sponge", "M154 178 Q126 260 319 314"],
    ["Double chocolate ganache", "M895 183 Q901 242 759 224"],
  ],
  cerealsprinklecake: [
    ["Swiss buttercream", "M131 173 Q94 235 293 276"],
    ["Cornflake custard buttercream", "M892 181 Q875 252 723 257"],
    ["White chocolate feuilletine", "M573 517 Q581 424 451 343"],
    ["Funfetti sponge", "M175 541 Q151 456 313 431"],
  ],
  carrotcake: [
    ["Spiced carrot sponge", "M150 175 Q168 310 345 323"],
    ["Nutmeg cream cheese frosting", "M873 182 Q836 251 682 233"],
  ],
  passionfruitcoconutcake: [
    ["Coconut & cardamom sponge", "M140 173 Q99 250 337 280"],
    ["Cardamom buttercream", "M864 176 Q852 241 733 233"],
    ["Passionfruit jam", "M550 519 Q533 395 459 361"],
    ["Macaroon crumble", "M168 537 Q93 386 360 302"],
  ],
  blackforestcake: [
    ["Cocoa-rich sponge", "M169 175 Q153 252 323 302"],
    ["Cherry ganache", "M881 162 Q923 208 758 190"],
    ["Mascarpone cream", "M594 507 Q590 373 489 327"],
    ["Stewed cherries", "M165 542 Q145 431 331 415"],
  ],
  gfearlgreyberry: [
    ["Earl Grey sponge", "M143 178 Q92 236 226 343"],
    ["Mixed berry buttercream", "M895 179 Q890 245 792 257"],
    ["Seasonal berry compote", "M554 514 Q518 435 399 423"],
  ],
  lemonlavenderblueberry: [
    ["Lavender & lemon sponge", "M162 180 Q124 279 357 361"],
    ["Preserved lemon buttercream", "M863 187 Q804 118 673 225"],
    ["Lemon curd", "M592 530 Q606 448 461 386"],
    ["Blueberry compote", "M168 545 Q161 482 352 458"],
  ],
  bananachocnutcaramel: [
    ["Banana sponge", "M166 178 Q119 251 324 334"],
    ["Hazelnut milk chocolate ganache", "M881 191 Q871 255 734 264"],
    ["Miso caramel", "M590 520 Q542 435 464 424"],
    ["Hazelnut feuilletine", "M165 546 Q119 394 334 355"],
  ],
};

const introductions: Record<Slug, string> = {
  creamvictoria: "Pillowy vanilla sponge. Tastes like a cream scone dressed as a cake & every bite is pure bliss.",
  "red-velvet-cake": "Just a hint of cocoa in that deep red sponge. The tangy vanilla frosting is worth licking the fork for.",
  chocolateganachecake: "Deep cocoa sponge under a blanket of whipped ganache. The sort of chocolate cake that calls for cold milk.",
  cerealsprinklecake: "Remember the sweet milk at the bottom of the cereal bowl? We baked it into a birthday cake.",
  carrotcake: "Warm spice, plump raisins & the crunch of toasted walnuts. Best with a big mug of tea.",
  passionfruitcoconutcake: "A little warmth from the cardamom, then a sharp burst of passionfruit. Look out for the macaroon crunch.",
  blackforestcake: "Drag your fork through the dark chocolate & mascarpone. See if you can catch a black cherry on the way.",
  gfearlgreyberry: "A pot of Earl Grey & a punnet of berries in one soft slice. The bergamot lingers after the last crumb.",
  lemonlavenderblueberry: "Lemon curd with a proper pucker. Blueberries, soft cream & a whisper of lavender mellow it out.",
  bananachocnutcaramel: "Banana cake with a hazelnut crunch. The secret to that salty-sweet caramel? A little miso.",
};

const posterOrder: Slug[] = [
  "creamvictoria", "red-velvet-cake", "chocolateganachecake", "cerealsprinklecake",
  "carrotcake", "passionfruitcoconutcake", "blackforestcake", "gfearlgreyberry",
  "lemonlavenderblueberry", "bananachocnutcaramel",
];

function Flavour({ slug }: { slug: Slug }) {
  const index = signatureCatalogue.findIndex(([id]) => id === slug);
  const [, dietary, catalogueDescription] = signatureCatalogue[index];
  const { name, description } = flavourMenus.standard[index];
  const notes = layers[slug];
  const photo = `/signature-flavours/layers/${slug}`;
  const featured = slug === "creamvictoria";

  return (
    <article className="signature-flavour" id={`signature-${slug}`}>
      <div className="signature-copy">
        <h2><Link href={`/shop/${slug}`} prefetch={false}>{name}</Link></h2>
        <p className="signature-intro">{introductions[slug]}</p>
      </div>
      <figure className="signature-layers" data-notes={notes.length}>
        <div className="signature-photo">
          <Image
            unoptimized
            src={`${photo}.webp`}
            style={{ maskImage: `url("${photo}.svg")` }}
            alt={`${name} with a slice cut to show the layers`}
            width={1000}
            height={750}
            loading={featured ? "eager" : "lazy"}
          />
        </div>
        <svg className="signature-arrows" viewBox="0 0 1000 600" aria-hidden="true">
          <defs>
            <marker id={`tip-${slug}`} markerUnits="userSpaceOnUse" markerWidth="44" markerHeight="44" refX="39" refY="22" orient="auto">
              <path d="M6 7 Q23 12 39 22 Q22 24 8 38" />
            </marker>
          </defs>
          {notes.map(([label, arrow]) => (
            <path key={label} d={arrow} pathLength="1" markerEnd={`url(#tip-${slug})`} />
          ))}
        </svg>
        <figcaption>
          {notes.map(([label]) => <span key={label}>{label}</span>)}
        </figcaption>
      </figure>
      <details className="signature-notes">
        <summary>{dietary ? "Flavour & dietary notes" : "Flavour notes"}</summary>
        <p>{catalogueDescription ?? description}</p>
        {dietary && <p><strong>{dietary}</strong></p>}
        <Link href={`/shop/${slug}`}>Shop {name} <span aria-hidden="true">&rarr;</span></Link>
      </details>
    </article>
  );
}

export default function SignatureFlavours() {
  return (
    <FlavourReveals>
      {posterOrder.map((slug) => <Flavour key={slug} slug={slug} />)}
    </FlavourReveals>
  );
}
