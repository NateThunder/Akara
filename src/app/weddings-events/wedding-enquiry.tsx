"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";

const inbox = "orders@akarabakery.co.uk";

function openEnquiryDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const date = String(fields.get("date")).split("-").reverse().join("/");
  const subject = `${fields.get("event")} cake enquiry – ${date}`;
  const body = [
    `Name: ${fields.get("firstName")} ${fields.get("lastName")}`,
    `Email: ${fields.get("email")}`,
    `Event: ${fields.get("event")}`,
    `Date: ${date}`,
    `Guests: ${fields.get("guests")}`,
    `Venue: ${fields.get("venue") || "To be confirmed"}`,
    "",
    fields.get("message"),
  ].join("\r\n");
  window.location.href = `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function WeddingEnquiry() {
  const picker = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <section className="wedding-enquiry" aria-labelledby="wedding-enquiry-heading">
      <h2 id="wedding-enquiry-heading">Enquire About Your Cake</h2>
      <form className="enquiry-form" action={`mailto:${inbox}`} method="post" encType="text/plain" onSubmit={openEnquiryDraft} aria-describedby="wedding-email-note">
        <label>
          <span>First Name <b aria-hidden="true">*</b></span>
          <input name="firstName" autoComplete="given-name" required maxLength={80} />
        </label>
        <label>
          <span>Last Name <b aria-hidden="true">*</b></span>
          <input name="lastName" autoComplete="family-name" required maxLength={80} />
        </label>
        <label className="enquiry-wide">
          <span>Email <b aria-hidden="true">*</b></span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          <span>Event Type <b aria-hidden="true">*</b></span>
          <select name="event" required>
            <option>Wedding</option>
            <option>Engagement</option>
            <option>Anniversary</option>
            <option>Birthday</option>
            <option>Corporate event</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          <span>Event Date <b aria-hidden="true">*</b></span>
          <input name="date" type="date" required />
        </label>
        <label>
          <span>Number of Guests <b aria-hidden="true">*</b></span>
          <input name="guests" type="number" min="1" step="1" required />
        </label>
        <label>
          <span>Venue (optional)</span>
          <input name="venue" maxLength={180} />
        </label>
        <label className="enquiry-wide">
          Message
          <textarea name="message" rows={5} maxLength={1500}
            placeholder="Tell us about your vision, theme, flavours or any special requests..." />
        </label>
        <div className="enquiry-wide wedding-inspiration">
          <label htmlFor="inspiration">Inspiration photo (optional)</label>
          <input ref={picker} id="inspiration" type="file" accept="image/jpeg,image/png,image/webp"
            aria-describedby="inspiration-note" onChange={event => {
              const file = event.target.files?.[0];
              setPreview(file ? URL.createObjectURL(file) : "");
            }} />
          {preview && (
            <div className="wedding-preview">
              <Image src={preview} alt="Your selected inspiration" width={80} height={80} unoptimized />
              <button type="button" onClick={() => {
                setPreview("");
                if (picker.current) picker.current.value = "";
                picker.current?.focus();
              }}>Remove photo</button>
            </div>
          )}
          <p id="inspiration-note">Preview only. Attach your photo in your email app before sending.</p>
        </div>
        <button className="contact-form-submit enquiry-wide" type="submit" aria-describedby="wedding-email-note">
          Send Enquiry <span aria-hidden="true">→</span>
        </button>
        <p className="enquiry-wide enquiry-note" id="wedding-email-note">
          This opens a draft in your email app. Send it there or email <a href={`mailto:${inbox}`}>{inbox}</a> directly.
        </p>
      </form>
    </section>
  );
}
