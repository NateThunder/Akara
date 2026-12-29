"use client";

import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ChoiceArt, OptionIcon } from "./choice-art";
import CakePreview from "./cake-preview";
import { customCakeColours as colours, flavourMenus, categories, shapes, sizesByShape } from "./cake-options";

// Sample prices only. Replace with the bakery's confirmed price list before ordering goes live.
const extraOptions = [
  { name: "Pack of Candles", icon: "candle", round: 3, Medium: 3, "Extra Large": 3 },
  { name: "Flowers", icon: "flower", round: 15, Medium: 10, "Extra Large": 15 },
  { name: "Fruit", icon: "fruit", round: 8, Medium: 8, "Extra Large": 15 },
  { name: "Maraschino Cherries", icon: "cherries", round: 4, Medium: 7, "Extra Large": 12 },
] as const;
const money = (value: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);
const storageKey = "akara-custom-cake-v2";
type Selection = { shape: (typeof shapes)[number]; category: (typeof categories)[number]["id"]; inscription: boolean; flavour: number; size: number; colour: number; message: string; extras: string[]; delivery: string; date: string; time: string };
const initial: Selection = { shape: "Round", category: "standard", inscription: false, flavour: 0, size: 1, colour: 0, message: "", extras: [], delivery: "Collection", date: "", time: "" };
const timeSlots = ["10:00–12:00", "12:00–14:00", "14:00–16:00"];

function Slice({ crumb, icing }: { crumb: string; icing: string }) {
  return <ChoiceArt slice>
    <path d="M23 30 78 18l19 17v44L42 89 23 72Z" fill={crumb} />
    <path d="m23 30 55-12 19 17-55 13Z" fill={icing} />
    <path d="m24 43 18 15 54-12v7L42 66 24 51Zm0 18 18 15 54-12v7L42 84 24 69Z" fill={icing} />
    <path d="m42 48 55-13v44L42 89Z" fill="#422a16" opacity=".09" />
    <path d="m32 28 8-2m7-2 8-2m7-1 8-2" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" />
    <path d="m49 53 2-1m15 1 2-1m13-9 2-1M49 72l2-1m25 4 2-1" stroke={icing} strokeWidth="2" opacity=".65" />
  </ChoiceArt>;
}

function Step({ number, title, hint, children }: { number: number; title: string; hint: string; children: ReactNode }) {
  return <fieldset className="custom-step"><legend><span className="custom-step-number">{number}</span><span>{title}</span></legend><p className="custom-step-hint">{hint}</p>{children}</fieldset>;
}

function validSaved(value: unknown): value is Selection {
  if (!value || typeof value !== "object") return false;
  const s = value as Selection;
  return categories.some(item => item.id === s.category) && Number.isInteger(s.flavour) && !!flavourMenus[s.category][s.flavour] && Number.isInteger(s.size) && shapes.includes(s.shape) && !!sizesByShape[s.shape][s.size] && Number.isInteger(s.colour) && !!colours[s.colour]
    && typeof s.inscription === "boolean" && typeof s.message === "string" && s.message.length <= 30 && (s.inscription || s.message === "")
    && Array.isArray(s.extras) && s.extras.every(name => extraOptions.some(extra => extra.name === name))
    && ["Collection", "Local delivery"].includes(s.delivery) && typeof s.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.date) && timeSlots.includes(s.time);
}

export default function CakeCustomiser() {
  const [selection, setSelection] = useState<Selection>(initial);
  const [status, setStatus] = useState("");
  const [minDate, setMinDate] = useState("");
  useEffect(() => {
    const earliest = new Date();
    earliest.setDate(earliest.getDate() + 4);
    setMinDate(`${earliest.getFullYear()}-${String(earliest.getMonth() + 1).padStart(2, "0")}-${String(earliest.getDate()).padStart(2, "0")}`);
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = { shape: "Round", ...JSON.parse(stored) };
        // The previous format stored Gluten-Free as a flag on Standard cakes.
        const saved: unknown = parsed?.category === "standard" && parsed.glutenFree === true
          ? { ...parsed, category: "gf" }
          : parsed?.category === "vegan" && parsed.glutenFree === true ? null : parsed;
        if (validSaved(saved)) { setSelection(saved); setStatus("Your saved cake has been restored."); }
      }
    } catch { setStatus("Browser storage is unavailable. You can still customise your cake."); }
  }, []);
  function update<K extends keyof Selection>(key: K, value: Selection[K]) {
    setSelection(previous => ({ ...previous, [key]: value }));
    setStatus("");
  }
  const flavours = flavourMenus[selection.category];
  const categoryName = categories.find(item => item.id === selection.category)?.name;
  const flavour = flavours[selection.flavour];
  const sizes = sizesByShape[selection.shape];
  const size = sizes[selection.size];
  const tier = size.label === "Medium" || size.label === "Extra Large" ? size.label : "round";
  const extras = extraOptions.map(option => ({ ...option, price: option[tier] }));
  const supplement = selection.category === "standard" ? 0 : size.supplement;
  const schedule = [
    selection.date && new Date(selection.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    selection.time,
  ].filter(Boolean).join(" · ");
  const charges: { name: string; price: number; detail?: string }[] = [
    ...(supplement ? [{ name: `${categoryName} supplement`, price: supplement }] : []),
    ...(selection.inscription ? [{ name: "Hand piped inscription", price: 3.5, detail: selection.message }] : []),
    ...extras.filter(extra => selection.extras.includes(extra.name)),
    { name: selection.delivery, price: selection.delivery === "Local delivery" ? 4 : 0, detail: schedule },
  ];
  const total = !flavour || size.price === null ? null : charges.reduce<number>((sum, item) => sum + item.price, size.price);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!flavour) { setStatus("Please choose a flavour to save your cake."); return; }
    try { localStorage.setItem(storageKey, JSON.stringify(selection)); setStatus("Your cake is saved in this browser. No order has been placed."); }
    catch { setStatus("Your browser could not save this cake. Please allow local storage and try again."); }
  }
  return <form className="custom-cake-form" onSubmit={save}>
    <div className="custom-cake-steps">
      <Step number={1} title="Cake flavour" hint="Choose your favourite flavour.">
        <fieldset className="custom-categories">
          <legend>Cake category</legend>
          <div>{categories.map(item => <label className="custom-choice" key={item.id}>
            <input type="radio" name="category" value={item.id} checked={selection.category === item.id} onChange={() => {
              setSelection(previous => ({ ...previous, category: item.id, flavour: 0 }));
              setStatus("");
            }} />
            <span className="custom-choice-face">{item.name}</span>
          </label>)}</div>
        </fieldset>
        <p className="custom-category-note">{!supplement ? "Our ten signature flavours." : `${categoryName} flavours. The supplement is included in the size prices below.`}</p>
        <div className="custom-flavours" data-count={flavours.length}>{flavours.map((item, index) => <label className="custom-choice custom-flavour" key={item.name}>
          <input type="radio" name="flavour" checked={selection.flavour === index} onChange={() => update("flavour", index)} />
          <span className="custom-choice-face"><Slice {...item} /><strong>{item.name}</strong><small>{supplement ? `+${money(supplement)} for ${size.label}` : "Included"}</small></span>
        </label>)}</div>
        {flavour && <p className="custom-flavour-description" aria-live="polite"><strong>{flavour.name}</strong> — {flavour.description}</p>}
      </Step>
      <Step number={2} title="Colour theme" hint={`Pick your perfect colour. ${colours[selection.colour].name} selected · included.`}>
        <div className="custom-colours">{colours.map((item, index) => <label className="custom-colour" key={item.name} style={{ "--cake-swatch": item.colour } as CSSProperties}><input type="radio" name="colour" checked={selection.colour === index} onChange={() => update("colour", index)} /><span className="custom-swatch" /><span>{item.name}</span></label>)}</div>
        <p className="custom-colour-note">Icing colours may vary slightly from what you see on your screen.</p>
      </Step>
      <Step number={3} title="Shape" hint="Choose your cake shape.">
        <div className="custom-shapes">{shapes.map(shape => <label className="custom-choice" key={shape}>
          <input type="radio" name="shape" value={shape} checked={selection.shape === shape} onChange={() => {
            setSelection(previous => ({ ...previous, shape, size: shape === "Round" ? initial.size : 0 }));
            setStatus("");
          }} />
          <span className="custom-choice-face">
            <span aria-hidden="true" className="custom-shape-art" data-shape={shape} style={{ "--cake-swatch": colours[selection.colour].colour } as CSSProperties} />
            <strong>{shape}</strong>
          </span>
        </label>)}</div>
      </Step>
      <Step number={4} title="Size" hint="Select the perfect size.">
        <div className="custom-sizes" data-count={sizes.length}>{sizes.map((item, index) => <label className="custom-choice" key={item.label}>
          <input type="radio" name="size" checked={selection.size === index} onChange={() => update("size", index)} />
          <span className="custom-choice-face">
            <strong>{item.label}</strong>
            <span>Serves {item.serves}</span>
            <small>{!flavour || item.price === null ? "Price on enquiry" : money(item.price + (selection.category === "standard" ? 0 : item.supplement))}</small>
          </span>
        </label>)}</div>
      </Step>
      <Step number={5} title="Personalisation" hint="Add your personal touches.">
        <div className="custom-personalisation">
          <div className="custom-personalisation-top">
            <label className="custom-choice custom-inscription"><input type="checkbox" name="inscription" checked={selection.inscription} onChange={event => { setSelection(previous => ({ ...previous, inscription: event.target.checked, message: event.target.checked ? previous.message : "" })); setStatus(""); }} /><span className="custom-choice-face"><CakePreview sheet={selection.shape === "Sheet Cake"} icing={colours[selection.colour].colour} kind="inscription" message={selection.message} /><span><strong>Hand piped inscription</strong><small>+{money(3.5)}</small></span></span></label>
            {selection.inscription && <label className="custom-field">Message (optional)<span className="custom-message"><input name="message" maxLength={30} placeholder="e.g. Happy Birthday Akara!" value={selection.message} onChange={event => update("message", event.target.value)} /><span aria-hidden="true">{selection.message.length}/30</span></span></label>}
          </div>
          <fieldset className="custom-extras"><legend>Add extras <span>(choose as many as you like)</span></legend><div>{extras.map(item => <label className="custom-choice" key={item.name}><input type="checkbox" name="extras" value={item.name} checked={selection.extras.includes(item.name)} onChange={event => update("extras", event.target.checked ? [...selection.extras, item.name] : selection.extras.filter(name => name !== item.name))} /><span className="custom-choice-face"><CakePreview sheet={selection.shape === "Sheet Cake"} icing={colours[selection.colour].colour} kind={item.icon} /><span>{item.name}</span><small>+{money(item.price)}</small></span></label>)}</div></fieldset>
          <p className="custom-decoration-note"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 22h18M5 22V12h14v10M5 16c2 3 3-3 5 0s3-3 5 0 3-2 4 0M8 12V8m4 4V6m4 6V8M8 5V3m4 0V1m4 4V3" /></svg>Your {size.label.toLowerCase()} {selection.shape === "Round" ? "round cake" : "sheet cake"} will be decorated to suit the size.</p>
        </div>
      </Step>
      <Step number={6} title="Delivery or collection" hint="Choose when and how you’d like your cake.">
        <div className="custom-delivery">{["Collection", "Local delivery"].map(item => <label className="custom-choice" key={item}><input type="radio" name="delivery" checked={selection.delivery === item} onChange={() => update("delivery", item)} /><span className="custom-choice-face"><OptionIcon name={item === "Collection" ? "collection" : "delivery"} /><span><strong>{item}</strong><small>{item === "Collection" ? "Collect from Akara Bakery · free" : "+£4.00 sample delivery fee"}</small></span></span></label>)}</div>
        <div className="custom-schedule"><label className="custom-field">Preferred date<input aria-label="Preferred date" type="date" required min={minDate} value={selection.date} onChange={event => update("date", event.target.value)} /></label><label className="custom-field">Preferred time<select required value={selection.time} onChange={event => update("time", event.target.value)}><option value="">Select time</option>{timeSlots.map(time => <option key={time}>{time}</option>)}</select></label></div>
        <p className="custom-availability">Please allow at least 4 days. Dates, time slots and delivery availability need to be confirmed with the bakery.</p>
      </Step>
    </div>
    <section className="custom-summary" aria-labelledby="custom-summary-title">
      <h2 id="custom-summary-title">Your cake</h2>
      <dl className="cake-receipt">
        <div>
          <dt>
            <strong>{flavour?.name ?? "Flavours coming soon"}</strong>
            <span>{selection.shape} · {size.label} <span className="receipt-servings">(serves {size.serves})</span></span>
            <span>{colours[selection.colour].name} icing</span>
          </dt>
          <dd>{!flavour ? "Coming soon" : size.price === null ? "On enquiry" : money(size.price)}</dd>
        </div>
        {charges.map(item => <div key={item.name}>
          <dt>{item.name}{item.detail && <span>{item.detail}</span>}</dt>
          <dd>{item.price ? money(item.price) : "Free"}</dd>
        </div>)}
      </dl>
      <div className="custom-total" aria-live="polite" aria-atomic="true">
        <span>{total === null ? "Cake price" : "Sample total"}</span>
        <strong>{!flavour ? "Coming soon" : total === null ? "On enquiry" : money(total)}</strong>
      </div>
      <button type="submit" disabled={!flavour}>Save my cake <span aria-hidden="true">→</span></button>
      <p className="custom-pricing-note">Prices are estimates. Saving keeps your cake on this device without placing an order.</p>
      <p className="custom-save-status" role="status">{status}</p>
    </section>
  </form>;
}
